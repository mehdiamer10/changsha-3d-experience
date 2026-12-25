/* eslint-disable react-hooks/immutability -- this component owns camera/player transforms */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CITY_LANDMARKS, getCollisionBoxes, landmarkCameraPose } from './cityData.js'

const EYE_HEIGHT = 1.7
const PLAYER_RADIUS = 0.32

export default function CityControls({
  mode = 'third',
  era = 'modern',
  teleport = null,
  onMove = () => {},
  onNearby = () => {},
  onInteract = () => {},
}) {
  const { camera, gl } = useThree()
  const player = useRef(new THREE.Vector3(5.2, 0, 9.4))
  const yaw = useRef(-0.5)
  const pitch = useRef(-0.28)
  const keys = useRef({})
  const moveTarget = useRef(null)
  const distance = useRef(10)
  const dragging = useRef(false)
  const lastReport = useRef(0)
  const nearbyRef = useRef(null)
  const flight = useRef(null)
  const collisionBoxes = useMemo(() => getCollisionBoxes(era), [era])

  const blocked = (x, z) => collisionBoxes.some((box) => (
    x > box.minX - PLAYER_RADIUS && x < box.maxX + PLAYER_RADIUS &&
    z > box.minZ - PLAYER_RADIUS && z < box.maxZ + PLAYER_RADIUS
  ))

  const step = (dx, dz) => {
    const p = player.current
    if (!blocked(p.x + dx, p.z + dz)) {
      p.x += dx
      p.z += dz
      return
    }
    if (!blocked(p.x + dx, p.z)) p.x += dx
    if (!blocked(p.x, p.z + dz)) p.z += dz
  }

  useEffect(() => {
    const down = (event) => {
      const key = event.key.toLowerCase()
      keys.current[key] = true
      if (['w', 'a', 's', 'd', ' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault()
      }
      if (key === 'e' && nearbyRef.current) onInteract(nearbyRef.current)
    }
    const up = (event) => { keys.current[event.key.toLowerCase()] = false }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [onInteract])

  useEffect(() => {
    const element = gl.domElement
    const pointerDown = () => { dragging.current = true }
    const pointerUp = () => { dragging.current = false }
    const pointerMove = (event) => {
      if (!dragging.current) return
      yaw.current -= event.movementX * 0.0035
      pitch.current = THREE.MathUtils.clamp(pitch.current - event.movementY * 0.003, -1.25, 0.85)
    }
    const wheel = (event) => {
      event.preventDefault()
      distance.current = THREE.MathUtils.clamp(distance.current + event.deltaY * 0.006, 2.2, 18)
    }
    const click = (event) => {
      const rect = element.getBoundingClientRect()
      const pointer = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      )
      const raycaster = new THREE.Raycaster()
      raycaster.setFromCamera(pointer, camera)
      const point = new THREE.Vector3()
      if (raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), point)) {
        moveTarget.current = new THREE.Vector3(point.x, 0, point.z)
      }
    }
    element.addEventListener('pointerdown', pointerDown)
    window.addEventListener('pointerup', pointerUp)
    window.addEventListener('pointermove', pointerMove)
    element.addEventListener('wheel', wheel, { passive: false })
    element.addEventListener('click', click)
    return () => {
      element.removeEventListener('pointerdown', pointerDown)
      window.removeEventListener('pointerup', pointerUp)
      window.removeEventListener('pointermove', pointerMove)
      element.removeEventListener('wheel', wheel)
      element.removeEventListener('click', click)
    }
  }, [camera, gl])

  useEffect(() => {
    if (!teleport) return
    const landmark = CITY_LANDMARKS.find((item) => item.id === teleport.id)
    if (!landmark) return
    const [x, z] = landmark.world
    const pose = landmarkCameraPose(teleport.id)
    player.current.set(x + 0.5, 0, z + 1.4)
    yaw.current = 0
    pitch.current = -0.1
    moveTarget.current = null
    flight.current = {
      t: 0,
      duration: 1.5,
      fromPos: camera.position.clone(),
      toPos: new THREE.Vector3(...pose.position),
      fromTarget: new THREE.Vector3(x, 1, z),
      toTarget: new THREE.Vector3(...pose.target),
    }
  }, [teleport, camera])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    if (flight.current) {
      const flightData = flight.current
      flightData.t += dt
      const t = Math.min(1, flightData.t / flightData.duration)
      const eased = 1 - Math.pow(1 - t, 3)
      camera.position.lerpVectors(flightData.fromPos, flightData.toPos, eased)
      const look = new THREE.Vector3().lerpVectors(flightData.fromTarget, flightData.toTarget, eased)
      camera.lookAt(look)
      if (t >= 1) flight.current = null
      return
    }

    const forward = new THREE.Vector3(-Math.sin(yaw.current), 0, -Math.cos(yaw.current))
    const right = new THREE.Vector3(Math.cos(yaw.current), 0, -Math.sin(yaw.current))
    const k = keys.current
    let dx = 0
    let dz = 0
    const speed = k.shift ? 4.4 : 2.5

    if (k.w || k.arrowup) { dx += forward.x * speed * dt; dz += forward.z * speed * dt }
    if (k.s || k.arrowdown) { dx -= forward.x * speed * dt; dz -= forward.z * speed * dt }
    if (k.d || k.arrowright) { dx += right.x * speed * dt; dz += right.z * speed * dt }
    if (k.a || k.arrowleft) { dx -= right.x * speed * dt; dz -= right.z * speed * dt }

    if ((dx || dz) && moveTarget.current) moveTarget.current = null
    if (!dx && !dz && moveTarget.current) {
      const to = moveTarget.current.clone().sub(player.current)
      to.y = 0
      if (to.length() < 0.16) moveTarget.current = null
      else {
        const move = to.normalize().multiplyScalar(Math.min(speed * dt, to.length()))
        dx = move.x
        dz = move.z
      }
    }
    if (dx || dz) step(dx, dz)

    const p = player.current
    if (mode === 'walk') {
      camera.position.set(p.x, EYE_HEIGHT, p.z)
      camera.rotation.order = 'YXZ'
      camera.rotation.set(pitch.current, yaw.current, 0)
    } else if (mode === 'third') {
      const dist = distance.current
      camera.position.set(
        p.x - forward.x * dist,
        1.5 + dist * 0.42,
        p.z - forward.z * dist,
      )
      camera.lookAt(p.x, 1.05, p.z)
    } else {
      const dist = distance.current
      const cp = Math.cos(pitch.current)
      camera.position.set(
        p.x + Math.sin(yaw.current) * cp * dist,
        1.2 + Math.abs(Math.sin(pitch.current)) * dist + dist * 0.35,
        p.z + Math.cos(yaw.current) * cp * dist,
      )
      camera.lookAt(p.x + forward.x * 1.5, 0.8, p.z + forward.z * 1.5)
    }

    if (performance.now() - lastReport.current > 140) {
      lastReport.current = performance.now()
      onMove({ x: p.x, z: p.z, yaw: yaw.current })

      let nearest = null
      let nearestDistance = 1.9
      CITY_LANDMARKS.forEach((landmark) => {
        const [lx, lz] = landmark.world
        const d = Math.hypot(lx - p.x, lz - p.z)
        if (d < nearestDistance) { nearestDistance = d; nearest = landmark.id }
      })
      if (nearest !== nearbyRef.current) {
        nearbyRef.current = nearest
        onNearby(nearest)
      }
    }
  })

  return null
}
