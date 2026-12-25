/* eslint-disable react-hooks/immutability -- React Three Fiber mutates camera/scene objects inside useFrame by design */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { CITY } from '../data/changsha.js'
import { assetUrl } from '../utils/assetUrl.js'

const GLOBE_RADIUS = 1.5

// Simplified China boundary (lon, lat). Used only as a geometric highlight.
const CHINA_OUTLINE = [
  [73.5, 39], [76, 41], [80, 45], [85, 47], [90, 45], [96, 43], [101, 42.5],
  [105, 41.8], [110, 42.5], [114, 46.5], [119, 50], [124, 53.5], [127, 49.5],
  [130, 47.8], [134.5, 48.3], [135, 47], [131, 45], [130.7, 42.9], [128, 41.5],
  [124.5, 40], [122, 39.5], [121, 38], [119, 37], [121, 35], [120.5, 33],
  [121.5, 31], [119.5, 30], [121, 28], [120, 26], [118, 24.5], [116, 23],
  [113.5, 22], [110, 21], [108, 21.5], [106, 22], [104, 22.5], [102, 22.5],
  [99, 24], [97.5, 25], [98, 27.5], [96, 29], [93, 28.5], [89, 27.5],
  [85, 28.5], [81, 30], [79, 32.5], [76, 35.5], [74, 37], [73.5, 39],
]

const CONTINENTS = [
  [[-168, 72], [-125, 72], [-105, 60], [-80, 50], [-55, 25], [-95, 8], [-125, 32]],
  [[-82, 12], [-50, 8], [-42, -12], [-55, -35], [-70, -55], [-80, -20]],
  [[-18, 36], [35, 37], [52, 12], [35, -35], [12, -35], [-5, 5]],
  [[-12, 72], [35, 72], [60, 55], [95, 70], [155, 60], [175, 45], [145, 25], [110, 5], [75, 10], [48, 35], [20, 30], [0, 42]],
  [[112, -10], [155, -10], [153, -40], [115, -36]],
]

function latLonToVector3(lat, lon, radius = GLOBE_RADIUS) {
  const phi = THREE.MathUtils.degToRad(lat)
  const theta = THREE.MathUtils.degToRad(lon)
  // Matches the UV layout of an equirectangular Earth texture on SphereGeometry:
  // lon 0° faces +X, lon 90°E faces -Z.
  return new THREE.Vector3(
    radius * Math.cos(phi) * Math.cos(theta),
    radius * Math.sin(phi),
    -radius * Math.cos(phi) * Math.sin(theta),
  )
}

function insidePolygon(lon, lat, polygon) {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]
    const [xj, yj] = polygon[j]
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function sampleRegion(polygon, step = 1.1, radius = GLOBE_RADIUS + 0.012) {
  const lons = polygon.map(([lon]) => lon)
  const lats = polygon.map(([, lat]) => lat)
  const minLon = Math.min(...lons)
  const maxLon = Math.max(...lons)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const points = []

  for (let lat = minLat; lat <= maxLat; lat += step) {
    for (let lon = minLon; lon <= maxLon; lon += step) {
      if (insidePolygon(lon, lat, polygon)) {
        const p = latLonToVector3(lat + 0.13, lon + 0.13, radius)
        points.push(p.x, p.y, p.z)
      }
    }
  }
  return new Float32Array(points)
}

function buildFallbackLand() {
  let seed = 42
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const positions = []
  for (let i = 0; i < 26000; i += 1) {
    const lon = random() * 360 - 180
    const lat = random() * 130 - 55
    if (CONTINENTS.some((poly) => insidePolygon(lon, lat, poly))) {
      const p = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.008)
      positions.push(p.x, p.y, p.z)
    }
  }
  return new Float32Array(positions)
}

function buildOutlineObject() {
  const vertices = []
  for (let i = 0; i < CHINA_OUTLINE.length - 1; i += 1) {
    const [lon1, lat1] = CHINA_OUTLINE[i]
    const [lon2, lat2] = CHINA_OUTLINE[i + 1]
    for (let s = 0; s < 10; s += 1) {
      const t = s / 10
      const p1 = latLonToVector3(lat1 + (lat2 - lat1) * t, lon1 + (lon2 - lon1) * t, GLOBE_RADIUS + 0.02)
      const t2 = (s + 1) / 10
      const p2 = latLonToVector3(lat1 + (lat2 - lat1) * t2, lon1 + (lon2 - lon1) * t2, GLOBE_RADIUS + 0.02)
      vertices.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  const material = new THREE.LineBasicMaterial({
    color: 0x8ff5df,
    transparent: true,
    opacity: 0.85,
  })
  return new THREE.Line(geometry, material)
}

function createDotTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.4, 'rgba(255,255,255,0.9)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function buildGridObject() {
  const vertices = []
  const radius = GLOBE_RADIUS + 0.004
  for (let lat = -60; lat <= 60; lat += 30) {
    for (let lon = -180; lon < 180; lon += 4) {
      const a = latLonToVector3(lat, lon, radius)
      const b = latLonToVector3(lat, lon + 4, radius)
      vertices.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    for (let lat = -86; lat < 86; lat += 4) {
      const a = latLonToVector3(lat, lon, radius)
      const b = latLonToVector3(lat + 4, lon, radius)
      vertices.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  const material = new THREE.LineBasicMaterial({
    color: 0x2f89b8,
    transparent: true,
    opacity: 0.16,
  })
  return new THREE.LineSegments(geometry, material)
}

function useEarthTextures() {
  const [textures, setTextures] = useState({ map: null, normal: null, clouds: null, loaded: false })

  useEffect(() => {
    let cancelled = false
    const loader = new THREE.TextureLoader()
    const load = (url, srgb = false) =>
      new Promise((resolve) => {
        loader.load(
          url,
          (texture) => {
            if (srgb) texture.colorSpace = THREE.SRGBColorSpace
            texture.anisotropy = 4
            resolve(texture)
          },
          undefined,
          () => resolve(null),
        )
      })

    Promise.all([
      load(assetUrl('/assets/textures/earth_atmos_2048.jpg'), true),
      load(assetUrl('/assets/textures/earth_normal_2048.jpg')),
      load(assetUrl('/assets/textures/earth_clouds_1024.png')),
    ]).then(([map, normal, clouds]) => {
      if (!cancelled) setTextures({ map, normal, clouds, loaded: true })
    })

    return () => {
      cancelled = true
    }
  }, [])

  return textures
}

const CAMERA_TARGETS = {
  world: [0, 0.35, 5.15],
  china: [0, 0.18, 3.35],
  changsha: [0.1, 0.05, 2.35],
}

const faceLongitude = (lon) => -Math.PI / 2 - THREE.MathUtils.degToRad(lon)

const ROTATION_TARGETS = {
  china: [THREE.MathUtils.degToRad(35), faceLongitude(104), 0],
  changsha: [THREE.MathUtils.degToRad(CITY.lat), faceLongitude(CITY.lon), 0],
}

function CameraRig({ phase, controlsRef }) {
  const { camera } = useThree()
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = performance.now()
  }, [phase])

  useFrame((_, delta) => {
    const elapsed = performance.now() - startedAt.current
    const controlling = elapsed < 2800
    if (controlsRef.current) controlsRef.current.enabled = !controlling
    if (!controlling) return

    const target = CAMERA_TARGETS[phase] || CAMERA_TARGETS.world
    camera.position.x = THREE.MathUtils.damp(camera.position.x, target[0], 2.4, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, target[1], 2.4, delta)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, target[2], 2.4, delta)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function Marker({ labelRef }) {
  const markerPos = useMemo(() => latLonToVector3(CITY.lat, CITY.lon, GLOBE_RADIUS + 0.055), [])
  const labelPos = useMemo(() => markerPos.clone().multiplyScalar(1.12), [markerPos])
  const quaternion = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), markerPos.clone().normalize()),
    [markerPos],
  )
  const ringRef = useRef()
  const groupRef = useRef()
  const tmpWorld = useMemo(() => new THREE.Vector3(), [])
  const tmpDir = useMemo(() => new THREE.Vector3(), [])
  const tmpNormal = useMemo(() => new THREE.Vector3(), [])
  const tmpProject = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ camera, clock, size }) => {
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.4) * 0.22
    if (ringRef.current) ringRef.current.scale.setScalar(pulse)

    if (groupRef.current && labelRef?.current) {
      tmpWorld.copy(markerPos).applyMatrix4(groupRef.current.matrixWorld)
      tmpNormal.copy(tmpWorld).normalize()
      tmpDir.copy(camera.position).sub(tmpWorld).normalize()
      const visible = tmpNormal.dot(tmpDir) > 0.08

      tmpProject.copy(labelPos).applyMatrix4(groupRef.current.matrixWorld).project(camera)
      const x = (tmpProject.x * 0.5 + 0.5) * size.width
      const y = (-tmpProject.y * 0.5 + 0.5) * size.height
      const element = labelRef.current
      element.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`
      element.style.opacity = visible && tmpProject.z < 1 ? '1' : '0'
      element.style.pointerEvents = visible ? 'auto' : 'none'
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={markerPos}>
        <sphereGeometry args={[0.032, 20, 20]} />
        <meshBasicMaterial color={0xffe08a} />
      </mesh>
      <mesh position={markerPos}>
        <sphereGeometry args={[0.042, 20, 20]} />
        <meshBasicMaterial color={0xffd166} transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh ref={ringRef} position={markerPos} quaternion={quaternion}>
        <torusGeometry args={[0.075, 0.003, 8, 64]} />
        <meshBasicMaterial color={0xffd166} transparent opacity={0.75} depthWrite={false} />
      </mesh>
    </group>
  )
}

function GlobeModel({ phase, autoRotate, textures, labelRef }) {
  const groupRef = useRef()
  const cloudRef = useRef()
  const controlsRef = useRef()

  const chinaPoints = useMemo(() => sampleRegion(CHINA_OUTLINE, 0.9), [])
  const hunanPoints = useMemo(
    () => sampleRegion([[108.8, 24.6], [114.3, 24.6], [114.3, 30.1], [108.8, 30.1], [108.8, 24.6]], 0.42),
    [],
  )
  const fallbackLand = useMemo(() => buildFallbackLand(), [])
  const dotTexture = useMemo(() => createDotTexture(), [])
  const chinaOutline = useMemo(() => buildOutlineObject(), [])
  const grid = useMemo(() => buildGridObject(), [])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return
    const target = ROTATION_TARGETS[phase]

    if (target) {
      group.rotation.x = THREE.MathUtils.damp(group.rotation.x, target[0], 1.9, delta)
      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, target[1], 1.9, delta)
    } else if (autoRotate) {
      group.rotation.y += delta * 0.045
    }

    if (cloudRef.current) cloudRef.current.rotation.y += delta * 0.012
  })

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 3, 5]} intensity={2.1} />
      <pointLight position={[-4, 1.5, -3]} color="#3fd8ff" intensity={16} distance={12} />

      <group ref={groupRef} rotation={[0.15, faceLongitude(100), 0]}>
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 96, 96]} />
          <meshStandardMaterial
            map={textures.map}
            normalMap={textures.normal}
            normalScale={new THREE.Vector2(0.35, 0.35)}
            color={textures.map ? '#ffffff' : '#0b2b47'}
            roughness={0.92}
            metalness={0.04}
            emissive="#0a2740"
            emissiveIntensity={0.28}
          />
        </mesh>

        {!textures.map && (
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[fallbackLand, 3]} />
            </bufferGeometry>
            <pointsMaterial color="#5fe3c4" map={dotTexture} alphaTest={0.02} size={0.016} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
          </points>
        )}

        <primitive object={grid} />

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[chinaPoints, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#62efcd"
            map={dotTexture}
            alphaTest={0.02}
            size={0.013}
            sizeAttenuation
            transparent
            opacity={0.5}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <primitive object={chinaOutline} />

        {phase !== 'world' && (
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[hunanPoints, 3]} />
            </bufferGeometry>
            <pointsMaterial
              color="#ffd166"
              map={dotTexture}
              alphaTest={0.02}
              size={0.017}
              sizeAttenuation
              transparent
              opacity={0.55}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>
        )}

        {textures.clouds && (
          <mesh ref={cloudRef}>
            <sphereGeometry args={[GLOBE_RADIUS + 0.018, 64, 64]} />
            <meshStandardMaterial
              map={textures.clouds}
              transparent
              opacity={0.2}
              depthWrite={false}
              alphaMap={textures.clouds}
            />
          </mesh>
        )}

        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS + 0.075, 64, 64]} />
          <meshBasicMaterial color="#3fb9ff" transparent opacity={0.055} side={THREE.BackSide} depthWrite={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS + 0.13, 48, 48]} />
          <meshBasicMaterial color="#2b8fd6" transparent opacity={0.035} side={THREE.BackSide} depthWrite={false} />
        </mesh>

        <Marker labelRef={labelRef} />
      </group>

      <CameraRig phase={phase} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minDistance={2.1}
        maxDistance={7}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        target={[0, 0, 0]}
      />
    </>
  )
}

function StaticGlobeFallback() {
  return (
    <div className="globe-static-fallback" role="img" aria-label="Static view of Earth with Changsha marked">
      <div className="globe-static-sphere" />
      <span className="fallback-note">3D UNAVAILABLE · STATIC VIEW</span>
    </div>
  )
}

function webglAvailable() {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

export default function GlobeCanvas({
  phase = 'world',
  autoRotate = true,
  onSelect = () => {},
  compact = false,
  className = '',
}) {
  const textures = useEarthTextures()
  const [supported] = useState(webglAvailable)
  const containerRef = useRef(null)
  const markerLabelRef = useRef(null)

  if (!supported) {
    return (
      <div ref={containerRef} className={`globe-wrap ${className}`.trim()}>
        <StaticGlobeFallback />
      </div>
    )
  }

  return (
    <div ref={containerRef} className={`globe-wrap ${className}`.trim()}>
      <Canvas
        camera={{ position: [0, 0.35, 5.15], fov: 42, near: 0.1, far: 100 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <GlobeModel phase={phase} autoRotate={autoRotate} textures={textures} labelRef={markerLabelRef} />
      </Canvas>
      <button
        type="button"
        ref={markerLabelRef}
        className={`globe-marker-dom ${compact ? 'is-compact' : ''}`}
        onClick={onSelect}
        title="Explore Changsha landmarks"
        style={{ opacity: 0 }}
      >
        <span className="marker-pulse" />
        CHANGSHA <span className="marker-zh">长沙</span>
      </button>
      {!textures.loaded && <div className="globe-loading"><span className="loading-ring" /> Loading Earth textures…</div>}
    </div>
  )
}
