// The City Atlas: 21 destinations in and around urban Changsha.
// Coordinates are decimal degrees (WGS84), checked against OpenStreetMap and
// official tourism material. Content is deliberately separated from the UI.
import { imageFor } from './images.js'
import { LAST_VERIFIED } from './sources.js'

export const ATLAS_CATEGORIES = [
  {
    id: 'nature',
    label: 'Nature & Geography',
    chinese: '山水洲城',
    description: 'The river, the island and the green ridge that give Changsha its shape.',
  },
  {
    id: 'heritage',
    label: 'History & Heritage',
    chinese: '历史与遗产',
    description: 'Tombs, academies, temples and the surviving layers of an old city.',
  },
  {
    id: 'old-city',
    label: 'Old City & Urban Life',
    chinese: '老街与城市生活',
    description: 'The streets where Changsha eats, shops, argues and stays out late.',
  },
  {
    id: 'education',
    label: 'Education',
    chinese: '教育与学术',
    description: 'A classical academy and two modern universities in one research city.',
  },
]

const base = {
  lastVerified: LAST_VERIFIED,
}

export const ATTRACTIONS = [
  {
    ...base,
    id: 'xiangjiang-river',
    name: 'Xiangjiang River',
    chinese: '湘江',
    pinyin: 'Xiāngjiāng Hé',
    category: 'nature',
    coords: { lat: 28.1956, lon: 112.9662 },
    district: 'Through the city, west of the historic centre',
    era: 'Natural river · cultural artery',
    tagline: 'The river that organises the city.',
    intro:
      'The Xiang River flows north through Changsha and divides the urban landscape into two distinct banks. The historic core, Wuyi Square and the commercial centre sit on the east bank; Yuelu Mountain, the academy and the university district rise on the west. Almost every classic view of Changsha is organised around this north–south line of water.',
    history:
      'The Xiang is one of the principal tributaries of the Yangtze system in Hunan. It carried rice, tea, timber and people long before railways, and Changsha grew as a river port and administrative centre. In the twentieth century the river became a symbolic landscape as well as a working one: bridges, embankments and flood defences reshaped the banks, while the islands and hills became public scenery.',
    culture:
      'The river is where the city walks in the evening. The Xiangjiang waterfront, the bridges and Orange Isle form a continuous public realm used for exercise, photography and festival fireworks. The view from Yuelu Mountain across the water is one of the most reproduced images of Changsha.',
    architecture:
      'There is no single monument: the river is read through its bridges, embankment walls, promenades and the skyline behind them. The contrast between the low, green west bank and the high-rise east bank is the city’s most legible urban diagram.',
    see: [
      'The east-bank skyline from the Yuelu Mountain side',
      'Orange Isle and its bridges',
      'The riverside promenade at dusk',
      'The contrast between the old west bank and the commercial east bank',
    ],
    facts: ['Principal river of Hunan', 'Flows north into Dongting Lake', 'Central axis of the Changsha basin'],
    visit: 'Walk the east-bank promenade near Wuyi Square, or take the metro to Orange Isle for the middle-of-river view.',
    related: ['orange-isle', 'yuelu-mountain', 'wuyi-square'],
    image: imageFor('xiangjiang-aerial'),
    gallery: ['changsha-sunset', 'changsha-dusk', 'orange-isle-statue'],
    sources: ['hunan-gov', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'orange-isle',
    name: 'Orange Isle',
    chinese: '橘子洲',
    pinyin: 'Júzi Zhōu',
    category: 'nature',
    coords: { lat: 28.184121, lon: 112.96129 },
    district: 'Yuelu District · middle of the Xiang River',
    era: 'Natural island · national scenic area',
    tagline: 'A long green sandbar where poetry meets the river.',
    intro:
      'Orange Isle is a narrow island in the Xiang River, roughly five kilometres long and between about forty and one hundred and forty metres wide. Orange groves gave the island its name. Today it is a landscaped park, a promenade and one of the most recognisable public spaces in Changsha.',
    history:
      'The island formed as a sandbar in the river and was cultivated over centuries. It entered national memory through Mao Zedong’s 1925 poem “Qinyuanchun · Changsha”, which opens with a view of the cold autumn river and the island. The island was developed as a scenic area in the modern period and is now managed as a national 5A-level attraction.',
    culture:
      'Orange Isle is both a park and a civic stage. Families walk it at weekends, students photograph the river, and festival fireworks are watched from its banks. The monumental Youth Mao sculpture at the southern end has become the island’s defining landmark.',
    architecture:
      'The island is deliberately low-rise: paths, lawns, groves, pavilions and waterfront terraces. The sculpture is the exception — a large figurative work set against the sky and the river rather than a building.',
    see: [
      'The Youth Mao Zedong sculpture',
      'Orange groves and riverside lawns',
      'Views back to both banks of the Xiang',
      'The island’s long promenade at sunset',
    ],
    facts: ['About 5 km long', 'Approximately 370,900 m²', 'National 5A scenic area'],
    visit: 'Take Metro Line 2 to Orange Isle station and walk or use the island shuttle. Allow two to three hours; the island is long.',
    related: ['xiangjiang-river', 'yuelu-mountain', 'wuyi-square'],
    image: imageFor('orange-isle-statue'),
    gallery: ['orange-isle', 'orange-isle-monument', 'xiangjiang-aerial'],
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'yuelu-mountain',
    name: 'Yuelu Mountain',
    chinese: '岳麓山',
    pinyin: 'Yuèlù Shān',
    category: 'nature',
    coords: { lat: 28.19472222, lon: 112.94333333 },
    district: 'Yuelu District · west bank of the Xiang',
    era: 'Ancient mountain park',
    tagline: 'The green ridge that watches the city.',
    intro:
      'Yuelu Mountain rises immediately west of the Xiang River. Its main peak, Yunlu Peak, reaches about three hundred metres above sea level — modest in absolute terms, but high enough to lift the city into view and to hold a dense layer of temples, graves, pavilions and woodland paths.',
    history:
      'The mountain has been a place of scholarship, worship and burial for centuries. Yuelu Academy sits at its eastern foot; temples and commemorative sites are scattered through the slopes. In the modern period it became a public scenic area and a popular hiking destination for residents.',
    culture:
      'Yuelu is part of everyday life, not only tourism. Locals climb it in the early morning, students study on its edges, and autumn draws crowds when the maple and ginkgo leaves turn. The mountain also provides the classic panorama of the river and the city skyline.',
    architecture:
      'The mountain’s architecture is small-scale and dispersed: temple halls, pavilions, stone steps, gates and memorial structures set into the slope. Aiwan Pavilion is the best-known of these; Yuelu Academy forms the most substantial architectural ensemble at the foot.',
    see: [
      'Aiwan Pavilion in the wooded slope',
      'Yuelu Academy at the eastern foot',
      'Yunlu Peak and the city panorama',
      'Temple and memorial sites along the trails',
    ],
    facts: ['Yunlu Peak ≈ 300 m', 'West bank of the Xiang', 'Part of the Yuelu Mountain scenic area'],
    visit: 'Enter from the Hunan University side or the southern gate. The climb to Yunlu Peak takes about an hour at a relaxed pace.',
    related: ['aiwan-pavilion', 'yuelu-academy', 'hunan-university'],
    image: imageFor('yuelu-hills'),
    gallery: ['yuelu-mountain', 'yuelu-temple', 'changsha-sunset'],
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'aiwan-pavilion',
    name: 'Aiwan Pavilion',
    chinese: '爱晚亭',
    pinyin: 'Àiwǎn Tíng',
    category: 'nature',
    coords: { lat: 28.1869, lon: 112.9369 },
    district: 'Yuelu Mountain · Qingfeng Gorge',
    era: 'First built 1792 · rebuilt in the twentieth century',
    tagline: 'A pavilion named after a line of autumn poetry.',
    intro:
      'Aiwan Pavilion is a small, square, double-eaved pavilion set among trees in Qingfeng Gorge on Yuelu Mountain. It is counted among the celebrated pavilions of China and is inseparable from the mountain’s autumn landscape.',
    history:
      'The pavilion was first built in 1792, during the Qianlong reign of the Qing dynasty. Its name comes from a line by the Tang poet Du Mu about stopping the carriage to enjoy the maple woods at dusk. The structure was damaged and rebuilt several times; the present form is a twentieth-century reconstruction.',
    culture:
      'Aiwan is a literary landscape: the name, the maple trees and the poem are experienced together. It is also a popular resting point for hikers and one of the most photographed spots on Yuelu Mountain in autumn.',
    architecture:
      'The pavilion is a compact timber structure with a double-eaved roof, upturned corners and open sides. Its scale is deliberately intimate; the surrounding trees and slope do most of the architectural work.',
    see: [
      'The double-eaved roof and carved details',
      'Maple and ginkgo colour in late autumn',
      'The Qingfeng Gorge trail',
      'The poem and inscription associated with the name',
    ],
    facts: ['First built 1792', 'On Yuelu Mountain', 'One of China’s celebrated pavilions'],
    visit: 'Walk up from the Yuelu Academy / Hunan University side. The pavilion is a short climb from the main paths; autumn is the busiest season.',
    related: ['yuelu-mountain', 'yuelu-academy', 'hunan-university'],
    image: imageFor('yuelu-temple'),
    gallery: ['yuelu-hills', 'yuelu-mountain', 'changsha-sunset'],
    imageNote: 'The photograph shows pavilion architecture in the Yuelu Mountain area. A verified free-license photograph of Aiwan Pavilion itself was not available in this build; the caption is intentionally general.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'meixi-lake',
    name: 'Meixi Lake',
    chinese: '梅溪湖',
    pinyin: 'Méixī Hú',
    category: 'nature',
    coords: { lat: 28.1919, lon: 112.8919 },
    district: 'Xiangjiang New Area · west of the river',
    era: 'Contemporary new-town landscape',
    tagline: 'A new lake at the centre of a new district.',
    intro:
      'Meixi Lake is an artificial lake in the Xiangjiang New Area, west of the historic centre. It anchors a planned district of housing, offices, schools and cultural buildings, and has become one of the clearest places to see how Changsha is expanding outward.',
    history:
      'The lake and its surrounding district were developed as part of the Xiangjiang New Area, established in 2015 as the first state-level new area in Central China. The area was planned as a mixed-use extension of the city rather than a historic neighbourhood.',
    culture:
      'Meixi Lake is a weekend landscape for the new city: promenades, cycling, family outings and cultural events. It represents a different Changsha from the old streets — planned, green, and oriented toward the water.',
    architecture:
      'The district mixes residential towers with cultural buildings. The Meixi Lake International Culture and Arts Centre, designed by Zaha Hadid Architects, is the best-known landmark; its curved white forms sit directly on the water.',
    see: [
      'The lake promenade and bridges',
      'The International Culture and Arts Centre',
      'Contemporary residential and office architecture',
      'Sunset over the water with the city behind',
    ],
    facts: ['In the Xiangjiang New Area', 'Artificial lake and planned district', 'Home of the Zaha Hadid-designed arts centre'],
    visit: 'Take Metro Line 2 west toward Meixi Lake. The district is spread out; choose a lakeside stop and walk rather than trying to cover it all.',
    related: ['changsha-ifs', 'wuyi-square', 'xiangjiang-river'],
    image: imageFor('meixi-lake'),
    gallery: ['changsha-skyline', 'changsha-sunset', 'changsha-buildings'],
    sources: ['hunan-gov', 'osm', 'changsha-statistics'],
  },
  {
    ...base,
    id: 'yuelu-academy',
    name: 'Yuelu Academy',
    chinese: '岳麓书院',
    pinyin: 'Yuèlù Shūyuàn',
    category: 'heritage',
    coords: { lat: 28.18388889, lon: 112.93555556 },
    district: 'Yuelu District · eastern foot of Yuelu Mountain',
    era: 'Founded 976 CE',
    tagline: 'A thousand-year classroom still in use.',
    intro:
      'Yuelu Academy is a classical Chinese academy founded in 976 during the Northern Song dynasty. It is one of the four great academies of Chinese history, and it remains physically and institutionally connected to Hunan University.',
    history:
      'The academy was established in 976 and rebuilt and expanded over the following centuries. The philosopher Zhu Xi lectured here after the 1165 rebuilding, and the academy became a major centre of Neo-Confucian learning. In 1903 it was reorganised as Hunan High School; its educational lineage continues in Hunan University.',
    culture:
      'Yuelu is a place where the Confucian idea of learning as moral practice is written into space: lecture halls, courtyards, libraries and inscriptions. It is both a heritage site and a working symbol of Hunan’s educational identity.',
    architecture:
      'The complex is arranged along a central axis of gates, courtyards and halls, with timber frames, grey tiles, stone paving and inscribed boards. The lecture hall and the imperial book tower are the key spaces; the scale is intimate rather than monumental.',
    see: [
      'The main gate and inscribed boards',
      'The lecture hall',
      'The imperial book tower',
      'Courtyards, stone inscriptions and old trees',
    ],
    facts: ['Founded 976 CE', 'One of China’s four great academies', 'Part of Hunan University today'],
    visit: 'The academy is at the eastern foot of Yuelu Mountain beside Hunan University. Combine it with a short mountain walk; check current opening arrangements before visiting.',
    related: ['yuelu-academy-learning', 'yuelu-mountain', 'hunan-university'],
    image: imageFor('yuelu-academy'),
    gallery: ['yuelu-hills', 'yuelu-temple', 'yuelu-mountain'],
    sources: ['yuelu-academy', 'hunan-university', 'wikipedia-yuelu'],
  },
  {
    ...base,
    id: 'hunan-museum',
    name: 'Hunan Museum',
    chinese: '湖南博物院 / 湖南省博物馆',
    pinyin: 'Húnán Bówùyuàn',
    category: 'heritage',
    coords: { lat: 28.21526, lon: 112.98784 },
    district: 'Kaifu District · Dongfeng Road',
    era: 'Founded 1951 · reopened 2017',
    tagline: 'The museum that holds the Mawangdui world.',
    intro:
      'Hunan Museum is the province’s flagship museum and the home of the Mawangdui Han tomb collection. Its galleries connect the archaeological record of Hunan to the wider history of the Han empire and the material culture of Changsha.',
    history:
      'The institution was founded in 1951 and formally established in 1956. Its Mawangdui gallery opened in 1974 after the excavation of the tombs near Changsha. A new exhibition building opened in 2003, and the museum reopened in 2017 after a major expansion. It has used both the names 湖南博物院 and 湖南省博物馆; the naming has changed over time.',
    culture:
      'The Mawangdui collection is internationally significant: textiles, lacquerware, manuscripts and the exceptionally preserved tomb of Xin Zhui. The museum is a first-class national museum and a key institution for understanding Han-era Hunan.',
    architecture:
      'The current building combines a large modern exhibition volume with a more formal entrance composition. Inside, the Mawangdui galleries are dark, controlled spaces designed to protect light-sensitive textiles and lacquer.',
    see: [
      'The Mawangdui Han tomb galleries',
      'The T-shaped silk painting and textile collection',
      'Lacquerware and Han daily-life objects',
      'Temporary exhibitions on Hunan archaeology and art',
    ],
    facts: ['Founded 1951', 'Reopened after expansion in 2017', 'National first-class museum'],
    visit: 'Located on Dongfeng Road in Kaifu District. Timed entry is commonly required; reserve in advance and allow at least two hours for the Mawangdui galleries alone.',
    related: ['mawangdui', 'tianxin-pavilion', 'kaifu-temple'],
    image: imageFor('hunan-museum'),
    gallery: ['museum-artifact-bronze', 'museum-figurine', 'museum-bronze-drum'],
    sources: ['hunan-museum', 'wikipedia-mawangdui', 'osm'],
  },
  {
    ...base,
    id: 'mawangdui',
    name: 'Mawangdui Han Tombs',
    chinese: '马王堆汉墓',
    pinyin: 'Mǎwángduī Hànmù',
    category: 'heritage',
    coords: { lat: 28.2089, lon: 113.0006 },
    district: 'Furong District · eastern Changsha',
    era: 'Western Han · 2nd century BCE',
    tagline: 'A Han household preserved under the earth.',
    intro:
      'Mawangdui is an archaeological site of three Western Han tombs excavated in the early 1970s. The tombs belonged to Li Cang, the Marquis of Dai, his wife Xin Zhui, and a member of the family. Their contents transformed the study of Han material culture.',
    history:
      'The tombs were excavated between 1972 and 1974. Tomb No. 1 contained the body of Xin Zhui, preserved with exceptional care; Tomb No. 2 was the burial of Li Cang; Tomb No. 3 held a younger member of the family. The finds included silk textiles, lacquerware, manuscripts on silk and bamboo, food remains and musical instruments.',
    culture:
      'Mawangdui is not only a treasure hoard: it is a record of how a wealthy Han household understood the body, the cosmos and the afterlife. The T-shaped silk painting, the lacquer vessels and the medical and philosophical manuscripts are among the most important objects in Chinese archaeology.',
    architecture:
      'The original tombs were deep vertical pits with wooden chambers, sealed with layers of charcoal and clay. The museum presents the finds in controlled gallery environments rather than in the tombs themselves; the site is an archaeological landscape, not a standing building.',
    see: [
      'The T-shaped silk painting from Xin Zhui’s tomb',
      'Lacquerware with cloud and dragon designs',
      'Silk textiles and garments',
      'Manuscripts on silk and bamboo',
    ],
    facts: ['Excavated 1972–1974', 'Three Western Han tombs', 'Collection held by Hunan Museum'],
    visit: 'The tombs are an archaeological site; the objects are displayed at Hunan Museum. Visit the museum for the collection and use the site as geographic context, not as a separate museum visit.',
    related: ['hunan-museum', 'tianxin-pavilion', 'yuelu-academy'],
    image: imageFor('museum-artifact-bronze'),
    gallery: ['museum-figurine', 'museum-bronze-drum', 'culture-embroidery-detail'],
    imageNote: 'Object photographs here are representative Han-era museum objects, not Mawangdui pieces. The Hunan Museum is the authoritative collection; its official site is linked below.',
    sources: ['hunan-museum', 'wikipedia-mawangdui', 'osm'],
  },
  {
    ...base,
    id: 'tianxin-pavilion',
    name: 'Tianxin Pavilion',
    chinese: '天心阁',
    pinyin: 'Tiānxīn Gé',
    category: 'heritage',
    coords: { lat: 28.1856, lon: 112.9778 },
    district: 'Tianxin District · old city wall',
    era: 'Ming foundation · rebuilt after 1938',
    tagline: 'The pavilion on the last stretch of the old wall.',
    intro:
      'Tianxin Pavilion stands on the surviving section of Changsha’s old city wall. It is a small ensemble of gates, wall and pavilion rather than a single monument, and it preserves one of the few physical traces of the walled city.',
    history:
      'The pavilion was first built in the Ming dynasty and rebuilt several times. It was destroyed in the 1938 Wenxi Fire, which levelled much of Changsha, and was reconstructed in the later twentieth century. The adjacent wall section is the most visible remnant of the city’s fortifications.',
    culture:
      'Tianxin is a place where the city remembers its own destruction and reconstruction. The pavilion is also a local landmark in the old southern quarter, close to the food streets and the river.',
    architecture:
      'The pavilion is a multi-storey timber-style structure with upturned eaves, set on a stone base that forms part of the wall. The composition is vertical and defensive rather than palace-like: wall, gate, stair and pavilion read together.',
    see: [
      'The pavilion and its upturned eaves',
      'The surviving brick city wall',
      'The old-city roofscape from the wall',
      'The surrounding park and gate structures',
    ],
    facts: ['Ming-dynasty foundation', 'Rebuilt after the 1938 fire', 'Stands on the old city wall'],
    visit: 'Walk from Wuyi Square or take a short taxi to the old city wall. The ensemble is compact; allow about an hour.',
    related: ['ancient-city-walls', 'pozi-street', 'fire-god-palace'],
    image: imageFor('changsha-pagoda'),
    gallery: ['changsha-heritage', 'changsha-square', 'changsha-buildings'],
    imageNote: 'The photograph shows a pagoda in Changsha, not Tianxin Pavilion itself. A verified free-license photograph of the exact pavilion was not available in this build.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'ancient-city-walls',
    name: 'Ancient Changsha City Walls',
    chinese: '长沙古城墙',
    pinyin: 'Gǔ Chángshā Chéngqiáng',
    category: 'heritage',
    coords: { lat: 28.1857, lon: 112.9779 },
    district: 'Tianxin District · Tianxin Pavilion park',
    era: 'Ming dynasty · surviving fragment',
    tagline: 'The edge of the city, in brick.',
    intro:
      'Changsha was a walled city for centuries. The most accessible surviving fragment runs beside Tianxin Pavilion, where brickwork, a gate platform and the line of the old rampart can still be read in the landscape.',
    history:
      'The city wall was rebuilt and extended in the Ming period and continued in use through the Qing. Much of it was dismantled in the twentieth century as the city expanded; the section at Tianxin survived because of its association with the pavilion. The 1938 Wenxi Fire destroyed the buildings inside the wall, but parts of the fortification remained.',
    culture:
      'The wall is a reminder that the old city was a bounded, defended place. Its scale is modest compared with imperial capitals, but it explains the density and street pattern of the historic core.',
    architecture:
      'The surviving section is built of grey brick with a stone base, a walkway and a gate opening. It is a practical military structure, repaired rather than restored as a monument.',
    see: [
      'The brick wall and gate platform',
      'The relationship between wall and pavilion',
      'The old-city street pattern below',
      'Interpretation panels on the fortifications',
    ],
    facts: ['Ming-era fortification', 'Surviving section at Tianxin', 'Mostly dismantled in the 20th century'],
    visit: 'Combine with Tianxin Pavilion. The wall is outdoors and free to view; the pavilion may have separate opening arrangements.',
    related: ['tianxin-pavilion', 'jia-yi-residence', 'taiping-street'],
    image: imageFor('changsha-heritage'),
    gallery: ['changsha-pagoda', 'changsha-square', 'taiping-street'],
    imageNote: 'The photograph shows historic architecture in Changsha as context for the old city; it is not a photograph of the wall section itself.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'jia-yi-residence',
    name: 'Jia Yi’s Former Residence',
    chinese: '贾谊故居',
    pinyin: 'Jiǎ Yì Gùjū',
    category: 'heritage',
    coords: { lat: 28.1968, lon: 112.9667 },
    district: 'Tianxin District · Taiping Street',
    era: 'Han association · later reconstruction',
    tagline: 'A Han scholar’s house inside the old lane.',
    intro:
      'Jia Yi was a Western Han scholar and official who was exiled to Changsha. His former residence is remembered on Taiping Street, inside the old commercial quarter, as a small memorial complex rather than a preserved Han house.',
    history:
      'Jia Yi (c. 200–168 BCE) was a writer and statesman associated with the early Han court. After falling out of favour he was sent to Changsha as tutor to the king of Changsha. The site traditionally identified as his residence was rebuilt and restored over later centuries; the present buildings are not Han-era structures.',
    culture:
      'The residence connects Changsha to the literary and political culture of the early empire. It is also a reminder that the old city’s memory is layered: a Han association is commemorated in a much later building on a street that is now a food and shopping destination.',
    architecture:
      'The complex is small and courtyard-based, with timber columns, grey tiles and a garden. It is a reconstruction in the local historic idiom, not an archaeological house.',
    see: [
      'The courtyard and memorial hall',
      'Inscriptions and displays on Jia Yi',
      'The surrounding Taiping Street lanes',
      'The contrast between the memorial and the busy food street',
    ],
    facts: ['Jia Yi lived c. 200–168 BCE', 'On Taiping Street', 'Present buildings are later reconstructions'],
    visit: 'Enter from Taiping Street. The residence is small; combine it with a walk through the old lane and a stop at Fire God Palace.',
    related: ['taiping-street', 'fire-god-palace', 'pozi-street'],
    image: imageFor('taiping-street'),
    gallery: ['culture-lanterns', 'changsha-heritage', 'pozi-street'],
    imageNote: 'The photograph shows Taiping Street, where the residence is located; it is not a photograph of the residence interior.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'kaifu-temple',
    name: 'Kaifu Temple',
    chinese: '开福寺',
    pinyin: 'Kāifú Sì',
    category: 'heritage',
    coords: { lat: 28.2277, lon: 112.9786 },
    district: 'Kaifu District · north of the old centre',
    era: 'Founded in the Five Dynasties period',
    tagline: 'A working Buddhist temple in the northern city.',
    intro:
      'Kaifu Temple is one of Changsha’s oldest Buddhist foundations, traditionally dated to the Five Dynasties period. It remains an active religious site with halls, courtyards and a community of worshippers, not only a heritage exhibit.',
    history:
      'The temple was founded in the tenth century and rebuilt many times. It survived the destruction of the 1938 fire in part and has been restored in the modern period. Its name is also carried by the surrounding Kaifu District.',
    culture:
      'Kaifu is a place of daily devotion: incense, chanting, vegetarian food and festival observance. For visitors it offers a quieter, more local religious experience than the museum circuit.',
    architecture:
      'The temple follows a traditional axial arrangement of gate, courtyard, main hall and subsidiary halls. Timber frames, grey tiles, red columns and stone paving create a sequence of enclosed spaces.',
    see: [
      'The main hall and courtyard sequence',
      'Incense burners and devotional activity',
      'Vegetarian food in the temple area',
      'The quieter northern streets around the temple',
    ],
    facts: ['Founded in the Five Dynasties period', 'Active Buddhist temple', 'In Kaifu District'],
    visit: 'Take a taxi or bus north of the old centre. Dress respectfully and avoid photographing worshippers without permission.',
    related: ['hunan-museum', 'tianxin-pavilion', 'xiangjiang-river'],
    image: imageFor('changsha-heritage'),
    gallery: ['yuelu-temple', 'culture-tea', 'changsha-heritage'],
    imageNote: 'The photograph shows historic temple architecture in Changsha; it is not verified as Kaifu Temple specifically.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'taiping-street',
    name: 'Taiping Street',
    chinese: '太平街',
    pinyin: 'Tàipíng Jiē',
    category: 'old-city',
    coords: { lat: 28.1970646, lon: 112.9662645 },
    district: 'Tianxin District · old city',
    era: 'Historic commercial lane',
    tagline: 'A preserved lane of old shops and new energy.',
    intro:
      'Taiping Street is a narrow pedestrian lane just south of Wuyi Square. It preserves the scale and street pattern of the old commercial city, with low shopfronts, courtyards and a dense mix of food, tea and small retail.',
    history:
      'The street formed part of the historic core inside Changsha’s city wall. It survived the 1938 fire in part and was later protected as a historical and cultural block. The area around it includes Jia Yi’s former residence and a network of alleys that once served the river port.',
    culture:
      'Taiping is where heritage and everyday commerce meet. Locals come for snacks, tea and shopping; visitors come for the atmosphere. It is best experienced slowly, in the late afternoon and evening, when the lane fills with light and noise.',
    architecture:
      'The street is lined with two-storey shopfronts, timber shutters, grey-tiled roofs and narrow frontages. Many buildings are restored or reconstructed in the traditional idiom; the value lies in the urban pattern as much as in individual structures.',
    see: [
      'The narrow shopfront rhythm',
      'Jia Yi’s former residence',
      'Tea shops and snack stalls',
      'Side alleys and courtyard entrances',
    ],
    facts: ['Historic pedestrian block', 'Near Jia Yi’s former residence', 'South of Wuyi Square'],
    visit: 'Walk south from Wuyi Square along Huangxing Road, then turn into Taiping Street. Go in the late afternoon or evening and allow time to wander.',
    related: ['jia-yi-residence', 'fire-god-palace', 'pozi-street'],
    image: imageFor('taiping-street'),
    gallery: ['culture-lanterns', 'changsha-heritage', 'pozi-street'],
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'pozi-street',
    name: 'Pozi Street',
    chinese: '坡子街',
    pinyin: 'Pōzǐ Jiē',
    category: 'old-city',
    coords: { lat: 28.1948, lon: 112.9706 },
    district: 'Tianxin District · old city',
    era: 'Historic food street',
    tagline: 'The old city’s late-night table.',
    intro:
      'Pozi Street is a food street in the historic core, close to Wuyi Square and Fire God Palace. It is associated with Changsha’s snack culture: stinky tofu, rice noodles, fried rice cakes and the city’s habit of eating late.',
    history:
      'The street belonged to the commercial quarter inside the old city and developed as a food destination in the modern period. Its proximity to Fire God Palace and the river port made it part of a dense network of markets, teahouses and restaurants.',
    culture:
      'Pozi is less about individual monuments than about the rhythm of the street: queues, woks, paper bowls, shared tables and noise. It is one of the best places to see how Changsha socialises around food.',
    architecture:
      'The street is a tight commercial corridor with shopfronts, signage, open kitchens and upper-floor windows. Historic fabric is mixed with modern renovation; the visual character comes from density and light rather than a single building.',
    see: [
      'Open kitchens and snack stalls',
      'Stinky tofu and rice-noodle shops',
      'Fire God Palace at the edge of the street',
      'The evening crowd and neon signage',
    ],
    facts: ['Food street in the old city', 'Near Wuyi Square', 'Close to Fire God Palace'],
    visit: 'Come hungry and late. Portions are small; share several dishes. Expect queues at the best-known stalls.',
    related: ['fire-god-palace', 'taiping-street', 'wuyi-square'],
    image: imageFor('culture-lanterns'),
    gallery: ['taiping-street', 'changsha-square', 'food-stinky-tofu'],
    imageNote: 'The photograph shows a lantern-lit historic lane as atmosphere; it is not a verified photograph of Pozi Street.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'fire-god-palace',
    name: 'Fire God Palace',
    chinese: '火宫殿',
    pinyin: 'Huǒgōng Diàn',
    category: 'old-city',
    coords: { lat: 28.1944, lon: 112.9708 },
    district: 'Tianxin District · Pozi Street',
    era: 'Temple founded in the Ming period',
    tagline: 'A temple, a kitchen and a Changsha institution.',
    intro:
      'Fire God Palace is a temple complex and famous food destination on Pozi Street. It combines a working shrine to the Fire God with a restaurant tradition known for Changsha snacks, especially stinky tofu.',
    history:
      'The temple was founded in the Ming period and rebuilt after the 1938 fire. It became a well-known food venue in the twentieth century, and the Huogongdian brand now operates beyond the original site. The complex remains a temple as well as a restaurant.',
    culture:
      'Fire God Palace is a compact expression of Changsha culture: worship, snack food and social life in one courtyard. The association with stinky tofu is part of local identity, not merely a marketing story.',
    architecture:
      'The complex is arranged around courtyards with temple halls, opera stages and restaurant buildings. Red columns, grey tiles, lanterns and open courtyards create a festive, busy atmosphere.',
    see: [
      'The temple halls and courtyard',
      'The snack hall and open kitchens',
      'Stinky tofu and other Changsha snacks',
      'The evening crowd around Pozi Street',
    ],
    facts: ['Ming-period temple foundation', 'Rebuilt after 1938', 'Famous for Changsha snacks'],
    visit: 'Go for an early dinner or a late snack. The site is busy; the snack hall is more casual than the temple courtyards.',
    related: ['pozi-street', 'taiping-street', 'wuyi-square'],
    image: imageFor('changsha-heritage'),
    gallery: ['culture-lanterns', 'food-stinky-tofu', 'pozi-street'],
    imageNote: 'The photograph shows historic architecture in Changsha as context; it is not verified as Fire God Palace.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'huangxing-road',
    name: 'Huangxing Road Pedestrian Street',
    chinese: '黄兴路步行街',
    pinyin: 'Huángxīng Lù Bùxíng Jiē',
    category: 'old-city',
    coords: { lat: 28.1939, lon: 112.9727 },
    district: 'Furong District · city centre',
    era: 'Modern pedestrian retail street',
    tagline: 'The city’s busiest shopping corridor.',
    intro:
      'Huangxing Road is the main pedestrian shopping street in central Changsha, running south from Wuyi Square toward the old city. It is named after Huang Xing, the revolutionary leader and Changsha native.',
    history:
      'The street developed as a commercial axis in the twentieth century and was converted into a pedestrian corridor as part of the city’s modern retail expansion. It connects Wuyi Square, Taiping Street, Pozi Street and the IFS complex.',
    culture:
      'Huangxing is youth culture and consumer culture in public: fashion, street food, buskers, pop-up events and crowds that stay out late. It is also the easiest place to feel the density of modern Changsha.',
    architecture:
      'The street is defined by continuous retail frontage, large shopping centres, LED screens and a pedestrian-only surface. Historic buildings are interspersed but the dominant character is commercial modern.',
    see: [
      'The pedestrian retail corridor',
      'Street food and snack shops',
      'The IFS towers at the northern end',
      'Evening crowds and street performances',
    ],
    facts: ['Central pedestrian shopping street', 'Named after Huang Xing', 'Connects Wuyi Square and the old city'],
    visit: 'Start at Wuyi Square and walk south. It is most alive after dark; keep an eye on your belongings in the crowd.',
    related: ['wuyi-square', 'changsha-ifs', 'taiping-street'],
    image: imageFor('changsha-square'),
    gallery: ['changsha-buildings', 'changsha-skyline', 'wuyi-square'],
    imageNote: 'The photograph shows a public square in Changsha, not Huangxing Road itself.',
    sources: ['hunan-culture', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'wuyi-square',
    name: 'Wuyi Square',
    chinese: '五一广场',
    pinyin: 'Wǔyī Guǎngchǎng',
    category: 'old-city',
    coords: { lat: 28.199937, lon: 112.9717777 },
    district: 'Furong District · city centre',
    era: 'Modern civic centre',
    tagline: 'The busy heart of downtown Changsha.',
    intro:
      'Wuyi Square is the central public square and commercial district of Changsha. Its name refers to Labour Day (1 May). It is the point where the metro interchange, the shopping streets and the old-city lanes meet.',
    history:
      'The area developed into the city’s main retail and transport node during the twentieth century. The square and the surrounding streets were rebuilt and redeveloped repeatedly, most recently around the metro interchange and the IFS complex.',
    culture:
      'Wuyi is a meeting point: commuters, shoppers, students and visitors pass through at all hours. The square is less a single sight than a node that connects the historic and modern city.',
    architecture:
      'The square is surrounded by department stores, office towers and the IFS complex. Underground, the metro interchange connects Lines 1 and 2; above ground, pedestrian flows and retail frontage dominate.',
    see: [
      'The metro interchange and underground retail',
      'The surrounding shopping centres',
      'The walk to Huangxing Road and Taiping Street',
      'The IFS towers from the square',
    ],
    facts: ['Metro Lines 1 & 2 interchange', 'Beside Huangxing Road', 'Central retail district'],
    visit: 'Use it as a transport hub and orientation point. Most of the old-city and modern-centre sights are within walking distance.',
    related: ['huangxing-road', 'changsha-ifs', 'taiping-street'],
    image: imageFor('wuyi-square'),
    gallery: ['changsha-square', 'changsha-buildings', 'changsha-skyline'],
    sources: ['hunan-gov', 'osm', 'changsha-metro'],
  },
  {
    ...base,
    id: 'changsha-ifs',
    name: 'Changsha IFS',
    chinese: '长沙国金中心',
    pinyin: 'Chángshā Guójīn Zhōngxīn',
    category: 'old-city',
    coords: { lat: 28.1953571, lon: 112.9735231 },
    district: 'Furong District · Jiefang West Road',
    era: 'Completed 2018',
    tagline: 'A glass landmark of the modern centre.',
    intro:
      'Changsha IFS is a two-tower supertall complex beside Wuyi Square. Tower T1 is 452.1 metres tall and Tower T2 is 308 metres. It is the most conspicuous piece of contemporary architecture in the city centre.',
    history:
      'The complex was developed as a mixed-use retail, office and hotel project and opened in 2018. T1 was the tallest building in Central China when completed and remains the defining element of the modern Changsha skyline.',
    culture:
      'IFS represents the consumer-facing, international image of contemporary Changsha. Its podium and plaza are a meeting point; the towers are a backdrop for photographs and a marker for orientation in the centre.',
    architecture:
      'The towers are glass-clad with vertical fins and a tapered crown. The podium contains retail and connects to the surrounding streets; the composition is best read from a distance, where the two towers frame the old city.',
    see: [
      'The two towers from Wuyi Square',
      'The podium and plaza at street level',
      'The skyline from the Xiang River or Yuelu Mountain',
      'The contrast with Taiping Street and the old lanes',
    ],
    facts: ['T1: 452.1 m', 'T2: 308 m', 'Opened 2018'],
    visit: 'Walk from Wuyi Square metro station. The podium is publicly accessible; upper floors are private. The best views are from outside, not from the towers.',
    related: ['wuyi-square', 'huangxing-road', 'meixi-lake'],
    image: imageFor('changsha-ifs'),
    gallery: ['changsha-buildings', 'changsha-skyline', 'changsha-dusk'],
    sources: ['hunan-gov', 'osm', 'wikipedia-changsha'],
  },
  {
    ...base,
    id: 'hunan-university',
    name: 'Hunan University',
    chinese: '湖南大学',
    pinyin: 'Húnán Dàxué',
    category: 'education',
    coords: { lat: 28.1797, lon: 112.9436 },
    district: 'Yuelu District · foot of Yuelu Mountain',
    era: 'Founded 1926 · lineage from 976',
    tagline: 'A modern university with a thousand-year lineage.',
    intro:
      'Hunan University is a major research university at the foot of Yuelu Mountain. It is one of China’s Double First-Class universities and traces its institutional lineage to Yuelu Academy, founded in 976.',
    history:
      'The modern university was founded in 1926, building on the educational tradition of Yuelu Academy. It developed into a comprehensive university with strengths in engineering, architecture, economics and the humanities. The campus is integrated with the academy and the mountain landscape.',
    culture:
      'Hunan University’s identity is shaped by the academy next door: the idea that a university is a place of moral as well as technical formation. The campus is open to the mountain and the river, and students use both as everyday space.',
    architecture:
      'The campus mixes early twentieth-century academic buildings, later modernist structures and the historic academy complex. The most distinctive quality is the landscape: buildings step up the slope and open toward the river.',
    see: [
      'The historic academy complex',
      'The campus axis toward the river',
      'Yuelu Mountain trails from the campus edge',
      'Student life around the university district',
    ],
    facts: ['Founded 1926', 'Double First-Class university', 'Lineage from Yuelu Academy (976)'],
    visit: 'The campus is a working university; visit the academy as a heritage site and respect teaching areas. The mountain entrances are nearby.',
    related: ['yuelu-academy', 'yuelu-academy-learning', 'yuelu-mountain'],
    image: imageFor('yuelu-hills'),
    gallery: ['yuelu-academy', 'yuelu-temple', 'yuelu-mountain'],
    imageNote: 'The photograph shows the Yuelu Mountain and university district; it is not a photograph of a specific campus building.',
    sources: ['hunan-university', 'yuelu-academy', 'osm'],
  },
  {
    ...base,
    id: 'central-south-university',
    name: 'Central South University',
    chinese: '中南大学',
    pinyin: 'Zhōngnán Dàxué',
    category: 'education',
    coords: { lat: 28.1556, lon: 112.9289 },
    district: 'Yuelu District · south of the city centre',
    era: 'Formed 2000 · roots in 1903',
    tagline: 'Engineering, medicine and a vast campus city.',
    intro:
      'Central South University is one of Changsha’s largest universities, formed in 2000 by the merger of three institutions. It is a Double First-Class university known for engineering, materials science and medicine, including the Xiangya medical tradition.',
    history:
      'The university was created in 2000 from the merger of Hunan Medical University, Changsha Railway University and Central South University of Technology. Its medical lineage includes Xiangya, founded in 1914, one of China’s earliest modern medical schools.',
    culture:
      'CSU is a campus city within the city: hospitals, laboratories, dormitories and its own transport rhythms. It represents the research and medical capacity that underpins Changsha’s knowledge economy.',
    architecture:
      'The campuses mix large teaching buildings, laboratories, hospitals and student housing across several sites. The architecture is functional and modern rather than historic; the scale is the point.',
    see: [
      'The main campus and library area',
      'Xiangya hospital and medical campus',
      'Student streets and canteens',
      'The scale of the university as an urban district',
    ],
    facts: ['Formed in 2000', 'Double First-Class university', 'Home of the Xiangya medical tradition'],
    visit: 'This is a working university, not a tourist site. Visit only public areas and avoid hospital zones unless you have business there.',
    related: ['hunan-university', 'yuelu-academy', 'meixi-lake'],
    image: imageFor('changsha-buildings'),
    gallery: ['changsha-skyline', 'changsha-square', 'yuelu-hills'],
    imageNote: 'The photograph shows the Changsha cityscape as context for the university district; it is not a campus photograph.',
    sources: ['csu', 'osm', 'changsha-statistics'],
  },
  {
    ...base,
    id: 'yuelu-academy-learning',
    name: 'Yuelu Academy · The Living Classroom',
    chinese: '岳麓书院 · 千年学府',
    pinyin: 'Yuèlù Shūyuàn · Huódé Kètáng',
    category: 'education',
    coords: { lat: 28.1839, lon: 112.9356 },
    district: 'Yuelu District · Hunan University',
    era: '976 CE to the present',
    tagline: 'A heritage site that is still a school.',
    intro:
      'Yuelu Academy is not only a monument. It is a working educational institution within Hunan University, and its long continuity is the most important thing about it: a classroom founded in 976 that still shapes a modern campus.',
    history:
      'From its foundation in 976 through the Neo-Confucian lectures of Zhu Xi in the twelfth century, the academy combined teaching, scholarship and ritual. In 1903 it became Hunan High School, and its lineage continued into Hunan University. Conservation and university use now coexist on the same site.',
    culture:
      'The academy’s culture is built on the Confucian idea that learning is a practice of character. Inscriptions, courtyards and the sequence of halls are designed to make that idea spatial. For students today it is both a symbol and a place to walk through.',
    architecture:
      'The teaching spaces are arranged in courtyards along a central axis. The lecture hall is open and austere; the book tower is taller and more protected. Timber, grey tile and stone dominate, with calligraphy as the main ornament.',
    see: [
      'The lecture hall as a teaching space',
      'The imperial book tower',
      'Inscriptions and calligraphy',
      'The transition from academy to modern campus',
    ],
    facts: ['Founded 976 CE', 'Active part of Hunan University', 'Major Neo-Confucian centre'],
    visit: 'Visit as part of the Yuelu Academy / Hunan University walk. The site is active; keep quiet in teaching and ceremonial areas.',
    related: ['yuelu-academy', 'hunan-university', 'yuelu-mountain'],
    image: imageFor('yuelu-academy'),
    gallery: ['yuelu-hills', 'yuelu-temple', 'yuelu-mountain'],
    sources: ['yuelu-academy', 'hunan-university', 'wikipedia-yuelu'],
  },
]

export const ATLAS_BY_ID = Object.fromEntries(ATTRACTIONS.map((item) => [item.id, item]))

export function getAttraction(id) {
  return ATLAS_BY_ID[id] || null
}

export function attractionsByCategory(category) {
  return category === 'all' ? ATTRACTIONS : ATTRACTIONS.filter((item) => item.category === category)
}

export function searchAttractions(query) {
  const q = query.trim().toLowerCase()
  if (!q) return ATTRACTIONS
  return ATTRACTIONS.filter((item) => {
    const haystack = [
      item.name,
      item.chinese,
      item.pinyin,
      item.tagline,
      item.intro,
      item.district,
      item.category,
    ].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}
