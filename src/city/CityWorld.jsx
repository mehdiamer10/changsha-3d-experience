import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  Bot, Building2, Camera, Compass, Landmark, MapPinned, Moon,
  Navigation, Sun, PersonStanding,
} from 'lucide-react'
import CityEnvironment from './CityEnvironment.jsx'
import CityControls from './CityControls.jsx'
import AppErrorBoundary from '../components/ErrorBoundary.jsx'
import { CITY_LANDMARKS, RIVER_PATH, ROADS } from './cityData.js'
import { assetUrl } from '../utils/assetUrl.js'

const MAP = { minX: -2.2, maxX: 9.2, minZ: -3.5, maxZ: 12.5, w: 240, h: 180 }
const mapX = (x) => ((x - MAP.minX) / (MAP.maxX - MAP.minX)) * MAP.w
const mapZ = (z) => ((z - MAP.minZ) / (MAP.maxZ - MAP.minZ)) * MAP.h

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

function Minimap({ position, selectedId }) {
  const river = RIVER_PATH.map(([x, z], i) => `${i ? 'L' : 'M'} ${mapX(x)} ${mapZ(z)}`).join(' ')
  return (
    <div className="minimap">
      <div className="minimap-title"><Navigation size={12} /> MINIMAP · LIVE POSITION</div>
      <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} aria-label="City minimap">
        <rect width={MAP.w} height={MAP.h} fill="#071a2a" />
        <g opacity="0.35">
          {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={i * 30} x2={i * 30} y1="0" y2={MAP.h} stroke="#1b4a61" strokeWidth="0.6" />)}
          {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" x2={MAP.w} y1={i * 30} y2={i * 30} stroke="#1b4a61" strokeWidth="0.6" />)}
        </g>
        <path d={river} fill="none" stroke="#12567a" strokeWidth="13" strokeLinecap="round" />
        <path d={river} fill="none" stroke="#3aa8d2" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        {ROADS.map((road) => (
          <path
            key={road.id}
            d={road.points.map(([x, z], i) => `${i ? 'L' : 'M'} ${mapX(x)} ${mapZ(z)}`).join(' ')}
            fill="none"
            stroke={road.historic ? '#8a6a44' : '#4d7890'}
            strokeWidth={road.historic ? 1.4 : 2}
          />
        ))}
        {CITY_LANDMARKS.map((landmark) => (
          <circle key={landmark.id} cx={mapX(landmark.world[0])} cy={mapZ(landmark.world[1])} r={landmark.id === selectedId ? 5 : 3} fill={landmark.id === selectedId ? '#8ff5df' : '#ffd166'} opacity="0.9" />
        ))}
        <g transform={`translate(${mapX(position.x)} ${mapZ(position.z)}) rotate(${(-position.yaw * 180) / Math.PI})`}>
          <path d="M 0 -8 L 5 6 L 0 3 L -5 6 Z" fill="#8ff5df" stroke="#04121f" strokeWidth="1" />
        </g>
      </svg>
      <div className="minimap-coords">{position.x.toFixed(2)} E · {position.z.toFixed(2)} S (scene units)</div>
    </div>
  )
}

export default function CityWorld({ selectedId, onSelect, onNavigate }) {
  const [era, setEra] = useState('modern')
  const [mode, setMode] = useState('aerial')
  const [hour, setHour] = useState(14.5)
  const [autoCycle, setAutoCycle] = useState(true)
  const [position, setPosition] = useState({ x: 5.2, z: 9.4, yaw: -0.5 })
  const [nearby, setNearby] = useState(null)
  const [teleport, setTeleport] = useState(null)
  const [showLandmarks, setShowLandmarks] = useState(false)
  const supported = useMemo(() => webglAvailable(), [])

  useEffect(() => {
    if (!autoCycle) return undefined
    const timer = setInterval(() => setHour((value) => (value + 0.08) % 24), 300)
    return () => clearInterval(timer)
  }, [autoCycle])

  const goTo = (id) => {
    setTeleport((prev) => ({ id, nonce: (prev?.nonce || 0) + 1 }))
    onSelect(id)
    setShowLandmarks(false)
  }

  const navItems = [
    { id: 'explore', label: 'Explore City', icon: Compass, action: () => { setEra('modern'); setMode('aerial'); setTeleport((prev) => ({ id: 'wuyi-square', nonce: (prev?.nonce || 0) + 1 })) } },
    { id: 'historic', label: 'Historic District', icon: Landmark, action: () => { setEra('historic'); setHour(18.5); setTeleport((prev) => ({ id: 'taiping-street', nonce: (prev?.nonce || 0) + 1 })) } },
    { id: 'modern', label: 'Modern District', icon: Building2, action: () => { setEra('modern'); setHour(14.5); setTeleport((prev) => ({ id: 'changsha-ifs', nonce: (prev?.nonce || 0) + 1 })) } },
    { id: 'landmarks', label: 'Landmarks', icon: MapPinned, action: () => setShowLandmarks((value) => !value) },
    { id: 'compare', label: 'Compare Eras', icon: Camera, action: () => onNavigate('evolution') },
    { id: 'guide', label: 'AI City Guide', icon: Bot, action: () => onNavigate('assistant') },
  ]

  const nearbyLandmark = CITY_LANDMARKS.find((item) => item.id === nearby)

  if (!supported) {
    return (
      <div className="city-world no-webgl">
        <img src={assetUrl('/assets/landmarks/yuelu-mountain.jpg')} alt="Changsha city view" />
        <div><strong>3D CITY UNAVAILABLE</strong><span>This browser cannot create a WebGL context. All city information remains available below.</span></div>
      </div>
    )
  }

  return (
    <div className="city-world">
      <div className="city-world-canvas">
        <AppErrorBoundary fallback={<div className="scene-fallback">The 3D environment could not start. Use the landmark list instead.</div>}>
          <Canvas
            shadows
            dpr={[1, 1.6]}
            camera={{ position: [6.4, 7.4, 12.5], fov: 55, near: 0.08, far: 120 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>
              <CityEnvironment era={era} hour={hour} autoCycle={autoCycle} />
              <CityControls
                mode={mode}
                era={era}
                teleport={teleport}
                onMove={setPosition}
                onNearby={setNearby}
                onInteract={onSelect}
              />
            </Suspense>
          </Canvas>
        </AppErrorBoundary>

        <div className="city-world-top">
          <span className="city-world-live"><i /> LIVE 3D ENVIRONMENT</span>
          <span>{era === 'historic' ? 'HISTORIC RECONSTRUCTION' : era === 'future' ? 'FICTIONAL CONCEPT' : 'MODERN CITY · GLB ASSETS'}</span>
        </div>

        <nav className="city-nav-panel" aria-label="City navigation">
          <span className="city-nav-title">CITY NAVIGATION</span>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button key={item.id} type="button" onClick={item.action}>
                <Icon size={15} /> {item.label}
              </button>
            )
          })}
          {showLandmarks && (
            <div className="city-teleport-list">
              {CITY_LANDMARKS.map((landmark) => (
                <button key={landmark.id} type="button" onClick={() => goTo(landmark.id)}>
                  {landmark.chinese} <small>{landmark.name}</small>
                </button>
              ))}
            </div>
          )}
        </nav>

        <div className="city-control-panel">
          <span className="city-control-title">EXPLORATION MODE</span>
          <div className="city-mode-buttons">
            {[
              { id: 'walk', label: 'Walk', icon: PersonStanding },
              { id: 'third', label: 'Third person', icon: Camera },
              { id: 'aerial', label: 'Aerial', icon: Compass },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button key={item.id} type="button" className={mode === item.id ? 'is-active' : ''} onClick={() => setMode(item.id)}>
                  <Icon size={13} /> {item.label}
                </button>
              )
            })}
          </div>
          <label className="city-time">
            <span>{hour < 6 || hour > 19 ? <Moon size={13} /> : <Sun size={13} />} {Math.floor(hour).toString().padStart(2, '0')}:{Math.floor((hour % 1) * 60).toString().padStart(2, '0')}</span>
            <input type="range" min="0" max="23.9" step="0.1" value={hour} onChange={(event) => { setHour(Number(event.target.value)); setAutoCycle(false) }} />
          </label>
          <button type="button" className={`city-cycle ${autoCycle ? 'is-active' : ''}`} onClick={() => setAutoCycle((value) => !value)}>
            {autoCycle ? 'Pause day/night' : 'Auto day/night'}
          </button>
          <p>WASD move · drag to look · scroll zoom · click ground to move · E to inspect</p>
        </div>

        <Minimap position={position} selectedId={selectedId} />

        {nearbyLandmark && (
          <div className="poi-prompt">
            <span className="poi-dot" />
            <div>
              <strong>{nearbyLandmark.name}</strong>
              <small>{nearbyLandmark.chinese} · nearby</small>
            </div>
            <button type="button" onClick={() => onSelect(nearbyLandmark.id)}>Inspect · E</button>
          </div>
        )}

        <div className="city-world-legend">
          <span>ARTISTIC RECONSTRUCTION · REAL COORDINATES</span>
          <span>LOD + INSTANCING · DYNAMIC LIGHTING</span>
        </div>
      </div>
    </div>
  )
}
