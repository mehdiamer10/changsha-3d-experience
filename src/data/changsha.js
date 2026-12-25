import { assetUrl } from '../utils/assetUrl.js'

// Factual content for CHANGSHA 3D EXPERIENCE.
// All statistics are sourced; see SOURCES at the bottom of this file.
// Artistic reconstructions and fictional concepts are labelled in the UI.

export const CITY = {
  name: 'Changsha',
  chinese: '长沙',
  lat: 28.2282,
  lon: 112.9388,
  label: '28°13′41″N 112°56′20″E',
  province: 'Hunan Province, China',
  river: 'Xiang River',
  motto: 'Care about the world, dare to be pioneers',
  mottoChinese: '心忧天下，敢为人先',
  nickname: 'Star City · 星城',
}

export const LANDMARKS = [
  {
    id: 'orange-isle',
    name: 'Orange Isle',
    chinese: '橘子洲',
    image: assetUrl('/assets/landmarks/orange-isle.jpg'),
    credit: 'https://commons.wikimedia.org/wiki/File:Orange_Isle,_Changsha_8.jpg',
    lat: 28.184121,
    lon: 112.96129,
    district: 'Yuelu District · Xiang River',
    period: 'Historic river island',
    tagline: 'A long sandbar where poetry meets the river.',
    history:
      'Orange Isle is a natural island in the Xiang River, about 5 km long and 40–140 m wide, with an area of roughly 370,900 m². It takes its name from the orange groves once cultivated here. The island became nationally known through Mao Zedong’s 1925 poem “Qinyuanchun · Changsha”.',
    culture:
      'Today the island is a major scenic area with a riverside promenade and the monumental Youth Mao sculpture. It is a favourite place for walking, photography and firework viewing over the Xiang River.',
    visit:
      'Take the metro to Orange Isle station and use the island shuttle. The riverside walk is flat and accessible; allow extra time for the sculpture at the southern tip.',
    facts: ['≈ 5 km long', '370,900 m²', 'National 5A scenic area'],
    shape: 'island',
  },
  {
    id: 'yuelu-mountain',
    name: 'Yuelu Mountain',
    chinese: '岳麓山',
    image: assetUrl('/assets/landmarks/yuelu-mountain.jpg'),
    credit: 'https://commons.wikimedia.org/wiki/File:Changsha_Yuelu_20230723.jpg',
    lat: 28.19472222,
    lon: 112.94333333,
    district: 'Yuelu District · west bank of the Xiang',
    period: 'Ancient mountain park',
    tagline: 'The green ridge overlooking the city.',
    history:
      'Yuelu Mountain rises on the west bank of the Xiang River. Its main peak, Yunlu Peak, is about 300 m above sea level. The mountain has been a place of scholarship, temples and poetry for centuries, and is closely linked with Yuelu Academy at its eastern foot.',
    culture:
      'Local residents use the mountain for hiking and morning exercise. Autumn visits are popular when the maple and ginkgo trees change colour. The photograph here is a real night panorama of Changsha taken from the mountain.',
    visit:
      'Enter from the Hunan University gate or the southern entrance. The climb to Yunlu Peak takes about an hour at a relaxed pace.',
    facts: ['Yunlu Peak ≈ 300 m', 'West bank of Xiang River', 'Adjacent to Yuelu Academy'],
    shape: 'mountain',
  },
  {
    id: 'yuelu-academy',
    name: 'Yuelu Academy',
    chinese: '岳麓书院',
    image: assetUrl('/assets/landmarks/yuelu-academy.jpg'),
    credit:
      'https://commons.wikimedia.org/wiki/File:Yuelu_Academy_10839-Changsha_(48757244728).jpg',
    lat: 28.18388889,
    lon: 112.93555556,
    district: 'Yuelu District · foot of Yuelu Mountain',
    period: 'Founded 976 CE',
    tagline: 'A thousand-year classroom still in use.',
    history:
      'Founded in 976 during the Northern Song dynasty, Yuelu Academy is counted among the great classical academies of China. The philosopher Zhu Xi taught here after its 1165 rebuilding. The academy became Hunan High School in 1903; modern Hunan University continues its lineage.',
    culture:
      'Its lecture hall, imperial book tower and courtyard architecture express the Confucian tradition of learning. The academy remains an active part of Hunan University as well as a major historic site.',
    visit:
      'The academy is at the eastern foot of Yuelu Mountain, next to Hunan University. Combine it with a mountain walk; check opening hours before visiting.',
    facts: ['Founded 976 CE', 'One of China’s four great academies', 'Part of Hunan University today'],
    shape: 'gate',
  },
  {
    id: 'hunan-museum',
    name: 'Hunan Museum',
    chinese: '湖南博物院 / 湖南省博物馆',
    image: assetUrl('/assets/landmarks/hunan-museum.jpg'),
    credit:
      'https://commons.wikimedia.org/wiki/File:Entrance_of_Hunan_Museum,_2018-09-28.jpg',
    lat: 28.21526,
    lon: 112.98784,
    district: 'Kaifu District · Dongfeng Road',
    period: 'Founded 1951 · reopened 2017',
    tagline: 'Home of the Mawangdui discoveries.',
    history:
      'Institution founded in 1951 and formally established in 1956. Its Mawangdui Han tomb gallery opened in 1974 after the excavation of the tombs near Changsha. A new exhibition building opened in 2003, and the museum reopened in 2017 after a major expansion. The institution used the name 湖南博物院 from 2022 and is again named 湖南省博物馆 as of 2025.',
    culture:
      'The Mawangdui collection is internationally significant: the tombs preserved textiles, lacquerware and early manuscripts, including copies of the Tao Te Ching. The museum is a first-class national museum.',
    visit:
      'Located on Dongfeng Road in Kaifu District. Timed entry is commonly required, so reserve a slot in advance and allow at least two hours.',
    facts: ['Mawangdui Han tombs', 'Established 1951', 'National first-class museum'],
    shape: 'museum',
  },
  {
    id: 'taiping-street',
    name: 'Taiping Street',
    chinese: '太平街',
    image: assetUrl('/assets/landmarks/taiping.jpg'),
    credit: 'https://commons.wikimedia.org/wiki/File:Taiping_Street,_Changsha.jpg',
    lat: 28.1970646,
    lon: 112.9662645,
    district: 'Tianxin District · old city',
    period: 'Historic commercial lane',
    tagline: 'A preserved lane of old shops and new energy.',
    history:
      'Taiping Street is a pedestrian historic district just south of Wuyi Square. It retains the narrow street pattern of old Changsha and sits within a protected historical and cultural block. The former residence of the Han scholar Jia Yi is nearby.',
    culture:
      'The street mixes restored courtyard houses with tea shops, small restaurants and street food. It is a good place to observe everyday Changsha life rather than a single monument.',
    visit:
      'Walk south from Wuyi Square along Huangxing Road. The lane is compact and best explored on foot in the late afternoon or evening.',
    facts: ['Historic pedestrian block', 'Near Jia Yi’s former residence', 'South of Wuyi Square'],
    shape: 'street',
  },
  {
    id: 'wuyi-square',
    name: 'Wuyi Square',
    chinese: '五一广场',
    image: assetUrl('/assets/landmarks/wuyi-square.jpg'),
    credit: 'https://commons.wikimedia.org/wiki/File:%E9%95%BF%E6%B2%99%E4%BA%94%E4%B8%80%E5%B9%BF%E5%9C%BA.jpg',
    lat: 28.199937,
    lon: 112.9717777,
    district: 'Furong District · city centre',
    period: 'Modern civic centre',
    tagline: 'The busy heart of downtown Changsha.',
    history:
      'Wuyi Square is the central public square and commercial district of Changsha. Its name refers to Labour Day (1 May). The area developed into the city’s main retail and transport node during the twentieth century.',
    culture:
      'The square connects to Huangxing Road pedestrian street and to the Wuyi Square metro interchange, one of the busiest in the city. Surrounding malls, street food and evening crowds make it a reference point for modern urban life.',
    visit:
      'Reach it via Metro Lines 1 and 2. Use the square as a starting point for Taiping Street and the riverfront.',
    facts: ['Metro Lines 1 & 2 interchange', 'Beside Huangxing Road', 'Central retail district'],
    shape: 'tower',
  },
  {
    id: 'changsha-ifs',
    name: 'Changsha IFS',
    chinese: '长沙国金中心',
    image: assetUrl('/assets/landmarks/changsha-ifs.jpg'),
    credit: 'https://commons.wikimedia.org/wiki/File:Changsha_IFS_2021.jpg',
    lat: 28.1953571,
    lon: 112.9735231,
    district: 'Furong District · Jiefang West Road',
    period: '21st-century skyscraper complex',
    tagline: 'A glass landmark of the modern centre.',
    history:
      'Changsha IFS is a two-tower supertall complex beside Wuyi Square. Tower T1 is 452.1 m tall and Tower T2 is 308 m. T1 was the tallest building in Central China when completed, and the complex is a defining feature of the modern Changsha skyline.',
    culture:
      'The towers contain offices, retail and hotel space. Together with the surrounding malls and metro interchange, they form the densest commercial district in the city centre.',
    visit:
      'The IFS is a short walk from Wuyi Square station. The podium and surrounding streets are the best ground-level viewpoints; the upper floors are privately operated.',
    facts: ['T1: 452.1 m', 'T2: 308 m', 'Beside Wuyi Square'],
    shape: 'tower',
  },
]

export const STATS = [
  { value: 10.047914, decimals: 3, suffix: 'M', label: 'Residents', detail: '2020 national census', note: '10,047,914 people' },
  { value: 11819, decimals: 0, suffix: ' km²', label: 'Municipal area', detail: 'Prefecture-level city', note: '11,819 km²' },
  { value: 2400, decimals: 0, suffix: '+', label: 'Years of urban history', detail: 'Documented city building', note: 'More than 2,400 years' },
  { value: 62, decimals: 0, suffix: '', label: 'Higher-education institutions', detail: 'As of 2025', note: '62 institutions' },
]

export const TIMELINE = [
  { year: '976', title: 'Yuelu Academy founded', text: 'A classical academy is established at the foot of Yuelu Mountain.' },
  { year: '907–951', title: 'Capital of Southern Chu', text: 'Changsha serves as the capital of the Southern Chu kingdom.' },
  { year: '1165', title: 'Zhu Xi teaches', text: 'The rebuilt academy becomes a centre of Neo-Confucian thought.' },
  { year: '1938', title: 'Wenxi Fire', text: 'A devastating fire destroys much of the old city during wartime.' },
  { year: '1970s', title: 'Mawangdui excavated', text: 'Han dynasty tombs reveal exceptionally preserved artefacts and texts.' },
  { year: '2015', title: 'Xiangjiang New Area', text: 'Central China’s first state-level new area is established here.' },
]

export const SECTIONS = [
  {
    id: 'introduction',
    number: '01',
    title: 'Introduction & Geography',
    chinese: '地理与概况',
    lead: 'Capital of Hunan, built along the lower Xiang River.',
    paragraphs: [
      'Changsha is the capital of Hunan Province in south-central China. The municipal government sits at approximately 28.2282° N, 112.9388° E. The city stretches across 11,819 km² and had 10,047,914 residents in the 2020 national census.',
      'The Xiang River runs through the city from south to north. Yuelu Mountain rises on its west bank, while the main urban centre developed on the east bank. Changsha forms the core of the Changzhutan metropolitan region with Zhuzhou and Xiangtan.',
    ],
    highlights: ['Hunan provincial capital', 'Lower reaches of the Xiang River', '28.2282° N · 112.9388° E'],
  },
  {
    id: 'history',
    number: '02',
    title: 'History of Changsha',
    chinese: '历史',
    lead: 'More than 2,400 years of continuous urban history.',
    paragraphs: [
      'The name “Changsha” appears as early as the pre-Qin era. A Changsha commandery was established under the Qin dynasty, and a Changsha kingdom under the Western Han. The Mawangdui tombs, built between 186 and 165 BCE, are among the most important archaeological discoveries in China.',
      'During the Tang dynasty, local kilns produced early underglaze porcelain for export. In the Song dynasty Yuelu Academy was founded. Changsha was also the capital of Southern Chu and, in the late Qing period, a major rice and tea trading city. Wartime fire and the three Battles of Changsha in 1939–1942 caused severe damage; the city was rebuilt in the decades that followed.',
    ],
    highlights: ['Qin commandery · Han kingdom', 'Tang dynasty export porcelain', 'Rebuilt after the 1938 Wenxi Fire'],
  },
  {
    id: 'culture',
    number: '03',
    title: 'Culture & Traditions',
    chinese: '文化与传统',
    lead: 'A local dialect, a bold motto and a strong media identity.',
    paragraphs: [
      'People in central Changsha speak Changshanese, a variety of Xiang Chinese, while Mandarin is widely used. The city motto is “心忧天下，敢为人先” — care about the world, dare to be pioneers. Changsha is nicknamed the “Star City”.',
      'Hunan flower-drum opera and local storytelling are part of the performing tradition. In 2012 Changsha became the first city in China to be named a UNESCO City of Media Arts, and the Hunan Broadcasting System is one of the country’s most influential provincial broadcasters.',
    ],
    highlights: ['Xiang Chinese / Changsha dialect', 'UNESCO City of Media Arts', 'Hunan flower-drum opera'],
  },
  {
    id: 'food',
    number: '04',
    title: 'Famous Local Food',
    chinese: '美食',
    lead: 'Hunan cuisine is known for heat, smoke and strong flavours.',
    paragraphs: [
      'Changsha is a good place to taste Hunan cuisine, one of China’s eight major regional culinary traditions. Chilli, smoked ingredients and pickled vegetables are common. Night markets and small neighbourhood restaurants are part of the city’s food culture.',
      'Well-known local items include stinky tofu, sugar-oil rice cakes (tangyou baba), rice noodles, steamed fish head with chopped chilli, and spicy crayfish in season. These are regional specialities rather than standardized “official dishes”.',
    ],
    highlights: ['Stinky tofu · 臭豆腐', 'Sugar-oil rice cakes · 糖油粑粑', 'Rice noodles · 米粉'],
  },
  {
    id: 'tourism',
    number: '05',
    title: 'Tourism & Landmarks',
    chinese: '旅游与地标',
    lead: 'History, river scenery and city life within one metro network.',
    paragraphs: [
      'Changsha is one of China’s National Famous Historical and Cultural Cities. The classic route combines Yuelu Mountain, Yuelu Academy and Orange Isle on the west side of the river with the Hunan Museum, Taiping Street and Wuyi Square in the urban core.',
      'The seven landmarks in the Explorer section use real coordinates. The primary Cesium view renders real terrain, imagery and streamed building geometry; the separate 2050 mode is explicitly fictional artwork.',
    ],
    highlights: ['Seven landmarks in the explorer', 'Real coordinates · schematic map', '3D models are artistic reconstructions'],
  },
  {
    id: 'education',
    number: '06',
    title: 'Education & Universities',
    chinese: '教育与高校',
    lead: 'A dense university and research base.',
    paragraphs: [
      'As of 2025 Changsha has 62 institutions of higher education, ranking eighth among Chinese cities. Four are Double First-Class universities: Hunan University, National University of Defense Technology, Central South University and Hunan Normal University.',
      'The city is associated with super hybrid rice research, the Tianhe-1 supercomputer and China’s first laser 3D printer. Yuelu Academy provides a direct link between classical scholarship and the modern university system.',
    ],
    highlights: ['62 institutions (2025)', '4 Double First-Class universities', 'Tianhe-1 supercomputer'],
  },
  {
    id: 'economy',
    number: '07',
    title: 'Economy & Technology',
    chinese: '经济与科技',
    lead: 'Manufacturing strength and a growing digital sector.',
    paragraphs: [
      'Changsha is known as a centre for construction machinery, with major companies such as Sany and Zoomlion based here. Other important sectors include new materials, automobiles, electronics, home appliances and biomedicine.',
      'The Xiangjiang New Area, established in 2015, was the first state-level new area in Central China. By 2023 more than 180 Global 500 companies had established branches in the city. GaWC classifies Changsha as a Beta- global city.',
    ],
    highlights: ['Construction machinery cluster', 'Xiangjiang New Area · 2015', '180+ Global 500 branches (2023)'],
  },
  {
    id: 'transport',
    number: '08',
    title: 'Transportation',
    chinese: '交通',
    lead: 'A national comprehensive transport hub.',
    paragraphs: [
      'Changsha is designated a National Comprehensive Transportation Hub. Changsha South railway station connects the city to the Beijing–Guangzhou and Shanghai–Kunming high-speed rail corridors. Changsha Huanghua International Airport serves domestic and international routes.',
      'The Changsha Metro provides urban rail connections, including the Wuyi Square interchange. A medium-low speed maglev line links the airport area with the city, described as China’s first domestic line of its kind.',
    ],
    highlights: ['High-speed rail hub', 'Huanghua International Airport', 'Metro + maglev connections'],
  },
  {
    id: 'daily-life',
    number: '09',
    title: 'Daily Life & Nightlife',
    chinese: '生活与夜生活',
    lead: 'River walks, tea shops and late-night streets.',
    paragraphs: [
      'Daily life in Changsha revolves around neighbourhood food shops, tea culture and public space along the Xiang River. Evenings are lively around Wuyi Square, Huangxing Road and Taiping Street, where pedestrians, street food and live music fill the streets.',
      'The city has a strong local identity: dialect, cuisine and sports culture are visible in everyday conversation. This section describes general patterns of urban life rather than measured behavioural statistics.',
    ],
    highlights: ['Xiang River waterfront', 'Huangxing Road pedestrian street', 'Late-night food culture'],
  },
  {
    id: 'future',
    number: '10',
    title: 'Changsha’s Future',
    chinese: '城市未来',
    lead: 'An expanding metropolitan region with sustainability questions.',
    paragraphs: [
      'Current urban policy emphasises the Changzhutan metropolitan region, advanced manufacturing, research commercialisation and improved public transport. The city’s role in the Yangtze River Economic Belt continues to shape investment and planning.',
      'No one can know the exact shape of Changsha in 2050. The “2050 Vision” section of this experience is an explicitly fictional AI-generated concept, not a forecast, proposal or official plan.',
    ],
    highlights: ['Changzhutan integration', 'Advanced manufacturing', 'Fictional 2050 concept clearly labelled'],
  },
]

export const QUIZ = [
  {
    question: 'Which river flows through Changsha?',
    options: ['Xiang River', 'Yangtze River', 'Pearl River', 'Yellow River'],
    answer: 0,
    explanation: 'The Xiang River runs through Changsha from south to north; Yuelu Mountain stands on its west bank.',
  },
  {
    question: 'Changsha is the capital of which Chinese province?',
    options: ['Jiangxi', 'Hubei', 'Hunan', 'Guizhou'],
    answer: 2,
    explanation: 'Changsha is the capital of Hunan Province.',
  },
  {
    question: 'In which year was Yuelu Academy founded?',
    options: ['618 CE', '976 CE', '1165 CE', '1903 CE'],
    answer: 1,
    explanation: 'Yuelu Academy was founded in 976 during the Northern Song dynasty.',
  },
  {
    question: 'What is the traditional nickname of Changsha?',
    options: ['River City', 'Star City', 'Mountain City', 'Porcelain City'],
    answer: 1,
    explanation: 'Changsha is nicknamed the Star City (星城).',
  },
  {
    question: 'Which museum is famous for the Mawangdui Han tomb collection?',
    options: ['Hunan Museum', 'National Museum of China', 'Sichuan Museum', 'Guangdong Museum'],
    answer: 0,
    explanation: 'The Mawangdui discoveries are held by the Hunan museum institution on Dongfeng Road.',
  },
  {
    question: 'Which of these is a well-known Changsha street snack?',
    options: ['Peking duck', 'Stinky tofu', 'Xiaolongbao', 'Lama noodles'],
    answer: 1,
    explanation: 'Stinky tofu (臭豆腐) is a famous local snack in Changsha.',
  },
]

export const AI_KNOWLEDGE = [
  {
    id: 'overview',
    keywords: ['changsha', 'overview', 'introduce', 'about the city', 'capital', 'where'],
    answer:
      'Changsha is the capital of Hunan Province in south-central China, on the lower Xiang River. The 2020 census recorded 10,047,914 residents, and the municipality covers 11,819 km². Its centre is around 28.23° N, 112.94° E.',
  },
  {
    id: 'river',
    keywords: ['river', 'xiang', 'geography', 'location', 'mountain'],
    answer:
      'The Xiang River flows north through Changsha. Yuelu Mountain is on the west bank, and most of the modern urban centre is on the east bank. The city is part of the Changzhutan metropolitan region.',
  },
  {
    id: 'yuelu-academy',
    keywords: ['yuelu academy', 'academy', 'school', 'zhu xi', '976', 'education history'],
    answer:
      'Yuelu Academy was founded in 976 CE at the foot of Yuelu Mountain. It was one of China’s great classical academies; Zhu Xi taught there after the 1165 rebuilding. It became Hunan High School in 1903 and its lineage continues in Hunan University today.',
  },
  {
    id: 'orange-isle',
    keywords: ['orange isle', 'orange island', 'juzizhou', 'poem', 'mao'],
    answer:
      'Orange Isle (橘子洲) is a roughly 5 km long island in the Xiang River, about 370,900 m² in area. It is associated with Mao Zedong’s 1925 poem “Qinyuanchun · Changsha” and is now a major riverside scenic area.',
  },
  {
    id: 'museum',
    keywords: ['museum', 'mawangdui', 'han tomb', 'artefacts', 'artifacts'],
    answer:
      'The Hunan museum institution on Dongfeng Road was founded in 1951. Its Mawangdui galleries display finds from Han dynasty tombs excavated near Changsha, including preserved textiles and early manuscripts. It reopened after expansion in 2017.',
  },
  {
    id: 'history',
    keywords: ['history', 'dynasty', 'old', 'wenxi', 'fire', '1938', 'battle'],
    answer:
      'Changsha has more than 2,400 years of urban history. It was a Qin commandery and later a Han kingdom capital, a Tang export-porcelain centre, and the capital of Southern Chu. Much of the old city was destroyed in the 1938 Wenxi Fire and rebuilt later.',
  },
  {
    id: 'food',
    keywords: ['food', 'eat', 'dish', 'cuisine', 'spicy', 'snack'],
    answer:
      'Changsha food belongs to Hunan cuisine, known for chilli and strong flavours. Try stinky tofu, tangyou baba (sugar-oil rice cakes), rice noodles, steamed fish head with chopped chilli, and spicy crayfish in season.',
  },
  {
    id: 'stinky-tofu',
    keywords: ['stinky tofu', 'tofu', 'chou doufu'],
    answer:
      'Stinky tofu (臭豆腐) is one of Changsha’s signature snacks: deep-fried fermented tofu with a crisp shell and soft centre, usually served with chilli and pickled vegetables.',
  },
  {
    id: 'universities',
    keywords: ['university', 'universities', 'student', 'campus', 'hunan university', 'research'],
    answer:
      'As of 2025, Changsha has 62 higher-education institutions. Four are Double First-Class universities: Hunan University, National University of Defense Technology, Central South University and Hunan Normal University.',
  },
  {
    id: 'transport',
    keywords: ['metro', 'transport', 'train', 'airport', 'maglev', 'get around'],
    answer:
      'Changsha is a national comprehensive transport hub. Use the metro for the city centre, Changsha South for high-speed rail, and Huanghua International Airport for flights. A medium-low speed maglev line connects the airport area with the city.',
  },
  {
    id: 'culture',
    keywords: ['culture', 'dialect', 'language', 'tradition', 'opera', 'motto', 'nickname'],
    answer:
      'People in central Changsha speak a variety of Xiang Chinese. The city motto means “care about the world, dare to be pioneers”, and its nickname is Star City. Changsha was named a UNESCO City of Media Arts in 2012.',
  },
  {
    id: 'visit',
    keywords: ['visit', 'recommend', 'itinerary', 'places', 'see', 'tour'],
    answer:
      'A good first route: Yuelu Academy and Yuelu Mountain in the morning, Orange Isle in the afternoon, then Taiping Street and Wuyi Square in the evening. Add the Hunan Museum on a second day and reserve entry in advance.',
  },
  {
    id: 'ifs',
    keywords: ['ifs', 'skyscraper', 'tower', 'tallest', 'skyline', 'modern architecture'],
    answer:
      'Changsha IFS is a two-tower complex near Wuyi Square. Tower T1 is 452.1 m and Tower T2 is 308 m; T1 was the tallest building in Central China when completed. In the city world, its GLB-based model is an inspired reconstruction, not an exact architectural copy.',
  },
  {
    id: 'architecture',
    keywords: ['architecture', 'building', 'roof', 'lantern', 'wooden', 'traditional house', 'glass'],
    answer:
      'Historic Changsha used timber frames, curved tiled roofs, shopfronts and lanterns, as reconstructed in the Taiping Street block. Modern Changsha adds glass towers, LED edges and mixed-use podiums such as the IFS-inspired model. Both are artistic reconstructions built from GLB assets and procedural details.',
  },
  {
    id: 'development',
    keywords: ['development', 'urban', 'growth', 'evolution', 'old and new', 'compare'],
    answer:
      'The city world lets you compare three eras from the same viewpoint: a lantern-lit historic street, today’s glass skyline, and a clearly fictional 2050 concept. The comparison demonstrates how architecture, street width, lighting and public space change over time.',
  },
  {
    id: 'future',
    keywords: ['future', '2050', 'forecast', 'prediction', 'sustainability'],
    answer:
      'Planning emphasises the Changzhutan metropolitan region, advanced manufacturing, research and public transport. The 2050 image in this experience is an AI-generated fictional concept — it is not a forecast or official plan.',
  },
]

export const SOURCES = [
  { label: 'Changsha — Wikipedia', url: 'https://en.wikipedia.org/wiki/Changsha' },
  { label: 'Hunan 7th census bulletin — Hunan Statistics Bureau', url: 'http://tjj.hunan.gov.cn/hntj/wzzl/hnsdqcqgrkpc/qrptzgg/202105/t20210519_19050124.html' },
  { label: 'Hunan Government — Changsha City', url: 'https://www.enghunan.gov.cn/hneng/AboutHunan/HunanFacts/AdministrativeDivisions/201508/t20150804_1814341.html' },
  { label: 'OpenStreetMap coordinates via Nominatim', url: 'https://www.openstreetmap.org/copyright' },
  { label: 'Wikimedia Commons landmark photography', url: 'https://commons.wikimedia.org/' },
]

export const PRESENTATION_SCENES = [
  {
    id: 'opening',
    kicker: 'CHANGSHA 3D EXPERIENCE',
    title: 'Today, I won’t just introduce a city. I will take you inside it.',
    body: 'A Computer Science presentation combining 3D graphics, interactive visualization and artificial intelligence.',
    visual: 'opening',
    notes:
      'Open slowly. Let the quote sit on screen for a few seconds before continuing. Say the two sentences exactly as written, pausing after “city.”',
  },
  {
    id: 'earth',
    kicker: '01 · FROM SPACE',
    title: 'Finding Changsha on Earth',
    body: 'We begin with the planet: 28.23° north, 112.94° east. The camera moves from a global view to Hunan Province, then to the Xiang River.',
    visual: 'globe',
    notes:
      'Explain that this is a real-time 3D globe, not a flat image. Drag the globe to demonstrate rotation. The China and Hunan highlights are geometric overlays; the Earth texture is a NASA-derived public texture.',
  },
  {
    id: 'geofly',
    kicker: '02B · DIGITAL TWIN',
    title: 'From orbit down to Changsha',
    body: 'CesiumJS streams real terrain, aerial imagery and building geometry. The camera flies from Earth to China, to Hunan, and finally into the city.',
    visual: 'geofly',
    notes:
      'Let the flight run without interruption. Point out that the imagery and buildings are real geospatial datasets, not an animated illustration. The provider badge shows which dataset is active.',
  },
  {
    id: 'landmarkfly',
    kicker: '02C · REAL LOCATIONS',
    title: 'The geography behind the landmarks',
    body: 'Every marker sits at its real latitude and longitude. The camera moves to the modern centre, beside Wuyi Square and the IFS towers.',
    visual: 'geofly',
    focus: 'changsha-ifs',
    notes:
      'Use this scene to show the relationship between Wuyi Square, Taiping Street and Changsha IFS. Explain that OSM buildings are geographically accurate but not photogrammetric photographic models.',
  },
  {
    id: 'place',
    kicker: '02 · PLACE',
    title: 'A capital on the Xiang River',
    body: 'Changsha is the capital of Hunan. Its municipality covers 11,819 km² and the 2020 census counted 10,047,914 residents. Yuelu Mountain stands on the west bank of the river.',
    visual: 'stats',
    notes:
      'Point out that population figures are from the 2020 national census. Avoid presenting older or newer estimates as if they were the same dataset.',
  },
  {
    id: 'history',
    kicker: '03 · TIME',
    title: 'More than 2,400 years of urban history',
    body: 'From a Qin commandery and Han kingdom to Tang porcelain exports, the Song-founded Yuelu Academy and the rebuilding after 1938 — the city repeatedly reinvented itself.',
    visual: 'timeline',
    notes:
      'Use the timeline as your speaking structure. Mention the Mawangdui tombs as the most concrete archaeological evidence of the city’s deep history.',
  },
  {
    id: 'landmarks',
    kicker: '04 · PLACES',
    title: 'Seven real locations, one city',
    body: 'Orange Isle, Yuelu Mountain, Yuelu Academy, Hunan Museum, Taiping Street, Wuyi Square and Changsha IFS. Markers use real coordinates and the cards show real photography; the Cesium view streams geographic data.',
    visual: 'landmarks',
    notes:
      'Emphasise the distinction between real locations/photographs, OSM building geometry and the fictional 2050 concept. This is an important honesty point for a technical presentation.',
  },
  {
    id: 'culture',
    kicker: '05 · CULTURE',
    title: 'A city with a voice',
    body: 'A Xiang Chinese dialect, the motto “care about the world, dare to be pioneers”, the nickname Star City, Hunan flower-drum opera and a UNESCO City of Media Arts designation.',
    visual: 'quote',
    notes:
      'If time allows, say the motto in Chinese: 心忧天下，敢为人先. Explain that it is widely associated with the local identity.',
  },
  {
    id: 'learning',
    kicker: '06 · KNOWLEDGE',
    title: 'From academy to research hub',
    body: 'Yuelu Academy was founded in 976. Today Changsha has 62 higher-education institutions and four Double First-Class universities, with research from hybrid rice to supercomputing.',
    visual: 'stats',
    notes:
      'Connect the historical academy to the modern university system. The 62-institution figure is cited as of 2025.',
  },
  {
    id: 'ai',
    kicker: '07 · ARTIFICIAL INTELLIGENCE',
    title: 'An assistant that knows the city',
    body: 'The AI assistant answers questions from a curated local knowledge base in demo mode. An optional bring-your-own-key mode can connect an OpenAI-compatible API — no keys are embedded in this project.',
    visual: 'ai',
    notes:
      'This is the computer-science core of the project: intent matching, a local knowledge base, graceful fallback and an optional external model path. Demonstrate one question live.',
  },
  {
    id: 'future',
    kicker: '08 · IMAGINATION',
    title: 'Changsha in 2050 — a fictional vision',
    body: 'Green towers, riverfront public space and low-carbon transit. This image is AI-generated concept art: it is not a prediction, a plan or a real place.',
    visual: 'future',
    notes:
      'Be explicit that the image is fictional. Use it to discuss how visualization shapes expectations about future cities — and why labels matter.',
  },
  {
    id: 'closing',
    kicker: 'THANK YOU',
    title: 'A city you can explore, not just describe.',
    body: 'CHANGSHA 3D EXPERIENCE · React · Three.js · React Three Fiber · Interactive visualization · AI',
    visual: 'closing',
    notes:
      'Invite questions. If the quiz was used, show the final score. Mention that sources and photo credits are listed inside the experience.',
  },
]
