import { LANDMARKS } from '../data/changsha.js'

// Local scene units are derived from real coordinates.
// 1 unit is roughly 60 m; east is +X, south is +Z.
export const CITY_ORIGIN = { lat: 28.2282, lon: 112.9388 }
const X_SCALE = 1400 // metres per degree longitude near 28°N / 60
const Z_SCALE = 1850 // metres per degree latitude / 60

export function geoToWorld(lat, lon) {
  return [(lon - CITY_ORIGIN.lon) * X_SCALE, -(lat - CITY_ORIGIN.lat) * Z_SCALE]
}

export const CITY_LANDMARKS = LANDMARKS.map((landmark) => ({
  ...landmark,
  world: geoToWorld(landmark.lat, landmark.lon),
}))

export const RIVER_PATH = [
  [2.6, -9], [2.5, -3], [2.9, 2], [2.8, 6], [2.4, 10], [2.1, 15], [1.5, 22],
]

export const ROADS = [
  { id: 'jiefang', width: 0.95, points: [[3.1, 7.7], [4.4, 6.6], [6.2, 6.1], [8.6, 5.8]] },
  { id: 'huangxing', width: 0.78, points: [[4.8, 1.8], [4.8, 4.8], [4.7, 7.4], [4.6, 9.2]] },
  { id: 'taiping', width: 0.52, historic: true, points: [[3.95, 5.0], [3.9, 6.2], [3.86, 7.6]] },
  { id: 'riverside', width: 0.85, points: [[3.45, -5], [3.5, 1], [3.35, 6], [3.0, 12], [2.7, 17]] },
  { id: 'modern-ave', width: 0.9, points: [[5.6, 1.5], [5.7, 5], [5.9, 8.8]] },
  { id: 'modern-cross', width: 0.8, points: [[4.9, 3.4], [6.8, 3.3], [8.8, 3.2]] },
  { id: 'north-link', width: 0.7, points: [[4.2, -2], [5.4, -1], [6.8, -0.6]] },
]

export const BRIDGES = [
  { id: 'jiefang-bridge', z: 6.4, width: 1.05 },
  { id: 'north-bridge', z: -0.6, width: 0.9 },
]

export const DISTRICTS = {
  historic: { name: 'Historic District', center: [3.85, 6.4], radius: 2.6 },
  modern: { name: 'Modern District', center: [6.4, 4.8], radius: 3.4 },
  riverside: { name: 'Xiang River', center: [2.6, 6], radius: 2 },
}

function seeded(seed) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

const random = seeded(20261205)

export const MODERN_BUILDINGS = (() => {
  const list = []
  const grid = [
    [5.9, 1.0], [6.9, 1.0], [7.9, 1.2], [5.8, 2.3], [7.0, 2.2], [8.1, 2.4],
    [5.7, 4.5], [6.9, 4.7], [8.0, 4.8], [5.6, 7.6], [6.8, 7.8], [7.9, 7.6],
    [6.1, 9.1], [7.3, 9.0], [8.4, 9.0],
  ]
  grid.forEach(([x, z], index) => {
    const h = 5 + random() * 11
    list.push({
      id: `tower-${index}`,
      x: x + (random() - 0.5) * 0.25,
      z: z + (random() - 0.5) * 0.25,
      w: 0.75 + random() * 0.45,
      d: 0.75 + random() * 0.45,
      h,
      tone: index % 3,
    })
  })
  return list
})()

export const HISTORIC_SHOPS = (() => {
  const list = []
  for (let i = 0; i < 9; i += 1) {
    const z = 4.9 + i * 0.38
    list.push({
      id: `shop-${i}`,
      x: i % 2 === 0 ? 3.45 : 4.35,
      z,
      rotation: i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2,
      scale: 0.72 + random() * 0.12,
    })
  }
  return list
})()

export const PARK_TREES = (() => {
  const trees = []
  for (let i = 0; i < 80; i += 1) {
    const onHill = i < 30
    const x = onHill ? -1.2 + (random() - 0.5) * 2.4 : 2.1 - random() * 0.9
    const z = onHill ? 4.5 + random() * 4.5 : -4 + random() * 15
    trees.push({ x, z, scale: 0.7 + random() * 0.7, hill: onHill })
  }
  return trees
})()

export const STREET_LIGHTS = (() => {
  const lights = []
  ROADS.forEach((road) => {
    const [a, b] = [road.points[0], road.points[road.points.length - 1]]
    const count = Math.max(3, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.4))
    for (let i = 0; i <= count; i += 1) {
      const t = i / count
      lights.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  })
  return lights
})()

export function getCollisionBoxes(era = 'modern') {
  const boxes = []
  if (era !== 'historic') {
    MODERN_BUILDINGS.forEach((b) => boxes.push({
      minX: b.x - b.w / 2, maxX: b.x + b.w / 2,
      minZ: b.z - b.d / 2, maxZ: b.z + b.d / 2,
    }))
  }
  if (era !== 'modern') {
    HISTORIC_SHOPS.forEach((s) => {
      const span = 1.6 * s.scale
      boxes.push({
        minX: s.x - span / 2, maxX: s.x + span / 2,
        minZ: s.z - span / 2, maxZ: s.z + span / 2,
      })
    })
  }
  return boxes
}

export const CAMERA_PRESETS = {
  overview: { position: [6.4, 7.4, 12.5], target: [3.8, 0.6, 6] },
  historic: { position: [4.1, 1.75, 9.1], target: [3.9, 1.1, 6.1] },
  modern: { position: [5.5, 2.1, 9.6], target: [5.8, 2.4, 5.2] },
  river: { position: [1.0, 2.2, 9], target: [3.0, 0.6, 5.5] },
}

export function landmarkCameraPose(id) {
  const landmark = CITY_LANDMARKS.find((item) => item.id === id)
  if (!landmark) return CAMERA_PRESETS.overview
  const [x, z] = landmark.world
  return {
    position: [x + 0.9, 1.8, z + 2.2],
    target: [x, 1.0, z],
  }
}
