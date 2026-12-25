// Post-build verification for the GitHub Pages bundle.
//
// Checks the things that actually break a subpath deployment:
//   1. dist/ exists and index.html references the configured base path
//   2. every Cesium runtime folder is present and non-empty
//   3. every file referenced from src/ via assetUrl() exists in dist/
//   4. every URL in index.html and the built CSS resolves inside dist/
//   5. no credential files, source maps, reports or screenshots leak into dist/
//
// Exit code 1 on any failure so CI stops before deploying a broken site.
//
//   npm run verify:dist
import fs from 'node:fs'
import path from 'node:path'

const DIST = path.resolve('dist')
const SRC = path.resolve('src')
const DEFAULT_REPO_PATH = '/changsha-3d-experience/'

function normalizeBase(value) {
  if (!value) return DEFAULT_REPO_PATH
  if (value === '/') return '/'
  const withLead = value.startsWith('/') ? value : `/${value}`
  return withLead.endsWith('/') ? withLead : `${withLead}/`
}

const base = normalizeBase(process.env.VITE_BASE_PATH)
const failures = []
const notes = []

const fail = (msg) => failures.push(msg)
const ok = (msg) => notes.push(msg)

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else acc.push(full)
  }
  return acc
}

// --- 1. dist exists -------------------------------------------------------
if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.')
  process.exit(1)
}

const distFiles = walk(DIST)
const distRel = new Set(distFiles.map((f) => `/${path.relative(DIST, f).split(path.sep).join('/')}`))
const totalBytes = distFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0)
ok(`${distFiles.length} files, ${(totalBytes / 1024 / 1024).toFixed(1)} MB in dist/`)

// --- 2. index.html base path ---------------------------------------------
const indexPath = path.join(DIST, 'index.html')
if (!fs.existsSync(indexPath)) fail('dist/index.html is missing')
const indexHtml = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, 'utf8') : ''

if (base !== '/' && !indexHtml.includes(`${base}assets/`)) {
  fail(`dist/index.html does not reference ${base}assets/ — the build was not made with base=${base}`)
} else {
  ok(`index.html references base ${base}`)
}

if (/src="\/assets\//.test(indexHtml)) fail('index.html still contains a root-absolute /assets/ script URL')

// --- 3. Cesium runtime folders -------------------------------------------
const cesiumDirs = ['Assets', 'ThirdParty', 'Widgets', 'Workers']
for (const dir of cesiumDirs) {
  const full = path.join(DIST, 'cesium', dir)
  if (!fs.existsSync(full)) {
    fail(`dist/cesium/${dir} is missing — Cesium will fail to load`)
    continue
  }
  const count = walk(full).length
  if (count === 0) fail(`dist/cesium/${dir} is empty`)
  else ok(`dist/cesium/${dir}: ${count} files`)
}

const workerFile = path.join(DIST, 'cesium', 'Workers', 'createGeometry.js')
if (!fs.existsSync(workerFile)) fail('dist/cesium/Workers/createGeometry.js is missing')

const builtJs = distFiles.filter((f) => f.endsWith('.js'))
const cesiumBaseInBundle = builtJs.some((f) =>
  fs.readFileSync(f, 'utf8').includes(`${base}cesium/`),
)
if (!cesiumBaseInBundle) {
  fail(`no built chunk contains CESIUM_BASE_URL ${base}cesium/ — Cesium assets would 404`)
} else {
  ok(`CESIUM_BASE_URL compiled as ${base}cesium/`)
}

// --- 4. assetUrl() references from src/ ----------------------------------
const srcFiles = walk(SRC).filter((f) => /\.(jsx?|mjs)$/.test(f))
const assetRefs = new Map()
for (const file of srcFiles) {
  const text = fs.readFileSync(file, 'utf8')
  for (const match of text.matchAll(/assetUrl\(\s*['"`]([^'"`$]+)['"`]\s*\)/g)) {
    const ref = match[1]
    if (!assetRefs.has(ref)) assetRefs.set(ref, path.relative(process.cwd(), file))
  }
}

let missingAssets = 0
for (const [ref, origin] of assetRefs) {
  const rel = `/${ref.replace(/^\/+/, '')}`
  if (!distRel.has(rel)) {
    missingAssets += 1
    fail(`assetUrl('${ref}') from ${origin} does not exist in dist${rel}`)
  }
}
if (assetRefs.size && !missingAssets) ok(`all ${assetRefs.size} assetUrl() references resolve in dist/`)

// Template-literal image families (e.g. /assets/atlas/${file}.jpg) are checked
// against the public folder mirror instead.
const atlasDir = path.join(DIST, 'assets', 'atlas')
if (fs.existsSync(atlasDir)) {
  const empty = walk(atlasDir).filter((f) => fs.statSync(f).size === 0)
  if (empty.length) fail(`${empty.length} zero-byte files in dist/assets/atlas`)
  else ok(`dist/assets/atlas: ${walk(atlasDir).length} images`)
}

// --- 5. URL resolution in index.html and CSS ------------------------------
function checkUrl(url, origin) {
  if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:)/i.test(url)) return
  let rel = url.split('?')[0].split('#')[0]
  if (!rel) return
  if (rel.startsWith(base)) rel = rel.slice(base.length - 1)
  else if (!rel.startsWith('/')) {
    // relative to the file that contains it
    rel = `/${path.posix.normalize(path.posix.join(path.posix.dirname(origin), rel)).replace(/^\/+/, '')}`
  }
  if (!distRel.has(rel)) fail(`${origin} references missing file ${rel}`)
}

for (const match of indexHtml.matchAll(/(?:href|src)="([^"]+)"/g)) {
  checkUrl(match[1], '/index.html')
}

for (const file of distFiles.filter((f) => f.endsWith('.css'))) {
  const css = fs.readFileSync(file, 'utf8')
  const origin = `/${path.relative(DIST, file).split(path.sep).join('/')}`
  for (const match of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    checkUrl(match[1], origin)
  }
  if (/url\(\s*['"]?\/assets\//.test(css)) {
    fail(`${origin} still contains a root-absolute url(/assets/...) that will 404 on GitHub Pages`)
  }
}
ok('CSS url() references checked')

// --- 6. no secrets or dev artefacts --------------------------------------
const forbidden = [
  [/(^|\/)\.env(\.|$)/, '.env file'],
  [/(^|\/)\.git\//, '.git directory'],
  [/\.map$/, 'source map'],
  [/(^|\/)reports\//, 'reports directory'],
  [/(^|\/)[a-z-]*-screenshots\//, 'screenshot directory'],
  [/(^|\/)node_modules\//, 'node_modules'],
  [/(^|\/)scripts\//, 'build scripts'],
]
for (const rel of distRel) {
  for (const [pattern, label] of forbidden) {
    if (pattern.test(rel)) fail(`dist contains ${label}: ${rel}`)
  }
}

// Scan built text output for anything that looks like a live API key.
// Cesium ships its own public default ion token inside the library, so any
// token that also exists in node_modules/cesium is library code, not a secret.
const keyPattern = /AIza[0-9A-Za-z_-]{30,}/
const tokenPattern = /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]{20,}/g

const libraryTokens = new Set()
for (const libFile of [
  'node_modules/cesium/Build/Cesium/index.js',
  'node_modules/cesium/Build/Cesium/Cesium.js',
]) {
  if (!fs.existsSync(libFile)) continue
  for (const m of fs.readFileSync(libFile, 'utf8').matchAll(tokenPattern)) libraryTokens.add(m[0])
}

let libraryTokenHits = 0
for (const file of distFiles.filter((f) => /\.(js|css|html|json)$/.test(f))) {
  const text = fs.readFileSync(file, 'utf8')
  const rel = `/${path.relative(DIST, file).split(path.sep).join('/')}`
  if (keyPattern.test(text)) fail(`${rel} contains what looks like a Google API key (AIza...)`)
  for (const m of text.matchAll(tokenPattern)) {
    if (libraryTokens.has(m[0])) {
      libraryTokenHits += 1
      continue
    }
    fail(`${rel} contains a JWT that is not part of the Cesium library (possible ion token)`)
  }
}
ok(
  libraryTokenHits
    ? `no project credentials in built output (${libraryTokenHits} Cesium default token occurrence(s) ignored)`
    : 'no credential-shaped strings in built output',
)

// --- report ---------------------------------------------------------------
for (const note of notes) console.log(`  ok   ${note}`)
if (failures.length) {
  console.error('')
  for (const f of failures) console.error(`  FAIL ${f}`)
  console.error(`\n${failures.length} deployment check(s) failed.`)
  process.exit(1)
}
console.log(`\nAll deployment checks passed for base ${base}.`)
