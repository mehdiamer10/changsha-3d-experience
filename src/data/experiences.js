// Structured content for the seven premium experience modules.
// Nothing here invents a licensed asset: panoramas, field recordings and 3D
// scans are explicitly described as unavailable when they are.
import { imageFor } from './images.js'
import { ATTRACTIONS, getAttraction } from './atlas.js'
import { DISHES } from './food.js'
import { CULTURE_ITEMS } from './culture.js'

const place = (id) => getAttraction(id)

export const TOURS = [
  {
    id: 'orange-isle',
    name: 'Orange Isle',
    chinese: '橘子洲',
    focus: 'overview',
    image: imageFor('orange-isle-statue'),
    summary: 'A five-kilometre island in the middle of the Xiang River, seen from a live geographic orbit.',
    hotspots: [
      { x: 58, y: 34, title: 'The Youth Mao sculpture', text: 'The monumental sculpture at the southern end of the island is the defining modern landmark. It is a twentieth-century figurative work, not a historical reconstruction.' },
      { x: 32, y: 62, title: 'River promenade', text: 'Paths and lawns run the length of the island. Locals walk, cycle and photograph both banks from here, especially at sunset.' },
      { x: 78, y: 72, title: 'The Xiang current', text: 'The island formed as a river sandbar. Its position explains both its shape and its role as a civic viewpoint.' },
    ],
  },
  {
    id: 'yuelu-academy',
    name: 'Yuelu Academy',
    chinese: '岳麓书院',
    focus: 'yuelu-mountain',
    image: imageFor('yuelu-academy'),
    summary: 'A classroom founded in 976, at the foot of Yuelu Mountain on the west bank.',
    hotspots: [
      { x: 44, y: 42, title: 'The lecture hall', text: 'The academy is a sequence of gates, courtyards and halls rather than one monumental building. The scale is deliberately intimate.' },
      { x: 70, y: 66, title: 'Yuelu Mountain', text: 'The academy sits at the foot of the mountain. The Yunlu Peak is roughly 300 metres above sea level.' },
      { x: 24, y: 70, title: 'A living lineage', text: 'The academy became a modern school in 1903 and its lineage continues inside Hunan University today.' },
    ],
  },
  {
    id: 'taiping-street',
    name: 'Taiping Street',
    chinese: '太平街',
    focus: 'taiping-street',
    image: imageFor('taiping-street'),
    summary: 'A narrow old-city lane of shops and food stalls, much of it restored after 1938.',
    hotspots: [
      { x: 38, y: 46, title: 'Narrow frontages', text: 'The value of the street is its urban pattern: small shopfronts, courtyards and mixed use, rather than any single building.' },
      { x: 66, y: 60, title: 'Food culture', text: 'Stinky tofu, rice noodles and sweets are eaten standing up here. The street is as much about smell and sound as architecture.' },
      { x: 52, y: 78, title: 'After the fire', text: 'Much of Changsha’s old fabric was destroyed in 1938. What visitors walk through today is largely restored or reconstructed.' },
    ],
  },
  {
    id: 'xiangjiang-river',
    name: 'Xiangjiang River',
    chinese: '湘江',
    focus: 'overview',
    image: imageFor('xiangjiang-aerial'),
    summary: 'The north-flowing river that divides the mountain side from the historic and modern city centre.',
    hotspots: [
      { x: 62, y: 32, title: 'West bank', text: 'Yuelu Mountain, the academy and the universities occupy the western side of the river.' },
      { x: 34, y: 58, title: 'East bank', text: 'The historic lanes, Wuyi Square and the IFS towers face the river from the east.' },
      { x: 72, y: 70, title: 'Bridges', text: 'Bridges and tunnels are part of everyday commuting. Orange Isle sits between them in the middle of the channel.' },
    ],
  },
]

export const SOUNDSCAPES = [
  {
    id: 'streets',
    name: 'Traditional streets',
    chinese: '老街',
    description: 'A soft street ambience: low urban murmur with occasional bright detail.',
    note: 'Procedurally synthesized with the Web Audio API. It is an original audio illustration, not a field recording.',
  },
  {
    id: 'market',
    name: 'Morning market',
    chinese: '早市',
    description: 'Layered murmurs and small percussive accents suggesting a busy market.',
    note: 'Procedurally synthesized with the Web Audio API. No real market audio is included.',
  },
  {
    id: 'river',
    name: 'Xiangjiang river',
    chinese: '湘江',
    description: 'Slow filtered water movement with a gentle changing tone.',
    note: 'Procedurally synthesized with the Web Audio API. It does not represent actual river sound at a specific location.',
  },
  {
    id: 'opera',
    name: 'Cultural performance',
    chinese: '戏曲',
    description: 'A sparse melodic illustration with a plucked, pentatonic character.',
    note: 'An original synthesized motif inspired by the idea of performance. It is not Hunan Flower-Drum Opera or Xiang Opera audio.',
  },
]

export const DIRECTOR_PLACES = [
  { id: 'orange-isle', label: 'Orange Isle', note: 'Island, river and the Youth Mao sculpture' },
  { id: 'yuelu-academy', label: 'Yuelu Academy', note: 'A classroom founded in 976' },
  { id: 'hunan-museum', label: 'Hunan Museum', note: 'Mawangdui collection' },
  { id: 'taiping-street', label: 'Taiping Street', note: 'Old city at pedestrian scale' },
  { id: 'fire-god-palace', label: 'Fire God Palace', note: 'Temple and kitchen together' },
  { id: 'tianxin-pavilion', label: 'Tianxin Pavilion', note: 'The last stretch of city wall' },
  { id: 'kaifu-temple', label: 'Kaifu Temple', note: 'A working Buddhist site in the old city' },
  { id: 'changsha-ifs', label: 'Changsha IFS', note: 'Twin towers above Wuyi Square' },
]

export const LOCAL_PHRASES = [
  { chinese: '长沙', pinyin: 'Chángshā', english: 'Changsha', kind: 'City' },
  { chinese: '橘子洲', pinyin: 'Júzi Zhōu', english: 'Orange Isle', kind: 'Place' },
  { chinese: '岳麓书院', pinyin: 'Yuèlù Shūyuàn', english: 'Yuelu Academy', kind: 'Heritage' },
  { chinese: '湘江', pinyin: 'Xiāngjiāng', english: 'Xiangjiang River', kind: 'Geography' },
  { chinese: '臭豆腐', pinyin: 'Chòu Dòufu', english: 'Stinky tofu', kind: 'Food' },
  { chinese: '口味虾', pinyin: 'Kǒuwèi Xiā', english: 'Spicy crayfish', kind: 'Food' },
  { chinese: '太平街', pinyin: 'Tàipíng Jiē', english: 'Taiping Street', kind: 'Place' },
  { chinese: '天心阁', pinyin: 'Tiānxīn Gé', english: 'Tianxin Pavilion', kind: 'Heritage' },
  { chinese: '花鼓戏', pinyin: 'Huāgǔ Xì', english: 'Flower-drum opera', kind: 'Culture' },
  { chinese: '湖湘文化', pinyin: 'Húxiāng Wénhuà', english: 'Huxiang culture', kind: 'Culture' },
  { chinese: '敢为人先', pinyin: 'Gǎn Wéi Rén Xiān', english: 'Dare to be pioneers', kind: 'Motto' },
].map((item) => ({
  ...item,
  source: item.kind === 'Food' ? DISHES.find((d) => d.chinese === item.chinese)?.sources
    : item.kind === 'Culture' ? CULTURE_ITEMS.find((c) => c.chinese === item.chinese)?.sources
      : ATTRACTIONS.find((a) => a.chinese === item.chinese)?.sources,
}))

export const DAY_BEATS = [
  { id: 'dawn', seconds: 10, time: '06:20', label: 'Dawn over Yuelu', image: imageFor('yuelu-hills'), text: 'The day starts on the west bank, where the mountain ridge catches the first light above the city.' },
  { id: 'mountain', seconds: 12, time: '07:30', label: 'Yuelu Mountain', image: imageFor('yuelu-temple'), text: 'A short climb through woodland gives the visitor a view back across the Xiang River.' },
  { id: 'academy', seconds: 12, time: '09:00', label: 'A classroom since 976', image: imageFor('yuelu-academy'), text: 'Yuelu Academy joins Tang and Song scholarship to the modern university beside it.' },
  { id: 'noodles', seconds: 10, time: '10:30', label: 'Rice noodles', image: imageFor('food-rice-noodles'), text: 'A bowl of rice noodles is the city’s everyday breakfast, eaten quickly and well.' },
  { id: 'museum', seconds: 12, time: '12:30', label: 'Mawangdui at midday', image: imageFor('hunan-museum'), text: 'Silk, lacquer and manuscripts connect Han-daily life to the present museum gallery.' },
  { id: 'city3d', seconds: 14, time: '15:00', label: 'The real city in 3D', image: imageFor('changsha-buildings'), text: 'Live satellite imagery, terrain and OpenStreetMap building geometry show the city as it is today.', useCesium: true },
  { id: 'market', seconds: 10, time: '17:30', label: 'Old streets and smoke', image: imageFor('culture-lanterns'), text: 'Taiping Street, Fire God Palace and Pozi Street fill with the smell of chilli and fried tofu.' },
  { id: 'night', seconds: 10, time: '20:00', label: 'River at night', image: imageFor('changsha-dusk'), text: 'Orange Isle, Wuyi Square and the IFS towers close the day above the Xiangjiang.' },
]

export const COOK_STORIES = {
  'stinky-tofu': { stageTitle: 'Ferment, fry, fill', story: 'Locals debate which stall has the right balance of fermentation and crispness. The smell is part of the experience, not a defect.' },
  'spicy-crayfish': { stageTitle: 'Fry, braise, share', story: 'Kouwei xia is a social dish: eaten outdoors, with gloves, cold beer and a pile of shells. In summer it becomes a night-time ritual.' },
  'changsha-rice-noodles': { stageTitle: 'Soak, steam, ladle', story: 'Rice noodles are a daily breakfast across Changsha. The broth and the chilli oil are as personal as the noodles themselves.' },
  'tangyou-baba': { stageTitle: 'Shape, fry, glaze', story: 'Sweet glutinous rice balls are fried and coated in syrup. They are a street dessert, best eaten warm and shared.' },
}

export const COOK_IDS = Object.keys(COOK_STORIES)

export const experienceById = (id) => TOURS.find((item) => item.id === id) || place(id)
