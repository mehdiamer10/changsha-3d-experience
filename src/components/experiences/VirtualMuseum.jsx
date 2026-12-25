import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Info, Rotate3D, ZoomIn } from 'lucide-react'
import AppErrorBoundary from '../ErrorBoundary.jsx'
import { MAWANGDUI_ARTIFACTS } from '../../data/history.js'
import { getSources } from '../../data/sources.js'

function Reconstruction({ index }) {
  if (index === 0) {
    return (
      <group rotation={[0.15, 0, 0]}>
        <mesh><boxGeometry args={[2.3, 1.7, 0.08]} /><meshStandardMaterial color="#b79a63" roughness={0.8} /></mesh>
        <mesh position={[0, 0, 0.05]}><boxGeometry args={[1.1, 0.9, 0.02]} /><meshStandardMaterial color="#8d3b26" roughness={0.7} /></mesh>
        <mesh position={[0, -0.95, 0.08]}><boxGeometry args={[0.9, 0.6, 0.02]} /><meshStandardMaterial color="#2f4b3f" roughness={0.8} /></mesh>
      </group>
    )
  }
  if (index === 1) {
    return (
      <group position={[0, 0.2, 0]}>
        <mesh>
          <sphereGeometry args={[1.15, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color="#ad4c34" emissive="#4a150c" emissiveIntensity={0.35} roughness={0.42} side={2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.07, 14, 56]} />
          <meshStandardMaterial color="#e8c9a0" roughness={0.5} metalness={0.1} />
        </mesh>
        <mesh position={[0, -1.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.55, 32]} />
          <meshStandardMaterial color="#7a2d20" roughness={0.6} side={2} />
        </mesh>
      </group>
    )
  }
  if (index === 2) {
    return (
      <group rotation={[0.2, 0.4, 0]}>
        <mesh><planeGeometry args={[2.2, 1.5, 16, 10]} /><meshStandardMaterial color="#d9c9a3" roughness={0.9} side={2} /></mesh>
        <mesh position={[0, 0, 0.03]} rotation={[0, 0, 0.3]}><boxGeometry args={[1.8, 0.12, 0.05]} /><meshStandardMaterial color="#7a3b2a" /></mesh>
      </group>
    )
  }
  if (index === 3) {
    return (
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh><cylinderGeometry args={[0.34, 0.34, 2.1, 28]} /><meshStandardMaterial color="#c9b58a" roughness={0.85} /></mesh>
        <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.36, 0.36, 0.1, 28]} /><meshStandardMaterial color="#4a3524" /></mesh>
        <mesh position={[0, -1.05, 0]}><cylinderGeometry args={[0.36, 0.36, 0.1, 28]} /><meshStandardMaterial color="#4a3524" /></mesh>
      </group>
    )
  }
  return (
    <group>
      <mesh position={[0, 0.2, 0]}><boxGeometry args={[2.4, 1.2, 1.3]} /><meshStandardMaterial color="#3c2b1c" roughness={0.8} /></mesh>
      <mesh position={[0, 0.94, 0]}><boxGeometry args={[2.5, 0.22, 1.4]} /><meshStandardMaterial color="#5b4029" roughness={0.75} /></mesh>
      <mesh position={[0, -0.55, 0]}><boxGeometry args={[2.5, 0.22, 1.4]} /><meshStandardMaterial color="#241a12" /></mesh>
    </group>
  )
}

export default function VirtualMuseum() {
  const [selected, setSelected] = useState(0)
  const artifact = MAWANGDUI_ARTIFACTS[selected]
  const sources = getSources(artifact.sources || [])

  return (
    <div className="exp-museum">
      <div className="exp-museum-head">
        <div>
          <span className="mini-kicker">THE MAWANGDUI EXHIBITION · HAN DYNASTY</span>
          <h3>Objects preserved under the earth</h3>
          <p>Rotate and zoom each reconstruction, then compare it with the verified museum photography and historical explanation.</p>
        </div>
        <div className="exp-museum-count">{String(selected + 1).padStart(2, '0')} / {String(MAWANGDUI_ARTIFACTS.length).padStart(2, '0')}</div>
      </div>

      <div className="exp-museum-layout">
        <aside className="exp-museum-rail" role="tablist" aria-label="Exhibition objects">
          {MAWANGDUI_ARTIFACTS.map((item, index) => (
            <button key={item.id} type="button" role="tab" aria-selected={index === selected} className={index === selected ? 'is-active' : ''} onClick={() => setSelected(index)}>
              <span>{item.category}</span>
              <strong>{item.name}</strong>
              <small>{item.chinese}</small>
            </button>
          ))}
        </aside>

        <div className="exp-museum-layout-inner">
          <div className="exp-model-stage">
            <AppErrorBoundary fallback={<div className="exp-fallback">3D reconstruction unavailable on this device.</div>}>
              <Canvas camera={{ position: [0, 0.6, 3.6], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={2.1} />
                <hemisphereLight intensity={1.4} groundColor="#1a2636" />
                <directionalLight position={[3, 4, 5]} intensity={3} />
                <pointLight position={[-3, -1, 2]} intensity={1.2} color="#ffd9a0" />
                <Reconstruction index={selected} />
                <OrbitControls enablePan={false} minDistance={2.4} maxDistance={7} autoRotate autoRotateSpeed={0.6} />
              </Canvas>
            </AppErrorBoundary>
            <div className="exp-model-hint"><Rotate3D size={13} /> Drag to rotate <ZoomIn size={13} /> Scroll to zoom</div>
            <div className="exp-model-label">ARTISTIC 3D RECONSTRUCTION · NOT A SCAN</div>
          </div>
          <div className="exp-object-copy">
            <span>{artifact.category}</span>
            <h4>{artifact.name}</h4>
            <small>{artifact.chinese}</small>
            <p>{artifact.description}</p>
            <div className="exp-object-why"><strong>Why it matters</strong><p>{artifact.why}</p></div>
            <figure className="exp-object-photo">
              <img src={artifact.image.src} alt={artifact.image.note || artifact.name} />
              <figcaption>{artifact.image.note || artifact.image.credit} · <a href={artifact.image.page} target="_blank" rel="noreferrer">{artifact.image.credit}</a></figcaption>
            </figure>
            <div className="exp-object-sources">
              {sources.map((source) => <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}
            </div>
          </div>
        </div>
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>Provenance:</strong> the interactive objects are simple artistic reconstructions made for this project, not photogrammetry or museum scans. The photographs beside them are representative historic objects with their own credits. No Mawangdui artefact scan was available under a verified licence.</p>
      </div>
    </div>
  )
}
