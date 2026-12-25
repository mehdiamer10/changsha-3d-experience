import fs from 'node:fs'
import path from 'node:path'

const source = path.resolve('node_modules/cesium/Build/Cesium')
const target = path.resolve('public/cesium')

if (!fs.existsSync(source)) {
  console.error('Cesium build assets not found. Run npm install first.')
  process.exit(1)
}

fs.mkdirSync(target, { recursive: true })
for (const entry of ['Assets', 'ThirdParty', 'Workers', 'Widgets']) {
  const from = path.join(source, entry)
  const to = path.join(target, entry)
  fs.cpSync(from, to, { recursive: true, force: true })
}
console.log('Cesium assets copied to public/cesium')
