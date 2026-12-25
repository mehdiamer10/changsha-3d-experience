// Central source registry. Every factual module points at these ids so the UI
// can render consistent citations and an "accessed" date.
export const LAST_VERIFIED = '2026-12-06'

export const SOURCE_REGISTRY = {
  'hunan-gov': {
    label: 'Hunan Provincial Government — Changsha',
    publisher: 'People’s Government of Hunan Province',
    url: 'https://www.enghunan.gov.cn/',
  },
  'hunan-culture': {
    label: 'Hunan Provincial Department of Culture and Tourism',
    publisher: 'Hunan Provincial Government',
    url: 'https://whhlyt.hunan.gov.cn/',
  },
  'hunan-museum': {
    label: 'Hunan Museum — official site',
    publisher: 'Hunan Museum',
    url: 'https://www.hnmuseum.com/',
  },
  'yuelu-academy': {
    label: 'Yuelu Academy — official site',
    publisher: 'Yuelu Academy / Hunan University',
    url: 'http://ylsy.hnu.edu.cn/',
  },
  'hunan-university': {
    label: 'Hunan University — official site',
    publisher: 'Hunan University',
    url: 'https://www.hnu.edu.cn/',
  },
  'csu': {
    label: 'Central South University — official site',
    publisher: 'Central South University',
    url: 'https://www.csu.edu.cn/',
  },
  'osm': {
    label: 'OpenStreetMap — coordinates and map data',
    publisher: 'OpenStreetMap contributors',
    url: 'https://www.openstreetmap.org/copyright',
  },
  'wikimedia': {
    label: 'Wikimedia Commons — landmark photography',
    publisher: 'Wikimedia Commons contributors',
    url: 'https://commons.wikimedia.org/',
  },
  'pexels': {
    label: 'Pexels — free-license photography',
    publisher: 'Pexels',
    url: 'https://www.pexels.com/license/',
  },
  'changsha-statistics': {
    label: 'Changsha Statistical Yearbook / municipal statistics',
    publisher: 'Changsha Municipal Bureau of Statistics',
    url: 'http://tjj.changsha.gov.cn/',
  },
  'hunan-statistics': {
    label: 'Hunan Statistics Bureau — 2020 census bulletin',
    publisher: 'Hunan Provincial Bureau of Statistics',
    url: 'http://tjj.hunan.gov.cn/',
  },
  'unesco': {
    label: 'UNESCO Creative Cities Network — Changsha',
    publisher: 'UNESCO',
    url: 'https://www.unesco.org/en/creative-cities',
  },
  'wikipedia-changsha': {
    label: 'Changsha — historical overview',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Changsha',
  },
  'wikipedia-mawangdui': {
    label: 'Mawangdui — archaeological overview',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Mawangdui',
  },
  'wikipedia-yuelu': {
    label: 'Yuelu Academy — historical overview',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Yuelu_Academy',
  },
  'changsha-metro': {
    label: 'Changsha Metro — official network information',
    publisher: 'Changsha Metro Group',
    url: 'https://www.hncsmtr.com/',
  },
}

export function getSources(ids = []) {
  return ids.map((id) => ({ id, ...SOURCE_REGISTRY[id] })).filter((item) => item.label)
}

export const CONTENT_PRINCIPLES = [
  'Coordinates are checked against OpenStreetMap and official tourism material.',
  'Historical dates follow published museum, university and government sources; disputed dates are phrased as ranges.',
  'Statistics keep their reporting year and are never silently mixed with newer estimates.',
  'Photographs are credited individually. Where a free-license photograph of the exact site was unavailable, the caption says so instead of mislabelling a different place.',
  'AI reconstructions, the 2050 concept and the Three.js city are labelled as reconstructions or fiction.',
]
