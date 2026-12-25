/* eslint-disable react-hooks/immutability -- scene objects are updated imperatively inside useFrame */
import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import {
  BRIDGES, HISTORIC_SHOPS, MODERN_BUILDINGS, PARK_TREES, RIVER_PATH,
  ROADS, STREET_LIGHTS,
} from './cityData.js'
import { assetUrl } from '../utils/assetUrl.js'

const WATER_VERTEX = `
  varying vec2 vUv;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.y += sin(p.x * 2.4 + uTime * 0.9) * 0.035 + cos(p.z * 1.7 - uTime * 0.7) * 0.028;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const WATER_FRAGMENT = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uDay;
  uniform vec3 uNight;
  uniform float uNightMix;
  void main() {
    float ripple = sin(vUv.y * 60.0 + uTime * 1.6) * 0.5 + 0.5;
    float glint = pow(ripple, 9.0) * 0.5;
    vec3 base = mix(uDay, uNight, uNightMix);
    vec3 color = base + vec3(0.05, 0.32, 0.42) * glint * (0.45 + uNightMix * 0.5);
    gl_FragColor = vec4(color, 0.94);
  }
`

function makeRibbonGeometry(points, width, y = 0) {
  const positions = []
  const uvs = []
  const indices = []
  for (let i = 0; i < points.length; i += 1) {
    const prev = points[Math.max(0, i - 1)]
    const next = points[Math.min(points.length - 1, i + 1)]
    const dx = next[0] - prev[0]
    const dz = next[1] - prev[1]
    const len = Math.hypot(dx, dz) || 1
    const nx = -dz / len
    const nz = dx / len
    const [x, z] = points[i]
    positions.push(x + nx * width / 2, y, z + nz * width / 2)
    positions.push(x - nx * width / 2, y, z - nz * width / 2)
    const t = i / (points.length - 1)
    uvs.push(0, t, 1, t)
  }
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = i * 2
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function XiangRiver({ nightMix }) {
  const geometry = useMemo(() => makeRibbonGeometry(RIVER_PATH, 2.35, 0.035), [])
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDay: { value: new THREE.Color('#164e70') },
      uNight: { value: new THREE.Color('#08243c') },
      uNightMix: { value: 0 },
    },
    vertexShader: WATER_VERTEX,
    fragmentShader: WATER_FRAGMENT,
    transparent: true,
    side: THREE.DoubleSide,
  }), [])

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime
    material.uniforms.uNightMix.value = nightMix
  })

  return <mesh geometry={geometry} material={material} receiveShadow />
}

function Roads() {
  return (
    <group>
      {ROADS.map((road) => {
        const geometry = makeRibbonGeometry(road.points, road.width, 0.055)
        return (
          <mesh key={road.id} geometry={geometry} receiveShadow>
            <meshStandardMaterial color={road.historic ? '#3a332c' : '#1a2733'} roughness={0.92} metalness={0.05} />
          </mesh>
        )
      })}
      {ROADS.flatMap((road) => {
        const markings = []
        for (let i = 0; i < road.points.length - 1; i += 1) {
          const [x1, z1] = road.points[i]
          const [x2, z2] = road.points[i + 1]
          const dx = x2 - x1
          const dz = z2 - z1
          const len = Math.hypot(dx, dz)
          const count = Math.floor(len / 0.55)
          for (let j = 0; j < count; j += 1) {
            const t = (j + 0.5) / count
            markings.push({
              x: x1 + dx * t, z: z1 + dz * t,
              rotation: Math.atan2(dx, dz),
            })
          }
        }
        return markings.map((mark, index) => (
          <mesh key={`${road.id}-${index}`} position={[mark.x, 0.062, mark.z]} rotation={[-Math.PI / 2, 0, mark.rotation]}>
            <planeGeometry args={[0.035, 0.25]} />
            <meshBasicMaterial color={road.historic ? '#8d7350' : '#6fb7c8'} transparent opacity={0.5} />
          </mesh>
        ))
      })}
    </group>
  )
}

function Bridges({ nightMix }) {
  return (
    <group>
      {BRIDGES.map((bridge) => (
        <group key={bridge.id} position={[2.55, 0, bridge.z]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.9, 0.16, bridge.width]} />
            <meshStandardMaterial color="#405664" roughness={0.7} metalness={0.25} />
          </mesh>
          {[-1.75, 1.75].map((x) => (
            <mesh key={x} position={[x, 0.2, 0]} castShadow>
              <cylinderGeometry args={[0.16, 0.2, 0.8, 12]} />
              <meshStandardMaterial color="#334453" roughness={0.8} />
            </mesh>
          ))}
          {[-0.48, 0.48].map((z) => (
            <mesh key={z} position={[0, 0.62, z]}>
              <boxGeometry args={[3.9, 0.06, 0.05]} />
              <meshStandardMaterial color="#7dd8e0" emissive="#3fd8ff" emissiveIntensity={0.25 + nightMix * 1.5} />
            </mesh>
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <mesh key={i} position={[-1.7 + i * 0.43, 0.62, 0]}>
              <boxGeometry args={[0.035, 0.36, bridge.width]} />
              <meshStandardMaterial color="#5d7788" metalness={0.6} roughness={0.35} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function GLBModel({ url, position, rotation = [0, 0, 0], scale = 1, fallback }) {
  const { scene } = useGLTF(url)
  const cloned = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse((child) => {
      if (!child.isMesh) return
      child.castShadow = true
      child.receiveShadow = true
      if (child.material) {
        child.material = child.material.clone()
        child.material.metalness = Math.min(child.material.metalness ?? 0, 0.28)
        child.material.roughness = Math.max(child.material.roughness ?? 0.5, 0.45)
        child.material.envMapIntensity = 0
      }
    })
    return copy
  }, [scene])
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={cloned} castShadow receiveShadow />
      {fallback}
    </group>
  )
}

function WindowGrid({ buildings, nightMix }) {
  const ref = useRef()
  const transforms = useMemo(() => {
    const matrix = new THREE.Matrix4()
    const items = []
    buildings.forEach((b) => {
      const rows = Math.floor(b.h / 1.35)
      for (let r = 1; r < rows; r += 1) {
        const y = r * 1.32
        items.push(new THREE.Vector3(b.x, y, b.z + b.d / 2 + 0.012))
        items.push(new THREE.Vector3(b.x, y, b.z - b.d / 2 - 0.012))
        items.push(new THREE.Vector3(b.x + b.w / 2 + 0.012, y, b.z))
        items.push(new THREE.Vector3(b.x - b.w / 2 - 0.012, y, b.z))
      }
    })
    return items.map((v) => matrix.clone().makeTranslation(v.x, v.y, v.z))
  }, [buildings])

  useEffect(() => {
    if (!ref.current) return
    transforms.forEach((matrix, index) => ref.current.setMatrixAt(index, matrix))
    ref.current.instanceMatrix.needsUpdate = true
  }, [transforms])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, transforms.length]} frustumCulled>
      <planeGeometry args={[0.42, 0.34]} />
      <meshStandardMaterial
        color="#9fe7f0"
        emissive="#4bc4dc"
        emissiveIntensity={0.1 + nightMix * 1.8}
        transparent
        opacity={0.55 + nightMix * 0.4}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  )
}

function ProceduralTower({ building, nightMix }) {
  const { x, z, w, d, h, tone } = building
  const colors = ['#2a6685', '#31779a', '#2b607d']
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.5, 1.1, d + 0.5]} />
        <meshStandardMaterial color="#314b5c" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh position={[0, h / 2 + 0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={colors[tone]} roughness={0.38} metalness={0.3} />
      </mesh>
      <mesh position={[0, h + 1.4, 0]} castShadow>
        <boxGeometry args={[w * 0.72, 1.6, d * 0.72]} />
        <meshStandardMaterial color="#244f68" roughness={0.28} metalness={0.6} />
      </mesh>
      <mesh position={[0, h + 2.5, 0]}>
        <boxGeometry args={[w * 0.76, 0.07, d * 0.76]} />
        <meshStandardMaterial color="#7ce6df" emissive="#3fd8ff" emissiveIntensity={0.3 + nightMix * 2} />
      </mesh>
      {[0.35, 0.65].map((t) => (
        <mesh key={t} position={[0, h * t, 0]}>
          <boxGeometry args={[w + 0.12, 0.08, d + 0.12]} />
          <meshStandardMaterial color="#6ca6b8" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function ModernDistrict({ nightMix }) {
  return (
    <group>
      {MODERN_BUILDINGS.map((building) => (
        <ProceduralTower key={building.id} building={building} nightMix={nightMix} />
      ))}
      <WindowGrid buildings={MODERN_BUILDINGS} nightMix={nightMix} />
      <Suspense fallback={null}>
        <GLBModel url={assetUrl('/assets/models/modern-tower.glb')} position={[4.86, 0, 5.86]} scale={0.32} />
        <GLBModel url={assetUrl('/assets/models/modern-tower.glb')} position={[6.05, 0, 4.95]} rotation={[0, 0.7, 0]} scale={0.22} />
      </Suspense>
    </group>
  )
}

function HistoricDistrict({ nightMix }) {
  return (
    <group>
      {HISTORIC_SHOPS.map((shop) => (
        <Suspense key={shop.id} fallback={null}>
          <GLBModel
            url={assetUrl('/assets/models/traditional-shop.glb')}
            position={[shop.x, 0, shop.z]}
            rotation={[0, shop.rotation, 0]}
            scale={shop.scale}
          />
        </Suspense>
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} position={[3.15 + (i % 2) * 1.6, 2.5, 4.8 + i * 0.26]}>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshStandardMaterial
            color="#d43b2a"
            emissive="#ff5a2a"
            emissiveIntensity={0.2 + nightMix * 1.4}
            roughness={0.5}
          />
        </mesh>
      ))}
      <mesh position={[3.88, 0.02, 6.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.9, 3.6]} />
        <meshStandardMaterial color="#5b4a38" roughness={0.95} />
      </mesh>
    </group>
  )
}

function LandmarkStructures({ nightMix }) {
  return (
    <group>
      {/* Orange Isle */}
      <mesh position={[3.15, 0.1, 8.16]} scale={[1.5, 0.16, 3.6]} castShadow receiveShadow>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#2d6a52" roughness={0.95} />
      </mesh>
      <mesh position={[3.15, 0.75, 8.8]} castShadow>
        <boxGeometry args={[0.16, 1.4, 0.16]} />
        <meshStandardMaterial color="#c8a565" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[3.15, 1.5, 8.8]}>
        <sphereGeometry args={[0.22, 14, 12]} />
        <meshStandardMaterial color="#e2c483" emissive="#ffd166" emissiveIntensity={0.25 + nightMix * 0.8} />
      </mesh>

      {/* Yuelu Mountain */}
      <mesh position={[-0.2, 0, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <coneGeometry args={[2.9, 3.4, 24, 4]} />
        <meshStandardMaterial color="#1d5146" roughness={1} flatShading />
      </mesh>

      {/* Yuelu Academy */}
      <Suspense fallback={null}>
        <GLBModel url={assetUrl('/assets/models/traditional-shop.glb')} position={[-0.4, 0, 8.18]} scale={1.05} />
      </Suspense>
      <mesh position={[-0.4, 1.65, 7.5]} castShadow>
        <boxGeometry args={[2.2, 0.16, 0.22]} />
        <meshStandardMaterial color="#7a3a28" roughness={0.8} />
      </mesh>

      {/* Hunan Museum */}
      <group position={[6.9, 0, 2.4]}>
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.8, 1.8]} />
          <meshStandardMaterial color="#3b5669" roughness={0.55} metalness={0.25} />
        </mesh>
        <mesh position={[0, 1.95, 0]} castShadow>
          <boxGeometry args={[3.0, 0.28, 2.1]} />
          <meshStandardMaterial color="#6e8a9a" roughness={0.4} metalness={0.35} />
        </mesh>
        {[-0.9, -0.3, 0.3, 0.9].map((x) => (
          <mesh key={x} position={[x, 1.05, 0.93]}>
            <cylinderGeometry args={[0.09, 0.09, 1.6, 12]} />
            <meshStandardMaterial color="#b9cdd6" roughness={0.5} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function Trees({ nightMix }) {
  const trunkRef = useRef()
  const crownRef = useRef()
  const trunkMatrix = useMemo(() => {
    const m = new THREE.Matrix4()
    return PARK_TREES.map((tree) => m.clone().compose(
      new THREE.Vector3(tree.x, 0.32 * tree.scale, tree.z),
      new THREE.Quaternion(),
      new THREE.Vector3(tree.scale, tree.scale, tree.scale),
    ))
  }, [])
  const crownMatrix = useMemo(() => {
    const m = new THREE.Matrix4()
    return PARK_TREES.map((tree) => m.clone().compose(
      new THREE.Vector3(tree.x, 1.05 * tree.scale, tree.z),
      new THREE.Quaternion(),
      new THREE.Vector3(tree.scale, tree.scale, tree.scale),
    ))
  }, [])

  useEffect(() => {
    trunkMatrix.forEach((matrix, i) => trunkRef.current?.setMatrixAt(i, matrix))
    crownMatrix.forEach((matrix, i) => crownRef.current?.setMatrixAt(i, matrix))
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true
    if (crownRef.current) crownRef.current.instanceMatrix.needsUpdate = true
  }, [trunkMatrix, crownMatrix])

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, PARK_TREES.length]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.7, 6]} />
        <meshStandardMaterial color="#4b3728" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[undefined, undefined, PARK_TREES.length]} castShadow>
        <coneGeometry args={[0.42, 1.25, 7]} />
        <meshStandardMaterial color="#2e7a5b" roughness={0.95} emissive="#143c30" emissiveIntensity={nightMix * 0.4} />
      </instancedMesh>
    </group>
  )
}

function StreetLights({ nightMix }) {
  const lamps = STREET_LIGHTS
  return (
    <group>
      {lamps.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.018, 0.025, 1.3, 6]} />
            <meshStandardMaterial color="#35536a" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[0, 1.33, 0]}>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshStandardMaterial color="#d7f6ff" emissive="#7ce6df" emissiveIntensity={0.15 + nightMix * 2.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Traffic({ nightMix, enabled }) {
  const groupRef = useRef()
  const cars = useMemo(() => Array.from({ length: 10 }, (_, i) => ({
    road: i % 3,
    offset: (i * 0.23) % 1,
    speed: 0.012 + (i % 4) * 0.003,
  })), [])
  useFrame(({ clock }) => {
    if (!enabled || !groupRef.current) return
    groupRef.current.children.forEach((car, i) => {
      const t = (clock.elapsedTime * cars[i].speed + cars[i].offset) % 1
      const road = ROADS[cars[i].road]
      const a = road.points[0]
      const b = road.points[road.points.length - 1]
      car.position.set(a[0] + (b[0] - a[0]) * t, 0.15, a[1] + (b[1] - a[1]) * t)
      car.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1])
    })
  })
  return (
    <group ref={groupRef}>
      {cars.map((car, i) => (
        <mesh key={i}>
          <boxGeometry args={[0.16, 0.14, 0.34]} />
          <meshStandardMaterial color={i % 2 ? '#9ec9d8' : '#d7e6ec'} emissive="#8ff5df" emissiveIntensity={nightMix * 0.5} />
        </mesh>
      ))}
    </group>
  )
}

export default function CityEnvironment({ era = 'modern', hour = 20, autoCycle = true }) {
  const sunRef = useRef()
  const ambientRef = useRef()
  const hemiRef = useRef()

  const hourFloat = hour
  const day = Math.max(0, Math.sin(((hourFloat - 6) / 12) * Math.PI))
  const nightMix = 1 - Math.min(1, day * 1.5)
  const sunPos = [Math.cos(((hourFloat - 6) / 12) * Math.PI) * 18, 3 + day * 22, 8]

  const fogColor = useMemo(
    () => new THREE.Color('#0a2236').lerp(new THREE.Color('#06111f'), nightMix),
    [nightMix],
  )
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    scene.fog = new THREE.Fog(fogColor.clone(), 14, 52)
    scene.background = fogColor.clone()
    return () => { scene.fog = null; scene.background = null }
  }, [scene, fogColor])

  useFrame(() => {
    if (scene.fog) scene.fog.color.copy(fogColor)
    if (scene.background?.isColor) scene.background.copy(fogColor)
    if (sunRef.current) {
      sunRef.current.position.set(...sunPos)
      sunRef.current.intensity = 0.75 + day * 2.1
      sunRef.current.color.set(nightMix > 0.7 ? '#8fb6ff' : '#fff3d6')
    }
    if (ambientRef.current) ambientRef.current.intensity = 0.45 + day * 0.55
    if (hemiRef.current) hemiRef.current.intensity = 0.35 + day * 0.55
  })

  const showHistoric = era === 'historic'
  const showModern = era === 'modern' || era === 'future'

  return (
    <group>
      <ambientLight ref={ambientRef} intensity={0.55} />
      <hemisphereLight ref={hemiRef} args={['#9ecfff', '#0d2a34', 0.5]} />
      <directionalLight
        ref={sunRef}
        position={sunPos}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -0.02, 5]} receiveShadow>
        <planeGeometry args={[34, 40]} />
        <meshStandardMaterial color={showHistoric ? '#324532' : '#234157'} roughness={1} />
      </mesh>

      <XiangRiver nightMix={nightMix} />
      <Roads />
      <Bridges nightMix={nightMix} />
      <Trees nightMix={nightMix} />
      <StreetLights nightMix={nightMix} />
      <LandmarkStructures nightMix={nightMix} />
      {showHistoric && <HistoricDistrict nightMix={nightMix} />}
      {showModern && <ModernDistrict nightMix={nightMix} />}
      {showModern && <Traffic nightMix={nightMix} enabled={autoCycle || hour > 18} />}
    </group>
  )
}

useGLTF.preload(assetUrl('/assets/models/traditional-shop.glb'))
useGLTF.preload(assetUrl('/assets/models/modern-tower.glb'))
