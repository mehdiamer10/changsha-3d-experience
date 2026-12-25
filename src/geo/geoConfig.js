import { assetUrl } from '../utils/assetUrl.js'

// Credentials are read only from Vite environment variables.
// Nothing in this file (or anywhere in src/) contains an API key.
export const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
export const CESIUM_ION_TOKEN = import.meta.env.VITE_CESIUM_ION_TOKEN || ''

export const CHANGSHA = {
  lat: 28.2282,
  lon: 112.9388,
  height: 420,
}

export const GOOGLE_TILES_ROOT = 'https://tile.googleapis.com/v1/3dtiles/root.json'

export const PROVIDERS = {
  google: {
    id: 'google',
    short: 'GOOGLE PHOTOREALISTIC 3D',
    name: 'Google Photorealistic 3D Tiles',
    attribution: 'Google Photorealistic 3D Tiles · Imagery © Google and third-party providers',
    description: 'Photogrammetric meshes and photographic surface textures from the Google Map Tiles API. Coverage is verified per destination before this label is claimed.',
    requires: 'VITE_GOOGLE_MAPS_API_KEY',
  },
  'cesium-osm': {
    id: 'cesium-osm',
    short: 'CESIUM OSM BUILDINGS',
    name: 'Cesium OSM Buildings + World Terrain',
    attribution: 'Building data © OpenStreetMap contributors · Terrain & imagery © Cesium ion, Esri, Maxar',
    description: 'Real OpenStreetMap building footprints and available heights with World Terrain. NOT photogrammetric.',
    requires: 'Cesium ion access (VITE_CESIUM_ION_TOKEN or ion demo token)',
  },
  imagery: {
    id: 'imagery',
    short: 'IMAGERY ONLY',
    name: 'Esri World Imagery (no 3D buildings)',
    attribution: 'Imagery © Esri, Maxar, Earthstar Geographics and the GIS user community',
    description: 'Satellite/aerial imagery and terrain only. No building dataset is active.',
    requires: 'None',
  },
}

export function preferredProvider() {
  if (GOOGLE_MAPS_API_KEY) return 'google'
  // Cesium's built-in ion token is frequently expired. Without an explicitly
  // configured token, real imagery is more reliable than a broken OSM mesh.
  if (CESIUM_ION_TOKEN) return 'cesium-osm'
  return 'imagery'
}

// Five cinematic camera modes. Heights are metres above the ellipsoid.
export const CAMERA_MODES = [
  {
    id: 'global', label: 'Global', subtitle: 'Earth → China',
    lat: 35.5, lon: 104.2, height: 18000000, heading: 0, pitch: -90, duration: 3.2,
  },
  {
    id: 'regional', label: 'Regional', subtitle: 'Hunan Province',
    lat: 27.6, lon: 111.7, height: 420000, heading: 10, pitch: -55, duration: 3,
  },
  {
    id: 'city', label: 'City aerial', subtitle: 'Skyline + river',
    lat: CHANGSHA.lat, lon: CHANGSHA.lon, height: 3000, heading: 25, pitch: -50, duration: 3,
  },
  {
    id: 'neighborhood', label: 'Neighborhood', subtitle: 'Old + modern districts',
    lat: 28.19706, lon: 112.96626, height: 420, heading: 340, pitch: -32, duration: 2.8,
  },
  {
    id: 'closeup', label: 'Close-up', subtitle: 'Building detail where available',
    lat: 28.19536, lon: 112.97352, height: 180, heading: 315, pitch: -18, duration: 2.6,
  },
]

// Ten real Changsha destinations with verified coordinates from the atlas.
export const REAL_CITY_PLACES = [
  {
    id: 'xiangjiang-river', name: 'Xiangjiang River', chinese: '湘江', pinyin: 'Xiāngjiāng',
    lat: 28.1956, lon: 112.9662, height: 1100, heading: 200, pitch: -42,
    image: assetUrl('/assets/atlas/xiangjiang-aerial.jpg'),
    credit: 'China Yu / Pexels',
    note: 'The north-flowing river that organises the two banks of the city.',
  },
  {
    id: 'orange-isle', name: 'Orange Isle', chinese: '橘子洲', pinyin: 'Júzi Zhōu',
    lat: 28.184121, lon: 112.96129, height: 620, heading: 110, pitch: -32,
    image: assetUrl('/assets/landmarks/orange-isle.jpg'),
    credit: 'Wikimedia Commons',
    note: 'A five-kilometre island in the middle of the Xiangjiang.',
  },
  {
    id: 'yuelu-mountain', name: 'Yuelu Mountain', chinese: '岳麓山', pinyin: 'Yuèlù Shān',
    lat: 28.19472222, lon: 112.94333333, height: 900, heading: 35, pitch: -30,
    image: assetUrl('/assets/atlas/yuelu-hills.jpg'),
    credit: 'China Yu / Pexels',
    note: 'The green ridge on the west bank, about 300 m at Yunlu Peak.',
  },
  {
    id: 'yuelu-academy', name: 'Yuelu Academy', chinese: '岳麓书院', pinyin: 'Yuèlù Shūyuàn',
    lat: 28.18388889, lon: 112.93555556, height: 320, heading: 45, pitch: -28,
    image: assetUrl('/assets/landmarks/yuelu-academy.jpg'),
    credit: 'Wikimedia Commons',
    note: 'A classroom founded in 976, now part of Hunan University.',
  },
  {
    id: 'hunan-museum', name: 'Hunan Museum', chinese: '湖南博物院', pinyin: 'Húnán Bówùyuàn',
    lat: 28.21526, lon: 112.98784, height: 480, heading: 280, pitch: -30,
    image: assetUrl('/assets/landmarks/hunan-museum.jpg'),
    credit: 'Wikimedia Commons',
    note: 'Home of the Mawangdui Han tomb collection.',
  },
  {
    id: 'taiping-street', name: 'Taiping Street', chinese: '太平街', pinyin: 'Tàipíng Jiē',
    lat: 28.1970646, lon: 112.9662645, height: 300, heading: 340, pitch: -34,
    image: assetUrl('/assets/landmarks/taiping.jpg'),
    credit: 'Wikimedia Commons',
    note: 'A narrow old-city lane, much of it restored after 1938.',
  },
  {
    id: 'wuyi-square', name: 'Wuyi Square', chinese: '五一广场', pinyin: 'Wǔyī Guǎngchǎng',
    lat: 28.199937, lon: 112.9717777, height: 420, heading: 20, pitch: -34,
    image: assetUrl('/assets/landmarks/wuyi-square.jpg'),
    credit: 'Wikimedia Commons',
    note: 'The metro interchange and the heart of the modern centre.',
  },
  {
    id: 'changsha-ifs', name: 'Changsha IFS', chinese: '长沙国金中心', pinyin: 'Chángshā Guójīn Zhōngxīn',
    lat: 28.1953571, lon: 112.9735231, height: 260, heading: 315, pitch: -22,
    image: assetUrl('/assets/landmarks/changsha-ifs.jpg'),
    credit: 'Wikimedia Commons',
    note: 'The twin towers above Wuyi Square.',
  },
  {
    id: 'tianxin-pavilion', name: 'Tianxin Pavilion', chinese: '天心阁', pinyin: 'Tiānxīn Gé',
    lat: 28.1856, lon: 112.9778, height: 340, heading: 300, pitch: -30,
    image: assetUrl('/assets/atlas/changsha-pagoda.jpg'),
    credit: 'China Yu / Pexels',
    note: 'A rebuilt pavilion on the last stretch of the old city wall.',
  },
  {
    id: 'fire-god-palace', name: 'Fire God Palace', chinese: '火宫殿', pinyin: 'Huǒgōngdiàn',
    lat: 28.1944, lon: 112.9708, height: 260, heading: 30, pitch: -32,
    image: assetUrl('/assets/atlas/culture-lanterns.jpg'),
    credit: 'Jim / Pexels',
    note: 'A temple site and famous food destination together.',
  },
]

// Backwards-compatible flights used by existing components.
export const LANDMARK_FLIGHTS = [
  { id: 'overview', lat: CHANGSHA.lat, lon: CHANGSHA.lon, height: 2600, heading: 0, pitch: -50, duration: 3 },
  ...REAL_CITY_PLACES.map(({ id, lat, lon, height, heading, pitch }) => ({
    id, lat, lon, height, heading, pitch, duration: 3,
  })),
  { id: 'changsha', lat: CHANGSHA.lat, lon: CHANGSHA.lon, height: 2600, heading: 0, pitch: -50, duration: 3 },
]

// Ten-step presentation sequence. Every step uses a real coordinate.
export const GEO_SEQUENCE = [
  { id: 'global', label: 'Earth', lon: 104.2, lat: 35.5, height: 18000000, heading: 0, pitch: -90, duration: 2.4 },
  { id: 'regional', label: 'China', lon: 111.7, lat: 27.6, height: 420000, heading: 10, pitch: -55, duration: 3 },
  { id: 'hunan', label: 'Hunan', lon: 112.6, lat: 28.1, height: 120000, heading: 15, pitch: -58, duration: 2.8 },
  { id: 'city', label: 'Changsha', lon: CHANGSHA.lon, lat: CHANGSHA.lat, height: 4200, heading: 25, pitch: -50, duration: 3 },
  { id: 'river', label: 'Xiangjiang River', lon: 112.9662, lat: 28.1956, height: 1100, heading: 200, pitch: -42, duration: 3 },
  { id: 'orange-isle', label: 'Orange Isle', lon: 112.96129, lat: 28.184121, height: 620, heading: 110, pitch: -32, duration: 3 },
  { id: 'central', label: 'Modern centre', lon: 112.9717777, lat: 28.199937, height: 900, heading: 350, pitch: -45, duration: 3 },
  { id: 'ifs', label: 'Changsha IFS', lon: 112.9735231, lat: 28.1953571, height: 260, heading: 315, pitch: -22, duration: 3 },
  { id: 'academy', label: 'Yuelu Academy', lon: 112.93555556, lat: 28.18388889, height: 320, heading: 45, pitch: -28, duration: 3 },
  { id: 'return', label: 'Return to city', lon: CHANGSHA.lon, lat: CHANGSHA.lat, height: 3000, heading: 25, pitch: -50, duration: 3 },
]
