// Generates the two GLB architectural assets used by the city world.
// Run with: node scripts/generate-models.mjs
import { Document, NodeIO } from '@gltf-transform/core'
import * as THREE from 'three'
import fs from 'node:fs'

const OUT = new URL('../public/assets/models/', import.meta.url)
fs.mkdirSync(OUT, { recursive: true })

function createBuilder() {
  const doc = new Document()
  const buffer = doc.createBuffer()
  const scene = doc.createScene()
  const materials = new Map()

  const material = (name, color, metallic, roughness, emissive = [0, 0, 0], doubleSided = false) => {
    if (materials.has(name)) return materials.get(name)
    const mat = doc.createMaterial(name)
      .setBaseColorFactor([...color, 1])
      .setMetallicFactor(metallic)
      .setRoughnessFactor(roughness)
      .setEmissiveFactor(emissive)
      .setDoubleSided(doubleSided)
    materials.set(name, mat)
    return mat
  }

  const add = (geometry, mat, { position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] } = {}) => {
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(...position),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
      new THREE.Vector3(...scale),
    )
    const geo = geometry.clone().applyMatrix4(matrix)
    if (!geo.getAttribute('normal')) geo.computeVertexNormals()
    const positionAttr = geo.getAttribute('position')
    const arrays = {
      position: new Float32Array(positionAttr.array),
      normal: new Float32Array(geo.getAttribute('normal').array),
      indices: geo.index
        ? new Uint32Array(geo.index.array)
        : Uint32Array.from({ length: positionAttr.count }, (_, i) => i),
    }
    const primitive = doc.createPrimitive()
      .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(arrays.position).setBuffer(buffer))
      .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(arrays.normal).setBuffer(buffer))
      .setIndices(doc.createAccessor().setType('SCALAR').setArray(arrays.indices).setBuffer(buffer))
      .setMaterial(mat)
    const mesh = doc.createMesh().addPrimitive(primitive)
    scene.addChild(doc.createNode().setMesh(mesh))
  }

  return { doc, scene, material, add }
}

function curvedRoof(width, depth, rise, segments = 14) {
  const positions = []
  const indices = []
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments
    const x = -width / 2 + width * t
    const arch = rise * (1 - Math.pow((x - 0) / (width / 2), 2))
    positions.push(x, arch, -depth / 2, x, arch, depth / 2)
  }
  for (let i = 0; i < segments; i += 1) {
    const a = i * 2
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

async function buildTraditionalShop() {
  const { doc, scene, material, add } = createBuilder()
  const wood = material('dark_wood', [0.30, 0.17, 0.11], 0.05, 0.78)
  const woodLight = material('vermilion_wood', [0.48, 0.16, 0.12], 0.04, 0.7)
  const tile = material('charcoal_tiles', [0.11, 0.15, 0.18], 0.1, 0.72, [0, 0, 0], true)
  const stone = material('stone_base', [0.38, 0.39, 0.38], 0.02, 0.9)
  const paper = material('rice_paper', [0.82, 0.72, 0.52], 0, 0.85, [0.12, 0.07, 0.02])
  const lantern = material('red_lantern', [0.72, 0.08, 0.06], 0, 0.45, [0.45, 0.03, 0.02])
  const gold = material('brass_trim', [0.72, 0.52, 0.2], 0.65, 0.3)

  const box = new THREE.BoxGeometry(1, 1, 1)
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 12)
  const sphere = new THREE.SphereGeometry(1, 14, 10)

  add(box, stone, { position: [0, 0.16, 0], scale: [4.4, 0.32, 3.6] })
  add(box, stone, { position: [0, 0.42, 1.95], scale: [4.4, 0.2, 0.5] })
  ;[-1.85, 1.85].forEach((x) => {
    ;[-1.45, 1.45].forEach((z) => {
      add(cylinder, wood, { position: [x, 1.72, z], scale: [0.13, 2.6, 0.13] })
    })
  })
  add(box, wood, { position: [0, 1.75, -1.5], scale: [3.9, 2.7, 0.16] })
  add(box, paper, { position: [-1.05, 1.62, -1.39], scale: [1.2, 1.5, 0.06] })
  add(box, paper, { position: [1.05, 1.62, -1.39], scale: [1.2, 1.5, 0.06] })
  for (let i = -3; i <= 3; i += 1) {
    add(box, woodLight, { position: [i * 0.3, 1.62, -1.34], scale: [0.045, 1.5, 0.06] })
    add(box, woodLight, { position: [0, 1.62 + i * 0.2, -1.33], scale: [2.1, 0.035, 0.06] })
  }
  add(box, wood, { position: [0, 1.1, 1.48], scale: [2.3, 1.55, 0.12] })
  add(box, gold, { position: [0, 2.55, 1.52], scale: [2.5, 0.34, 0.1] })
  add(box, wood, { position: [0, 2.98, 1.55], scale: [4.5, 0.16, 0.45] })

  add(curvedRoof(5.0, 4.1, 0.72), tile, { position: [0, 3.08, 0] })
  add(curvedRoof(5.0, 4.1, 0.72), tile, { position: [0, 3.08, 0], rotation: [Math.PI, 0, 0] })
  add(cylinder, gold, { position: [0, 3.78, 0], rotation: [0, 0, Math.PI / 2], scale: [0.09, 4.2, 0.09] })

  ;[-1.6, 1.6].forEach((x) => {
    add(cylinder, gold, { position: [x, 2.72, 1.85], scale: [0.02, 0.38, 0.02] })
    add(sphere, lantern, { position: [x, 2.38, 1.85], scale: [0.24, 0.3, 0.24] })
    add(cylinder, gold, { position: [x, 2.06, 1.85], scale: [0.07, 0.05, 0.07] })
  })

  await new NodeIO().write(new URL('traditional-shop.glb', OUT).pathname, doc)
}

async function buildModernTower() {
  const { doc, scene, material, add } = createBuilder()
  const glass = material('blue_glass', [0.10, 0.28, 0.38], 0.75, 0.12)
  const glassDark = material('dark_glass', [0.06, 0.15, 0.24], 0.7, 0.18)
  const concrete = material('light_concrete', [0.45, 0.51, 0.56], 0.1, 0.65)
  const steel = material('steel', [0.24, 0.31, 0.37], 0.82, 0.28)
  const led = material('cyan_led', [0.15, 0.8, 0.78], 0.1, 0.3, [0.18, 0.85, 0.8])
  const warm = material('warm_led', [0.9, 0.68, 0.3], 0.1, 0.35, [0.65, 0.42, 0.12])

  const box = new THREE.BoxGeometry(1, 1, 1)
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 16)

  add(box, concrete, { position: [0, 1.5, 0], scale: [7.5, 3, 7.5] })
  add(box, glassDark, { position: [0, 3.1, 0], scale: [7.2, 0.25, 7.2] })
  add(box, glass, { position: [0, 14, 0], scale: [4.6, 22, 4.6] })
  for (let i = 0; i < 16; i += 1) {
    const y = 3.6 + i * 1.32
    add(box, steel, { position: [0, y, 0], scale: [4.75, 0.09, 4.75] })
  }
  add(box, glassDark, { position: [0, 26.5, 0], scale: [3.5, 5, 3.5] })
  add(box, steel, { position: [0, 29.2, 0], scale: [3.8, 0.35, 3.8] })
  add(cylinder, steel, { position: [0, 32, 0], scale: [0.55, 5.2, 0.55] })
  add(cylinder, led, { position: [0, 34.9, 0], scale: [0.1, 0.8, 0.1] })

  ;[-2.32, 2.32].forEach((x) => {
    ;[-2.32, 2.32].forEach((z) => {
      add(box, led, { position: [x, 15, z], scale: [0.06, 20, 0.06] })
    })
  })
  for (let i = 0; i < 4; i += 1) {
    add(box, warm, { position: [0, 5 + i * 5.6, 2.36], scale: [3.4, 0.07, 0.05] })
  }
  add(box, led, { position: [0, 3.25, 3.78], scale: [5.4, 0.06, 0.05] })

  await new NodeIO().write(new URL('modern-tower.glb', OUT).pathname, doc)
}

await buildTraditionalShop()
await buildModernTower()
console.log('Generated public/assets/models/traditional-shop.glb and modern-tower.glb')
