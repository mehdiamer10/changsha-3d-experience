import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Building2, Camera, Landmark, Sparkles, WandSparkles } from 'lucide-react'
import * as THREE from 'three'
import CityEnvironment from '../city/CityEnvironment.jsx'
import AppErrorBoundary from './ErrorBoundary.jsx'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { ThenNowSlider } from './ComparisonFeatures.jsx'
import { assetUrl } from '../utils/assetUrl.js'

// The same viewpoint is used in every era, so architecture can be compared directly.
const VIEWPOINT = { position: [8.2, 3.6, 13.8], target: [3.9, 1.2, 6.2] }

const MODES = [
  {
    id: 'historic',
    label: 'Historic Changsha',
    chinese: '历史长沙',
    icon: Landmark,
    hour: 18.5,
    tag: 'ILLUSTRATIVE RECONSTRUCTION',
    text: 'Timber shopfronts, curved tiled roofs, red lanterns and narrow pedestrian lanes around Taiping Street. Warm evening light replaces the modern skyline.',
    details: ['Wooden frame architecture', 'Curved tiled roofs', 'Lantern-lit shopfronts', 'Narrow historic street'],
  },
  {
    id: 'modern',
    label: 'Modern Changsha',
    chinese: '现代长沙',
    icon: Building2,
    hour: 14.5,
    tag: 'ARTISTIC RECONSTRUCTION',
    text: 'Glass towers, illuminated roads, bridges and the IFS-inspired skyline. Real positions anchor the reconstruction; individual buildings are artistic models. The real, geospatial Changsha is in the Explorer section above.',
    details: ['Glass office towers', 'LED-lit bridges', 'Widened urban roads', 'Mixed-use podiums'],
  },
  {
    id: 'future',
    label: 'Changsha 2050',
    chinese: '长沙 2050',
    icon: WandSparkles,
    hour: 21,
    tag: 'FICTIONAL · AI CONCEPT',
    text: 'An imaginative future built from the same viewpoint. Green towers, elevated transit and cyan lighting are fictional — not a forecast or official plan.',
    details: ['Fictional green towers', 'Imagined elevated transit', 'No factual prediction', 'AI-generated artwork'],
  },
]

function ComparisonCamera({ mode }) {
  const { camera } = useThree()
  const from = useRef(new THREE.Vector3(...VIEWPOINT.position))
  const to = useRef(new THREE.Vector3(...VIEWPOINT.position))
  const progress = useRef(1)

  useEffect(() => {
    from.current.copy(camera.position)
    to.current.set(...VIEWPOINT.position)
    progress.current = 0
  }, [mode, camera])

  useFrame((_, delta) => {
    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + delta / 1.6)
      const eased = 1 - Math.pow(1 - progress.current, 3)
      camera.position.lerpVectors(from.current, to.current, eased)
    }
    camera.lookAt(...VIEWPOINT.target)
  })

  return null
}

export default function EvolutionExperience() {
  const [mode, setMode] = useState('historic')
  const [transitioning, setTransitioning] = useState(false)
  const active = MODES.find((item) => item.id === mode)

  const changeMode = (next) => {
    if (next === mode) return
    setTransitioning(true)
    setMode(next)
  }

  useEffect(() => {
    if (!transitioning) return undefined
    const timer = setTimeout(() => setTransitioning(false), 1650)
    return () => clearTimeout(timer)
  }, [transitioning, mode])

  return (
    <section className="section evolution-section" id="evolution">
      <div className="section-inner">
        <SectionTitle
          index="12"
          eyebrow="THE EVOLUTION OF CHANGSHA"
          title="One viewpoint, three eras"
          chinese="城市演变"
          description="Switch between a reconstructed historic street, today's glass skyline and a clearly labelled fictional 2050 concept. The camera stays fixed so architectural change is directly comparable."
        />

        <div className="era-switcher" role="tablist" aria-label="City era">
          {MODES.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                className={mode === item.id ? 'is-active' : ''}
                onClick={() => changeMode(item.id)}
              >
                <Icon size={16} />
                <span><strong>{item.label}</strong><small>{item.chinese}</small></span>
              </button>
            )
          })}
        </div>

        <Reveal className="evolution-layout">
          <div className="evolution-stage">
            <div className="evolution-stage-top">
              <span>SYNCHRONIZED VIEW · 28.199° N / 112.971° E</span>
              <Tag tone={mode === 'future' ? 'amber' : 'cyan'}>{active.tag}</Tag>
            </div>
            <div className="evolution-canvas">
              <AppErrorBoundary fallback={<div className="scene-fallback">3D comparison unavailable — use the descriptions below.</div>}>
                <Canvas
                  dpr={[1, 1.5]}
                  camera={{ position: VIEWPOINT.position, fov: 48, near: 0.1, far: 120 }}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                >
                  <Suspense fallback={null}>
                    <CityEnvironment era={mode} hour={active.hour} autoCycle />
                    <ComparisonCamera mode={mode} />
                  </Suspense>
                </Canvas>
              </AppErrorBoundary>

              {mode === 'future' && (
                <div className="evolution-future-overlay">
                  <img src={assetUrl('/assets/changsha-2050.png')} alt="Fictional AI-generated Changsha 2050 concept" />
                  <span><WandSparkles size={13} /> FICTIONAL AI CONCEPT · NOT A FORECAST</span>
                </div>
              )}

              <div className={`era-transition ${transitioning ? 'is-active' : ''}`}>
                <span className="era-transition-line" />
                RECONSTRUCTING VIEW · {active.label.toUpperCase()}
              </div>
            </div>
            <div className="evolution-stage-bottom">
              <span>CAMERA LOCKED · SAME POSITION IN EVERY ERA</span>
              <span>{active.tag}</span>
            </div>
          </div>

          <div className="evolution-info glass-panel">
            <span className="mini-kicker"><Camera size={13} /> CURRENT VIEW</span>
            <h3>{active.label}</h3>
            <span className="evolution-zh">{active.chinese}</span>
            <p>{active.text}</p>
            <div className="evolution-details">
              {active.details.map((detail) => <span key={detail}>{detail}</span>)}
            </div>
            <div className="evolution-note">
              <Sparkles size={16} />
              <p>
                {mode === 'future'
                  ? 'This 2050 image is AI-generated fiction. It is not a prediction, plan or depiction of a real place.'
                  : 'Buildings are artistic reconstructions using generated GLB models and procedural detail. Locations use real coordinates; architecture is not survey-accurate.'}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="evolution-photo-compare">
          <div className="evolution-photo-head">
            <span>PHOTOGRAPHIC CROSS-CHECK</span>
            <p>Drag the divider between an illustrative historic scene and a real modern photograph.</p>
          </div>
          <ThenNowSlider />
        </div>
      </div>
    </section>
  )
}
