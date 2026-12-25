// Downloads the free-license photography used by the City Atlas.
// Source: Pexels (https://www.pexels.com/license/). Credits are stored in
// src/data/images.js and shown in the UI. Re-run with `npm run images:fetch`.
import fs from 'node:fs/promises'
import path from 'node:path'

const OUT = path.resolve('public/assets/atlas')

const IMAGES = [
  ['xiangjiang-aerial', 35422085],
  ['changsha-sunset', 35422090],
  ['changsha-skyline', 39357344],
  ['changsha-dusk', 35422087],
  ['meixi-lake', 35422091],
  ['orange-isle-statue', 12007421],
  ['orange-isle-monument', 32385687],
  ['aiwan-pavilion', 40700046],
  ['yuelu-hills', 38830544],
  ['yuelu-temple', 22819724],
  ['changsha-heritage', 41032783],
  ['changsha-square', 38758698],
  ['changsha-buildings', 10582763],
  ['changsha-pagoda', 40114752],
  ['food-stinky-tofu', 36010457],
  ['food-crayfish', 39529740],
  ['food-rice-noodles', 31756383],
  ['food-fried-pork', 35627597],
  ['food-steamed-fish', 31029755],
  ['food-tangyou-baba', 36865965],
  ['food-gua-liang-fen', 18802961],
  ['food-zimei-tuanzi', 5949005],
  ['food-red-braised-pork', 34474143],
  ['food-laba-beans', 5780313],
  ['culture-opera', 36545226],
  ['culture-opera-stage', 30639094],
  ['culture-embroidery', 40505915],
  ['culture-embroidery-detail', 34751695],
  ['culture-tea', 37765492],
  ['culture-knot', 7364217],
  ['culture-lanterns', 41074803],
  ['museum-artifact-bronze', 35379074],
  ['museum-figurine', 30870554],
  ['museum-bronze-drum', 35210860],
]

await fs.mkdir(OUT, { recursive: true })

for (const [name, id] of IMAGES) {
  const target = path.join(OUT, `${name}.jpg`)
  try {
    const existing = await fs.stat(target)
    if (existing.size > 20000) {
      console.log(`skip ${name}`)
      continue
    }
  } catch {
    // Not downloaded yet.
  }
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`
  const response = await fetch(url, { headers: { 'User-Agent': 'ChangshaEducationProject/1.0' } })
  if (!response.ok) {
    console.log(`FAIL ${name} (${response.status})`)
    continue
  }
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 20000) {
    console.log(`FAIL ${name} (small response)`)
    continue
  }
  await fs.writeFile(target, buffer)
  console.log(`ok ${name} ${Math.round(buffer.length / 1024)} KB`)
}
