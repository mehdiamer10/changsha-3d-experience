/* eslint-disable react-hooks/immutability -- projected DOM labels are updated imperatively inside useFrame */
import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { LANDMARKS } from '../data/changsha.js'

// Stylized geometric reconstructions for orientation only.
// They are NOT survey-accurate models of the real buildings.
const POSITIONS = {
  'orange-isle': [-2.5, 0, 1.9],
  'yuelu-mountain': [-2.8, 0, -1.9],
  'yuelu-academy': [-1.1, 0, -2.4],
  'hunan-museum': [2.6, 0, -2.2],
  'taiping-street': [1.25, 0, 1.6],
  'wuyi-square': [2.7, 0, 2.5],
}

function Structure({ shape, active }) {
  const color = active ? '#8ff5df' : '#3f8fb8'
  const glow = active ? '#ffd98a' : '#163b57'

  if (shape === 'island') {
    return (
      <group>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.72, 0.62, 0.22, 32]} />
          <meshStandardMaterial color="#1c5a54" emissive={glow} emissiveIntensity={0.25} roughness={0.8} />
        </mesh>
        <mesh position={[0.1, 0.5, 0]}>
          <boxGeometry args={[0.09, 0.6, 0.09]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0.1, 0.84, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color={active ? '#ffe7a3' : '#6bb7c4'} />
        </mesh>
      </group>
    )
  }

  if (shape === 'mountain') {
    return (
      <group>
        <mesh position={[0, 0.72, 0]}>
          <coneGeometry args={[0.85, 1.45, 6]} />
          <meshStandardMaterial color="#1e5c52" emissive={glow} emissiveIntensity={0.2} roughness={0.95} flatShading />
        </mesh>
        <mesh position={[0, 1.42, 0]}>
          <coneGeometry args={[0.22, 0.32, 6]} />
          <meshBasicMaterial color={active ? '#d9fff1' : '#78b6a5'} />
        </mesh>
      </group>
    )
  }

  if (shape === 'gate') {
    return (
      <group>
        <mesh position={[-0.38, 0.42, 0]}><boxGeometry args={[0.14, 0.84, 0.14]} /><meshStandardMaterial color={color} emissive={glow} emissiveIntensity={0.4} /></mesh>
        <mesh position={[0.38, 0.42, 0]}><boxGeometry args={[0.14, 0.84, 0.14]} /><meshStandardMaterial color={color} emissive={glow} emissiveIntensity={0.4} /></mesh>
        <mesh position={[0, 0.9, 0]}><boxGeometry args={[1.1, 0.12, 0.32]} /><meshStandardMaterial color="#7c5b45" emissive={glow} emissiveIntensity={0.25} /></mesh>
        <mesh position={[0, 1.05, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.72, 0.22, 4]} /><meshStandardMaterial color="#8a654a" emissive={glow} emissiveIntensity={0.3} /></mesh>
      </group>
    )
  }

  if (shape === 'museum') {
    return (
      <group>
        <mesh position={[0, 0.4, 0]}><boxGeometry args={[1.5, 0.8, 0.9]} /><meshStandardMaterial color="#274660" emissive={glow} emissiveIntensity={0.3} roughness={0.6} /></mesh>
        <mesh position={[0, 0.86, 0]}><boxGeometry args={[1.7, 0.12, 1.05]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} /></mesh>
        <mesh position={[0, 1.04, 0]}><boxGeometry args={[0.6, 0.24, 0.6]} /><meshBasicMaterial color={active ? '#ffe7a3' : '#4b8ba6'} /></mesh>
      </group>
    )
  }

  if (shape === 'street') {
    return (
      <group>
        {[-0.55, -0.18, 0.19, 0.56].map((x, i) => (
          <mesh key={x} position={[x, 0.3 + (i % 2) * 0.12, 0]}>
            <boxGeometry args={[0.3, 0.6 + (i % 2) * 0.24, 0.4]} />
            <meshStandardMaterial color="#6b4f44" emissive={glow} emissiveIntensity={0.3} />
          </mesh>
        ))}
        <mesh position={[0, 0.03, 0.42]}><boxGeometry args={[1.7, 0.04, 0.12]} /><meshBasicMaterial color={color} /></mesh>
      </group>
    )
  }

  return (
    <group>
      <mesh position={[0, 0.85, 0]}><boxGeometry args={[0.55, 1.7, 0.55]} /><meshStandardMaterial color="#244a68" emissive={glow} emissiveIntensity={0.35} metalness={0.4} roughness={0.35} /></mesh>
      <mesh position={[0, 1.8, 0]}><boxGeometry args={[0.32, 0.32, 0.32]} /><meshBasicMaterial color={active ? '#ffe7a3' : '#67b2c9'} /></mesh>
      {[0.6, 1.2, 1.6].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.012, 6, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  )
}

function LandmarkNode({ landmark, active, onSelect, labelsRef }) {
  const [hovered, setHovered] = useState(false)
  const position = POSITIONS[landmark.id] || [0, 0, 0]
  const ringRef = useRef()
  const tmpProject = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock, camera, size }) => {
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2.2 + position[0]) * (active ? 0.14 : 0.04))
    }
    const element = labelsRef?.current?.[landmark.id]
    if (element) {
      tmpProject.set(position[0], position[1] + 2.05, position[2]).project(camera)
      const x = (tmpProject.x * 0.5 + 0.5) * size.width
      const y = (-tmpProject.y * 0.5 + 0.5) * size.height
      element.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
      element.style.opacity = tmpProject.z < 1 ? '1' : '0'
      element.classList.toggle('is-active', active)
    }
  })

  return (
    <group position={position}>
      <mesh
        position={[0, 0.03, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(event) => { event.stopPropagation(); onSelect(landmark.id) }}
        onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        <circleGeometry args={[0.88, 32]} />
        <meshBasicMaterial color={active || hovered ? '#1c6d7a' : '#123349'} transparent opacity={active ? 0.85 : 0.55} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.78, 0.82, 48]} />
        <meshBasicMaterial color={active ? '#8ff5df' : '#2e7791'} transparent opacity={active ? 0.9 : 0.45} side={THREE.DoubleSide} />
      </mesh>
      <group onClick={(event) => { event.stopPropagation(); onSelect(landmark.id) }}>
        <Structure shape={landmark.shape} active={active || hovered} />
      </group>
    </group>
  )
}

function FocusRig({ selectedId, controlsRef }) {
  const target = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, delta) => {
    if (!controlsRef.current) return
    const pos = selectedId ? POSITIONS[selectedId] : null
    target.set(pos ? pos[0] * 0.35 : 0, pos ? 0.35 : 0.2, pos ? pos[2] * 0.35 : 0)
    controlsRef.current.target.x = THREE.MathUtils.damp(controlsRef.current.target.x, target.x, 1.6, delta)
    controlsRef.current.target.y = THREE.MathUtils.damp(controlsRef.current.target.y, target.y, 1.6, delta)
    controlsRef.current.target.z = THREE.MathUtils.damp(controlsRef.current.target.z, target.z, 1.6, delta)
  })
  return null
}

export default function CityScene({ selectedId, onSelect }) {
  const controlsRef = useRef()
  const labelRefs = useRef({})

  return (
    <div className="city-scene-root">
      <Canvas
        camera={{ position: [0, 4.6, 7.6], fov: 45, near: 0.1, far: 60 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 6, 4]} intensity={1.6} />
        <pointLight position={[-3, 2, -2]} color="#49d6ff" intensity={18} distance={14} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <planeGeometry args={[13, 10]} />
          <meshStandardMaterial color="#071a2b" roughness={0.95} metalness={0.1} />
        </mesh>
        <gridHelper args={[13, 26, '#1d5873', '#123449']} position={[0, 0.001, 0]} />

        <mesh rotation={[-Math.PI / 2, 0, -0.12]} position={[0, 0.012, 0]}>
          <planeGeometry args={[1.15, 10]} />
          <meshBasicMaterial color="#0e5c83" transparent opacity={0.7} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, -0.12]} position={[0, 0.016, 0]}>
          <planeGeometry args={[1.28, 10]} />
          <meshBasicMaterial color="#49c9e8" transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>

        {LANDMARKS.map((landmark) => (
          <LandmarkNode
            key={landmark.id}
            landmark={landmark}
            active={selectedId === landmark.id}
            onSelect={onSelect}
            labelsRef={labelRefs}
          />
        ))}

        <FocusRig selectedId={selectedId} controlsRef={controlsRef} />
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={4.5}
          maxDistance={13}
          minPolarAngle={0.35}
          maxPolarAngle={1.32}
          rotateSpeed={0.55}
        />
      </Canvas>

      {LANDMARKS.map((landmark) => (
        <button
          key={landmark.id}
          type="button"
          ref={(element) => { labelRefs.current[landmark.id] = element }}
          className="city-node-label"
          onClick={() => onSelect(landmark.id)}
          style={{ opacity: 0 }}
        >
          {landmark.chinese}
        </button>
      ))}
    </div>
  )
}
