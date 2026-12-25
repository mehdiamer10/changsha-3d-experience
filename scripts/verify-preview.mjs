// Runtime deployment verification against a served production build.
//
// Point it at the base path that GitHub Pages will use:
//   npm run preview                                  (terminal 1)
//   npm run verify:deploy                            (terminal 2)
//
// It drives a Chrome instance with remote debugging (default port 9224) and
// records real network responses, console errors and screenshots. A 200
// response that returns HTML for an image request counts as a failure, because
// Vite's preview server rewrites unknown paths to index.html while GitHub Pages
// would return a real 404.
//
//   APP_URL=http://localhost:4173/changsha-3d-experience CDP_PORT=9224 node scripts/verify-preview.mjs
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'

const PORT = process.env.CDP_PORT || '9224'
const APP_URL = (process.env.APP_URL || 'http://localhost:4173/changsha-3d-experience').replace(/\/$/, '')
const SHOTS = path.resolve('deployment-screenshots')
const REPORT = path.resolve('reports/deployment-verification.json')

await fs.mkdir(SHOTS, { recursive: true })
await fs.mkdir(path.dirname(REPORT), { recursive: true })

// --- Chrome -----------------------------------------------------------------
// Reuse a Chrome that is already listening on the debug port, otherwise launch
// one as a child process so the whole check stays self-contained (CI friendly).
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

async function probe() {
  try {
    const res = await fetch(`http://127.0.0.1:${PORT}/json/version`, { signal: AbortSignal.timeout(1500) })
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

let chromeChild = null
let version = await probe()
if (!version) {
  const binary = CHROME_CANDIDATES.find((p) => existsSync(p))
  if (!binary) throw new Error('No Chrome binary found. Set CHROME_PATH.')
  chromeChild = spawn(binary, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--remote-allow-origins=*',
    // Required in restricted/CI-like environments where the renderer sandbox
    // cannot start: without it the page target crashes immediately.
    '--no-sandbox',
    // Software WebGL (SwiftShader) so Cesium can actually initialise in a
    // headless, GPU-less environment. Without this the viewer stops at its
    // honest "imagery only" fallback and never requests its Workers.
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    `--user-data-dir=${path.join(process.env.TMPDIR || '/tmp', `changsha-verify-${Date.now()}`)}`,
    '--no-first-run',
    '--no-default-browser-check',
    // Bypass any system proxy: a local preview server must be reached directly.
    '--no-proxy-server',
    '--disable-dev-shm-usage',
    '--disable-crash-reporter',
    '--disable-breakpad',
    '--hide-scrollbars',
    '--window-size=1920,1080',
    'about:blank',
  ], { stdio: 'ignore' })

  for (let i = 0; i < 40; i += 1) {
    await new Promise((r) => setTimeout(r, 500))
    version = await probe()
    if (version) break
  }
  if (!version) throw new Error(`Chrome did not open the debug port ${PORT}`)
}

const cleanup = () => {
  if (chromeChild && !chromeChild.killed) chromeChild.kill('SIGKILL')
}
process.on('exit', cleanup)

const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
const page = targets.find((t) => t.type === 'page')
if (!page) throw new Error(`No Chrome page target on port ${PORT}.`)

const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((resolve, reject) => {
  ws.onopen = resolve
  ws.onerror = () => reject(new Error('CDP WebSocket failed to open'))
})

let seq = 1
const pending = new Map()
const exceptions = []
const consoleErrors = []
const failedRequests = []
const htmlForAsset = []
const requests = new Map()

ws.onclose = () => {
  for (const { reject } of pending.values()) reject(new Error('CDP connection closed'))
  pending.clear()
}

ws.onmessage = (event) => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(msg.error) : resolve(msg.result)
    return
  }
  const { method, params } = msg
  if (method === 'Runtime.exceptionThrown') {
    exceptions.push(params.exceptionDetails?.exception?.description || params.exceptionDetails?.text || 'unknown exception')
  }
  if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
    consoleErrors.push(params.args.map((a) => a.value ?? a.description ?? a.type).join(' '))
  }
  if (method === 'Log.entryAdded' && params.entry.level === 'error') {
    consoleErrors.push(`${params.entry.source}: ${params.entry.text} ${params.entry.url || ''}`.trim())
  }
  if (method === 'Network.requestWillBeSent') {
    requests.set(params.requestId, { url: params.request.url, type: params.type })
  }
  if (method === 'Network.responseReceived') {
    const { response, requestId, type } = params
    const req = requests.get(requestId)
    if (response.status >= 400) {
      failedRequests.push({ url: response.url, status: response.status, type })
    } else if (req && ['Image', 'Font', 'Script', 'Stylesheet', 'Fetch', 'XHR', 'Other'].includes(type)) {
      const ct = (response.headers['content-type'] || response.mimeType || '').toLowerCase()
      if (ct.includes('text/html') && !/\.(html?|json)(\?|$)/.test(req.url)) {
        htmlForAsset.push({ url: response.url, type, status: response.status })
      }
    }
  }
  if (method === 'Network.loadingFailed') {
    const req = requests.get(params.requestId)
    if (req && params.errorText !== 'net::ERR_ABORTED') {
      failedRequests.push({ url: req.url, status: 0, type: req.type, error: params.errorText })
    }
  }
}

const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = seq++
  const timer = setTimeout(() => {
    pending.delete(id)
    reject(new Error(`CDP timeout: ${method}`))
  }, 30000)
  pending.set(id, {
    resolve: (value) => { clearTimeout(timer); resolve(value) },
    reject: (error) => { clearTimeout(timer); reject(error) },
  })
  ws.send(JSON.stringify({ id, method, params }))
})
const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
  return result.result?.value
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const shot = async (name) => {
  const { data } = await send('Page.captureScreenshot', { format: 'png' })
  await fs.writeFile(path.join(SHOTS, `${name}.png`), Buffer.from(data, 'base64'))
}

await send('Page.enable')
await send('Runtime.enable')
await send('Log.enable')
await send('Network.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false })

const results = {}
const failures = []

const check = (name, passed, detail) => {
  results[name] = { passed, detail }
  if (!passed) failures.push(`${name}: ${detail}`)
}

// --- 1. load the deployed base path --------------------------------------
await send('Page.navigate', { url: `${APP_URL}/` })
await wait(4500)

const mounted = await evaluate("document.querySelector('#root')?.children.length > 0")
check('app mounts at deployed base path', Boolean(mounted), APP_URL)
// A previous run may have left the page scrolled; Chrome restores that on reload.
await evaluate('window.scrollTo(0, 0)')
await wait(700)
await shot('01-home')

// --- 2. image audit (lazy images need scrolling) -------------------------
const height = await evaluate('document.body.scrollHeight')
for (let y = 0; y < height; y += 900) {
  await evaluate(`window.scrollTo(0, ${y})`)
  await wait(220)
}
await wait(1200)

const imageAudit = await evaluate(`(() => {
  const imgs = [...document.querySelectorAll('img')]
  const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src)
  return { total: imgs.length, broken, loaded: imgs.length - broken.length }
})()`)
check('all <img> elements decoded', imageAudit.broken.length === 0, `${imageAudit.loaded}/${imageAudit.total} loaded; broken: ${imageAudit.broken.slice(0, 8).join(', ')}`)

// --- 3. destination pages + hash routing ---------------------------------
await evaluate("document.getElementById('atlas')?.scrollIntoView({block:'start'})")
await wait(700)
const atlasCount = await evaluate("document.querySelectorAll('.atlas-card-button').length")
const atlasLabel = await evaluate("document.querySelector('.atlas-count')?.textContent?.replace(/\\s+/g, ' ').trim() || ''")

// Open every destination card in the atlas and record what rendered.
const destinations = []
for (let i = 0; i < atlasCount; i += 1) {
  await evaluate(`document.querySelectorAll('.atlas-card-button')[${i}]?.click()`)
  await wait(420)
  const info = await evaluate(`(() => {
    const dialog = document.querySelector('.destination-page[role="dialog"]')
    const img = dialog?.querySelector('img')
    return {
      open: !!dialog,
      name: dialog?.querySelector('h1, h2')?.textContent?.trim() || '',
      hash: location.hash,
      imageOk: img ? img.complete && img.naturalWidth > 0 : null,
      textLength: dialog ? dialog.textContent.trim().length : 0,
    }
  })()`)
  destinations.push(info)
  await evaluate("document.querySelector('.destination-close')?.click()")
  await wait(320)
}

const badDestinations = destinations.filter((d) => !d.open || d.textLength < 200 || d.imageOk === false || !d.hash.startsWith('#place/'))
check(
  'every atlas destination page opens',
  atlasCount > 0 && badDestinations.length === 0,
  `${atlasCount} cards (${atlasLabel}); failures: ${JSON.stringify(badDestinations.slice(0, 3))}`,
)
check(
  'atlas exposes 21 destinations',
  atlasCount === 21,
  `found ${atlasCount} destination cards`,
)

await evaluate("document.querySelector('.atlas-card-button')?.click()")
await wait(600)
await shot('02-destination-page')
await evaluate("document.querySelector('.destination-close')?.click()")
await wait(500)
const hashCleared = await evaluate("location.hash === ''")
check('closing a destination clears the hash', Boolean(hashCleared), await evaluate('location.hash'))

// reload a deep link: this is what a shared #place/... URL does on Pages
await send('Page.navigate', { url: `${APP_URL}/#place/hunan-museum` })
await wait(3800)
const deepLink = await evaluate("({ hash: location.hash, open: !!document.querySelector('.destination-page[role=\"dialog\"]'), title: document.querySelector('.destination-topbar-title')?.textContent?.trim() || '' })")
check('deep link #place/hunan-museum works on refresh', Boolean(deepLink.open), JSON.stringify(deepLink))
await shot('03-deeplink-reload')

await evaluate("document.querySelector('.destination-close')?.click()")
await wait(600)

// --- 4. Experience Lab tabs ----------------------------------------------
await evaluate("document.getElementById('experience-lab')?.scrollIntoView({block:'start'})")
await wait(700)
const tabLabels = await evaluate("[...document.querySelectorAll('.exp-tabs [role=\"tab\"]')].map((b) => b.textContent.trim())")
const tabResults = []
for (let i = 0; i < tabLabels.length; i += 1) {
  await evaluate(`document.querySelectorAll('.exp-tabs [role="tab"]')[${i}]?.click()`)
  await wait(900)
  const state = await evaluate(`(() => {
    const panel = document.querySelector('.exp-panel, .experience-panel, .exp-stage') || document.querySelector('[role="tabpanel"]')
    const active = document.querySelector('.exp-tabs [role="tab"][aria-selected="true"]')
    return {
      active: active?.textContent?.trim() || null,
      hasContent: !!panel && panel.textContent.trim().length > 40,
      height: panel ? Math.round(panel.getBoundingClientRect().height) : 0,
    }
  })()`)
  tabResults.push({ tab: tabLabels[i], ...state })
}
const emptyTabs = tabResults.filter((t) => !t.hasContent || t.height < 40)
check('all Experience Lab tabs render content', emptyTabs.length === 0, `${tabResults.length} tabs; empty: ${emptyTabs.map((t) => t.tab).join(', ') || 'none'}`)
await shot('04-experience-lab')

// --- 5. presentation mode ------------------------------------------------
await evaluate("document.querySelector('.present-button')?.click()")
await wait(2200)
const presentation = await evaluate(`(() => {
  const root = document.querySelector('.presentation-mode')
  return {
    open: !!root,
    width: root ? Math.round(root.getBoundingClientRect().width) : 0,
    height: root ? Math.round(root.getBoundingClientRect().height) : 0,
    zIndex: root ? getComputedStyle(root).zIndex : null,
    progress: document.querySelector('.presentation-progress')?.textContent?.replace(/\\s+/g, ' ').trim() || '',
  }
})()`)
check('presentation mode opens full viewport', presentation.open && presentation.width >= 1200 && presentation.height >= 700, JSON.stringify(presentation))
await shot('05-presentation')

// advance three scenes with the keyboard
for (let i = 0; i < 3; i += 1) {
  await evaluate("document.querySelector('.presentation-mode')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))")
  await wait(900)
}
const advanced = await evaluate("document.querySelector('.presentation-progress')?.textContent?.replace(/\\s+/g, ' ').trim() || ''")
check('keyboard advances presentation scenes', advanced !== presentation.progress, `${presentation.progress} -> ${advanced}`)
await shot('06-presentation-scene-4')

await evaluate("document.querySelector('.presentation-mode')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))")
await wait(1200)
const presentationClosed = await evaluate("!document.querySelector('.presentation-mode')")
check('Escape closes presentation mode', Boolean(presentationClosed), '')

// --- 6. Cesium viewer under the subpath ----------------------------------
await evaluate("document.querySelector('.showcase-button')?.click()")
await wait(2500)
let cesiumReady = false
for (let i = 0; i < 40; i += 1) {
  cesiumReady = await evaluate("!!document.querySelector('.geo-showcase canvas')")
  if (cesiumReady) break
  await wait(1000)
}
await wait(6000)
const cesium = await evaluate(`(() => {
  const canvas = document.querySelector('.geo-showcase canvas')
  const badge = document.querySelector('.geo-showcase-viewer .geo-provider-badge')
  return {
    canvas: !!canvas,
    canvasSize: canvas ? [canvas.width, canvas.height] : null,
    provider: badge?.textContent?.replace(/\\s+/g, ' ').trim() || null,
    status: document.querySelector('.geo-showcase-footer')?.textContent?.replace(/\\s+/g, ' ').trim().slice(0, 160) || null,
  }
})()`)
check('Cesium viewer boots with deployed assets', cesium.canvas && cesium.canvasSize?.[0] > 0, JSON.stringify(cesium))
await shot('07-cesium-viewer')

// Worker requests are the canary for a wrong CESIUM_BASE_URL.
const workerRequests = [...requests.values()].filter((r) => /\/cesium\//.test(r.url))
check('Cesium static assets requested from the subpath', workerRequests.length > 0, `${workerRequests.length} requests under /cesium/`)

// --- 7. network health ---------------------------------------------------
const badRequests = failedRequests.filter((r) => !/favicon\.ico$/.test(r.url))
check('no HTTP errors', badRequests.length === 0, JSON.stringify(badRequests.slice(0, 10)))
check('no HTML served in place of an asset', htmlForAsset.length === 0, JSON.stringify(htmlForAsset.slice(0, 10)))
check('no uncaught exceptions', exceptions.length === 0, exceptions.slice(0, 5).join(' | '))
check('no console errors', consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' | '))

const report = {
  generatedAt: new Date().toISOString(),
  appUrl: APP_URL,
  viewport: '1920x1080',
  results,
  images: imageAudit,
  destinations,
  experienceTabs: tabResults,
  presentation,
  cesium,
  cesiumRequests: workerRequests.length,
  failedRequests: badRequests,
  htmlForAsset,
  exceptions,
  consoleErrors,
  passed: failures.length === 0,
}

await fs.writeFile(REPORT, `${JSON.stringify(report, null, 2)}\n`)

for (const [name, value] of Object.entries(results)) {
  console.log(`  ${value.passed ? 'ok  ' : 'FAIL'} ${name}${value.passed ? '' : ` — ${value.detail}`}`)
}
console.log(`\nReport: ${path.relative(process.cwd(), REPORT)}`)
console.log(`Screenshots: ${path.relative(process.cwd(), SHOTS)}/`)

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log('\nAll runtime deployment checks passed.')
ws.close()
