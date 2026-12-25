// Browser-side coverage capture for the real Changsha viewer.
// Requires a Chrome instance with remote debugging (default port 9224).
// It flies to five real destinations, waits for tiles, captures screenshots
// and records the ACTIVE provider. It never claims Google photorealism when
// no key is configured.
import fs from 'node:fs/promises'
import path from 'node:path'

const PORT = process.env.CDP_PORT || '9224'
const BASE = process.env.APP_URL || 'http://localhost:5173'
const SHOTS = path.resolve('coverage-screenshots')
const OUT = path.resolve('reports/browser-coverage.json')
await fs.mkdir(SHOTS, { recursive: true })
await fs.mkdir(path.dirname(OUT), { recursive: true })

const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
const page = targets.find((t) => t.type === 'page')
if (!page) throw new Error('No Chrome page target found')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => { ws.onopen = r })

let id = 1
const pending = new Map()
const consoleErrors = []
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id)
    pending.delete(m.id)
    m.error ? rej(m.error) : res(m.result)
  }
  if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text)
}
const send = (method, params = {}) => new Promise((res, rej) => {
  const n = id++
  pending.set(n, { res, rej })
  ws.send(JSON.stringify({ id: n, method, params }))
})
const ev = async (x) => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result?.value
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: `${BASE}/?coverage=1` })
await wait(5000)
await ev("document.documentElement.style.scrollBehavior='auto'; document.getElementById('landmarks').scrollIntoView({block:'start'})")
await wait(1200)
await ev("document.querySelector('.landmark-showcase-cta button')?.click()")
await wait(1500)
let debugReady = false
for (let i = 0; i < 30; i += 1) {
  await wait(1000)
  debugReady = await ev("!!document.querySelector('.geo-showcase-viewer .geo-toolbar button[title*=\"debug\"]')")
  if (debugReady) break
}
if (debugReady) {
  await ev("document.querySelector('.geo-showcase-viewer .geo-toolbar button[title*=\"debug\"]')?.click()")
  await wait(12000)
}

const hasGoogleKey = Boolean(process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY)
const captures = [
  { file: 'city-aerial', index: 0, label: 'City aerial / Xiangjiang River' },
  { file: 'orange-isle', index: 1, label: 'Orange Isle' },
  { file: 'yuelu-mountain', index: 2, label: 'Yuelu Mountain' },
  { file: 'downtown', index: 6, label: 'Downtown Changsha / Wuyi Square' },
  { file: 'closeup-buildings', index: 7, label: 'Close-up Changsha IFS buildings' },
]

const results = []
for (const capture of captures) {
  await ev(`document.querySelectorAll('.geo-showcase-list button')[${capture.index}]?.click()`)
  await wait(9500)
  const info = await ev(`({
    place: document.querySelector('.geo-showcase-list button.is-active')?.innerText?.replace(/\\n/g,' | '),
    provider: document.querySelector('.geo-showcase-viewer .geo-provider-badge')?.innerText?.replace(/\\n/g,' | '),
    height: document.querySelector('.geo-debug-panel')?.innerText?.match(/Camera height: ([^\\n]+)/)?.[1] || null,
    tiles: document.querySelector('.geo-debug-panel')?.innerText?.match(/Tiles loaded: (\\d+)/)?.[1] || null,
    failedTiles: document.querySelector('.geo-debug-panel')?.innerText?.match(/Failed tiles: (\\d+)/)?.[1] || null,
    canvas: !!document.querySelector('.geo-showcase-viewer canvas')
  })`)
  const shot = await send('Page.captureScreenshot', { format: 'png' })
  await fs.writeFile(path.join(SHOTS, `${capture.file}.png`), Buffer.from(shot.data, 'base64'))
  results.push({ ...capture, ...info, screenshot: `coverage-screenshots/${capture.file}.png` })
  console.log(`captured ${capture.file}: ${info.provider} at ${info.height}`)
}

const report = {
  generatedAt: new Date().toISOString(),
  activeProvider: results[0]?.provider || null,
  googleKeyConfigured: Boolean(hasGoogleKey),
  googleCoverage: hasGoogleKey
    ? 'SEE reports/google-coverage.json AND VISUALLY CONFIRM EACH SCREENSHOT'
    : 'NOT VERIFIED — NO API KEY CONFIGURED. OSM BUILDINGS ARE NOT PHOTOGRAMMETRIC.',
  screenshotNote: 'Screenshots show the active provider only. They do not establish Google photogrammetric coverage.',
  captures: results,
  consoleErrors: consoleErrors.slice(0, 10),
  consoleErrorCount: consoleErrors.length,
}
await fs.writeFile(OUT, `${JSON.stringify(report, null, 2)}\n`)
console.log(`report written to ${OUT}`)
ws.close()
