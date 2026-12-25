// Real coverage probe for Google Photorealistic 3D Tiles.
// Usage: VITE_GOOGLE_MAPS_API_KEY=... node scripts/probe-google-tiles.mjs
// Also accepts GOOGLE_MAPS_API_KEY for CI environments.
//
// The probe checks the root tileset, then a bounded number of child tileset
// manifests and content resources with the same key. It deliberately does NOT
// claim visible building detail: that requires a browser screenshot check.
import fs from 'node:fs/promises'
import path from 'node:path'

const key = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY
const ROOT = 'https://tile.googleapis.com/v1/3dtiles/root.json'
const OUT = path.resolve('reports/google-coverage.json')
const MAX_CHILD_MANIFESTS = 12

const TARGETS = [
  { id: 'city-center', name: 'Changsha city center', lat: 28.2282, lon: 112.9388 },
  { id: 'orange-isle', name: 'Orange Isle', lat: 28.18, lon: 112.96 },
  { id: 'wuyi-square', name: 'Wuyi Square', lat: 28.199937, lon: 112.9717777 },
  { id: 'changsha-ifs', name: 'Changsha IFS', lat: 28.1953571, lon: 112.9735231 },
  { id: 'yuelu-academy', name: 'Yuelu Academy', lat: 28.18388889, lon: 112.93555556 },
  { id: 'yuelu-mountain', name: 'Yuelu Mountain', lat: 28.19472222, lon: 112.94333333 },
  { id: 'hunan-museum', name: 'Hunan Museum', lat: 28.21526, lon: 112.98784 },
  { id: 'taiping-street', name: 'Taiping Street', lat: 28.1970646, lon: 112.9662645 },
  { id: 'tianxin-pavilion', name: 'Tianxin Pavilion', lat: 28.1856, lon: 112.9778 },
  { id: 'fire-god-palace', name: 'Fire God Palace', lat: 28.1944, lon: 112.9708 },
]

const unverifiedTarget = (target) => ({
  ...target,
  rootTilesetAccessible: false,
  rootRegionContainsTarget: null,
  childManifestsChecked: 0,
  childTileFound: false,
  tileContentChecked: false,
  tileContentHttpStatus: null,
  terrainAvailable: 'UNVERIFIED_NO_CREDENTIAL',
  photogrammetricTiles: 'UNVERIFIED_NO_CREDENTIAL',
  detailedBuildingsVisible: 'UNVERIFIED_NO_CREDENTIAL',
  verdict: 'COVERAGE_NOT_VERIFIED',
})

function inRegion(region, lon, lat) {
  if (!Array.isArray(region) || region.length < 4) return false
  const [west, south, east, north] = region
  const radians = Math.abs(west) <= Math.PI * 2 && Math.abs(north) <= Math.PI / 2 + 0.01
  const w = radians ? west : west * Math.PI / 180
  const s = radians ? south : south * Math.PI / 180
  const e = radians ? east : east * Math.PI / 180
  const n = radians ? north : north * Math.PI / 180
  const targetLon = lon * Math.PI / 180
  const targetLat = lat * Math.PI / 180
  const lonOk = w <= e ? targetLon >= w && targetLon <= e : targetLon >= w || targetLon <= e
  return lonOk && targetLat >= s && targetLat <= n
}

function nodeContains(node, lon, lat) {
  const bv = node?.boundingVolume
  if (bv?.region && inRegion(bv.region, lon, lat)) return true
  if (bv?.sphere || bv?.box) return 'NON_REGION_BOUND__MANUAL_CHECK'
  return false
}

async function fetchJson(url, timeoutMs = 20000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      headers: { 'X-Goog-Api-Key': key, Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) return { ok: false, status: response.status, body: (await response.text()).slice(0, 200) }
    return { ok: true, status: response.status, json: await response.json() }
  } finally {
    clearTimeout(timer)
  }
}

if (!key) {
  const report = {
    generatedAt: new Date().toISOString(),
    status: 'NO_CREDENTIAL',
    rootTilesetAccessible: false,
    message: 'No API key supplied. Coverage was NOT verified. Set VITE_GOOGLE_MAPS_API_KEY to run a live probe.',
    targets: TARGETS.map(unverifiedTarget),
  }
  await fs.mkdir(path.dirname(OUT), { recursive: true })
  await fs.writeFile(OUT, `${JSON.stringify(report, null, 2)}\n`)
  console.log(JSON.stringify(report, null, 2))
  process.exit(0)
}

try {
  const rootResult = await fetchJson(`${ROOT}?key=${encodeURIComponent(key)}`)
  if (!rootResult.ok) {
    const report = {
      generatedAt: new Date().toISOString(),
      status: 'REQUEST_FAILED',
      httpStatus: rootResult.status,
      body: rootResult.body,
      message: 'Check that the Map Tiles API is enabled, billing is active and the key is not restricted.',
      targets: TARGETS.map(unverifiedTarget),
    }
    await fs.mkdir(path.dirname(OUT), { recursive: true })
    await fs.writeFile(OUT, `${JSON.stringify(report, null, 2)}\n`)
    console.log(JSON.stringify(report, null, 2))
    process.exit(0)
  }

  const root = rootResult.json
  const rootContains = TARGETS.map((target) => ({
    target,
    result: nodeContains(root.root, target.lon, target.lat),
  }))

  // Collect embedded nodes and a bounded set of external child manifests.
  const nodes = []
  const visit = (node, depth = 0) => {
    if (!node || depth > 4) return
    nodes.push(node)
    if (Array.isArray(node.children)) node.children.forEach((child) => visit(child, depth + 1))
  }
  visit(root.root)

  const manifestUrls = nodes
    .map((node) => node.content?.uri)
    .filter((uri) => typeof uri === 'string' && uri.toLowerCase().endsWith('.json'))
    .slice(0, MAX_CHILD_MANIFESTS)

  const manifests = []
  for (const uri of manifestUrls) {
    const absolute = new URL(uri, ROOT).toString()
    const result = await fetchJson(`${absolute}${absolute.includes('?') ? '&' : '?'}key=${encodeURIComponent(key)}`)
    if (result.ok) manifests.push({ uri: absolute, json: result.json })
  }

  const targets = []
  for (const { target, result } of rootContains) {
    let childTileFound = false
    let contentUrl = null
    const rootRegionContainsTarget = typeof result === 'boolean' ? result : null

    for (const manifest of manifests) {
      const visitChild = (node, depth = 0) => {
        if (depth > 3 || childTileFound) return
        const contains = nodeContains(node, target.lon, target.lat)
        if (contains === true) {
          childTileFound = true
          const uri = node.content?.uri
          if (uri && /\.(glb|b3dm|gltf)$/i.test(uri)) {
            const absolute = new URL(uri, manifest.uri).toString()
            contentUrl = `${absolute}${absolute.includes('?') ? '&' : '?'}key=${encodeURIComponent(key)}`
          }
        }
        if (Array.isArray(node.children)) node.children.forEach((child) => visitChild(child, depth + 1))
      }
      visitChild(manifest.json.root)
    }

    let tileContentHttpStatus = null
    if (contentUrl) {
      try {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 20000)
        const response = await fetch(contentUrl, { headers: { 'X-Goog-Api-Key': key }, signal: controller.signal })
        tileContentHttpStatus = response.status
        await response.body?.cancel()
        clearTimeout(timer)
      } catch {
        tileContentHttpStatus = null
      }
    }

    const photogrammetricTiles = childTileFound
      ? 'CHILD_TILE_FOUND__VISUAL_CHECK_REQUIRED'
      : rootRegionContainsTarget === true
        ? 'ROOT_ONLY__CHILD_TILE_NOT_FOUND_IN_CHECKED_MANIFESTS'
        : 'NOT_FOUND_IN_CHECKED_MANIFESTS'

    targets.push({
      ...target,
      rootTilesetAccessible: true,
      rootRegionContainsTarget,
      childManifestsChecked: manifests.length,
      childTileFound,
      tileContentChecked: Boolean(contentUrl),
      tileContentHttpStatus,
      terrainAvailable: 'INCLUDED_WITH_GOOGLE_3D_TILES',
      photogrammetricTiles,
      detailedBuildingsVisible: 'UNVERIFIED_IN_NODE_PROBE',
      verdict: childTileFound ? 'COVERAGE_LIKELY__CONFIRM_IN_BROWSER' : 'COVERAGE_NOT_CONFIRMED',
    })
  }

  const report = {
    generatedAt: new Date().toISOString(),
    status: 'ROOT_LOADED',
    keyConfigured: true,
    rootBoundingVolume: root.root?.boundingVolume || null,
    childManifestsChecked: manifests.length,
    message: 'Root tileset loaded. Child-tile presence is checked per destination; visible building detail still requires the browser coverage capture.',
    targets,
  }
  await fs.mkdir(path.dirname(OUT), { recursive: true })
  await fs.writeFile(OUT, `${JSON.stringify(report, null, 2)}\n`)
  console.log(JSON.stringify(report, null, 2))
} catch (error) {
  const report = {
    generatedAt: new Date().toISOString(),
    status: 'NETWORK_ERROR',
    message: error.message,
    targets: TARGETS.map(unverifiedTarget),
  }
  await fs.mkdir(path.dirname(OUT), { recursive: true })
  await fs.writeFile(OUT, `${JSON.stringify(report, null, 2)}\n`)
  console.log(JSON.stringify(report, null, 2))
}
