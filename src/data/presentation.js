// 15-scene presentation, designed for roughly 15–18 minutes.
// Each scene keeps the projected text short; the detail and citations live in
// the expandable panel and speaker notes.
import { imageFor } from './images.js'
import { DISHES } from './food.js'
import { CULTURE_ITEMS } from './culture.js'
import { HISTORY_TIMELINE, MAWANGDUI_ARTIFACTS } from './history.js'
import { MODERN_STATS, TRANSPORT_MODES } from './modern.js'
import { DAY_PARTS } from './itinerary.js'
import { ATTRACTIONS } from './atlas.js'

const food = (id) => DISHES.find((dish) => dish.id === id)
const culture = (id) => CULTURE_ITEMS.find((item) => item.id === id)
const place = (id) => ATTRACTIONS.find((item) => item.id === id)

export const PRESENTATION = [
  {
    id: 'journey',
    kicker: '01 · THE JOURNEY BEGINS',
    title: 'Today, I won’t just introduce a city. I will take you inside it.',
    body: 'Changsha, Hunan: a river city with more than two thousand years of urban history, a thousand-year academy, and one of China’s most alive food cultures.',
    visual: 'opening',
    notes:
      'Open slowly. Say the two sentences exactly as written, pause after “city”, then let the title sit for three seconds. Total scene time: 45 seconds.',
    detail:
      'The presentation moves from geography to history, then to culture, food, daily life and the modern city. The final scene returns to the question of why this city matters.',
    sources: ['hunan-gov', 'wikipedia-changsha'],
    duration: '45 sec',
  },
  {
    id: 'discover',
    kicker: '02 · DISCOVER CHANGSHA',
    title: 'A capital on the Xiang River',
    body: 'Changsha is the capital of Hunan Province. The 2020 census counted 10,047,914 residents across a municipality of 11,819 km².',
    visual: 'globe',
    notes:
      'Point out that the population figure is from the 2020 census, not a newer estimate. Explain that the municipality includes rural districts, so the urban population is smaller than the total.',
    detail:
      'Changsha anchors the Changzhutan metropolitan region with Zhuzhou and Xiangtan. Its centre sits at approximately 28.23° N, 112.94° E.',
    sources: ['hunan-statistics', 'hunan-gov'],
    duration: '1 min',
  },
  {
    id: 'geography',
    kicker: '03 · GEOGRAPHY',
    title: 'The river that organises the city',
    body: 'The Xiang flows north through Changsha. Yuelu Mountain and the university district sit on the west bank; the historic core and the modern centre sit on the east.',
    visual: 'geofly',
    focus: 'overview',
    notes:
      'Let the ten-step flight run: Earth, China, Hunan, Changsha, the river, Orange Isle, the modern centre, the IFS, Yuelu Academy and back to the city. Use the river as a pointer: west bank for the academy and the mountain, east bank for Wuyi Square and the IFS towers. Mention that every step uses real coordinates and the provider badge identifies the actual data source.',
    detail:
      'The river is a working artery and a public landscape. Bridges, embankments and Orange Isle structure how the city is experienced and photographed.',
    sources: ['osm', 'hunan-gov'],
    duration: '1 min 30 sec',
  },
  {
    id: 'history',
    kicker: '04 · THREE THOUSAND YEARS',
    title: 'A city that keeps rebuilding itself',
    body: 'From Chu culture and the Qin commandery to the Han kingdom, Tang porcelain, Song scholarship and the 1938 fire — Changsha’s history is a sequence of destruction and reinvention.',
    visual: 'timeline',
    notes:
      'Do not read every date. Pick four anchors: Qin commandery, Mawangdui, Yuelu Academy (976) and the 1938 fire. Explain that the fire is why central Changsha looks twentieth-century.',
    detail:
      'The phrase “three thousand years” is often used for the wider cultural history of the region. The documented urban history is usually described as more than 2,400 years; this presentation uses the longer cultural frame only when it is clearly labelled.',
    sources: ['wikipedia-changsha', 'wikipedia-mawangdui'],
    duration: '1 min 30 sec',
  },
  {
    id: 'mawangdui',
    kicker: '05 · ANCIENT CHANGSHA',
    title: 'Mawangdui: a Han household under the earth',
    body: 'Three Western Han tombs, excavated in 1972–1974, preserved silk, lacquerware, manuscripts and the body of Xin Zhui. They changed what we know about Han life.',
    visual: 'mawangdui',
    notes:
      'Be precise: the objects are displayed at Hunan Museum; the tombs are an archaeological site. The images in this build are representative Han-era objects, not photographs of Mawangdui pieces — say so if asked.',
    detail:
      'The T-shaped silk painting, the lacquer vessels and the manuscripts are the core of the collection. The tomb of Xin Zhui is exceptional for preservation, not for royal scale.',
    sources: ['hunan-museum', 'wikipedia-mawangdui'],
    duration: '1 min 30 sec',
  },
  {
    id: 'academy',
    kicker: '06 · EDUCATION',
    title: 'A classroom founded in 976',
    body: 'Yuelu Academy is one of China’s four great academies. Zhu Xi taught here; in 1903 it became a modern school, and its lineage continues in Hunan University.',
    visual: 'image',
    image: imageFor('yuelu-academy'),
    imageCaption: 'Yuelu Academy, at the foot of Yuelu Mountain. Wikimedia Commons.',
    notes:
      'Connect the historical academy to the modern university. Changsha today has 62 higher-education institutions and four Double First-Class universities.',
    detail:
      'The academy’s architecture is a sequence of gates, courtyards and halls. The lecture hall and the imperial book tower are the key spaces; the scale is intimate, not monumental.',
    sources: ['yuelu-academy', 'hunan-university'],
    duration: '1 min',
  },
  {
    id: 'nature',
    kicker: '07 · NATURE & LANDMARKS',
    title: 'Mountain, island, river',
    body: 'Yuelu Mountain, Aiwan Pavilion and Orange Isle form a single landscape on the west side of the city. They are public space, not scenery behind glass.',
    visual: 'landmarks',
    notes:
      'Use the three images as a route: mountain, pavilion, island. Explain that Orange Isle is about five kilometres long and sits in the middle of the Xiang.',
    detail:
      'Yuelu’s Yunlu Peak is about 300 metres above sea level. Aiwan Pavilion was first built in 1792 and rebuilt in the twentieth century. Orange Isle is a national 5A scenic area.',
    sources: ['hunan-culture', 'osm'],
    duration: '1 min',
  },
  {
    id: 'museums',
    kicker: '08 · MUSEUMS & HERITAGE',
    title: 'The city’s memory, indoors',
    body: 'Hunan Museum holds the Mawangdui collection. Tianxin Pavilion stands on the last stretch of the old city wall. Kaifu Temple is a working Buddhist site.',
    visual: 'heritage',
    notes:
      'Explain the difference between a museum, an archaeological site and a working temple. This is a good place to mention that the 1938 fire destroyed much of the old city.',
    detail:
      'The Hunan Museum reopened after expansion in 2017. Tianxin Pavilion was rebuilt after 1938. Kaifu Temple is traditionally dated to the Five Dynasties period.',
    sources: ['hunan-museum', 'hunan-culture'],
    duration: '1 min',
  },
  {
    id: 'food',
    kicker: '09 · THE TASTE OF CHANGSHA',
    title: 'Heat, smoke and late nights',
    body: 'Hunan cuisine is direct: fresh and dried chilli, fermented beans, pickles and smoke. In Changsha it becomes street food — stinky tofu, rice noodles, crayfish, fish head.',
    visual: 'food',
    notes:
      'Do not just list dishes. Explain the difference from Sichuan cuisine: Hunan is less numbing, more direct chilli and preserved flavour. Mention that crayfish is seasonal.',
    detail:
      'The ten dishes in the Food Explorer include snacks, noodles, main dishes, sweets and preserved foods. Each card explains ingredients, method, taste and when locals eat it.',
    sources: ['hunan-culture', 'wikipedia-changsha'],
    duration: '1 min 30 sec',
  },
  {
    id: 'streets',
    kicker: '10 · STREETS & LOCAL LIFE',
    title: 'The old city at pedestrian scale',
    body: 'Taiping Street, Pozi Street, Fire God Palace and Huangxing Road form a dense old-city network of lanes, temples, shops and snack stalls.',
    visual: 'atlas',
    notes:
      'Walk the audience through the sequence: Taiping for the lane, Fire God Palace for the temple-and-kitchen combination, Pozi for the food, Huangxing for the modern crowd.',
    detail:
      'Much of the fabric is restored or reconstructed after 1938. The value is the urban pattern — narrow frontages, courtyards, mixed use — as much as individual buildings.',
    sources: ['hunan-culture', 'osm'],
    duration: '1 min',
  },
  {
    id: 'culture',
    kicker: '11 · ART & TRADITION',
    title: 'A city with a voice',
    body: 'Huxiang scholarship, flower-drum opera, Xiang opera, Xiang embroidery and a distinct local speech: culture here is lived, not only displayed.',
    visual: 'culture',
    notes:
      'Say the motto in Chinese: 心忧天下，敢为人先. Explain that flower-drum opera is performed in local dialect and is closer to folk comedy than court opera.',
    detail:
      'Xiang embroidery is one of China’s four great embroidery traditions, known for pictorial realism. Changsha was named a UNESCO City of Media Arts in 2012.',
    sources: ['hunan-culture', 'unesco'],
    duration: '1 min 15 sec',
  },
  {
    id: 'modern',
    kicker: '12 · MODERN CHANGSHA',
    title: 'Cranes, glass and code',
    body: 'Construction machinery, new materials, electronics, universities and media. Changsha is a manufacturing city with a research base and a very visible youth culture.',
    visual: 'modern',
    notes:
      'Use the IFS towers as the visual anchor. Mention that the Xiangjiang New Area was established in 2015 and that 180+ Global 500 companies had a presence by 2023.',
    detail:
      'The city’s economy is not one sector. Construction machinery is the best-known cluster; universities and hospitals are the knowledge base; media shapes the city’s image.',
    sources: ['hunan-gov', 'changsha-statistics'],
    duration: '1 min',
  },
  {
    id: 'transport',
    kicker: '13 · CONNECTIONS',
    title: 'Metro, rail, air and river',
    body: 'Changsha is a national transport hub: high-speed rail, an international airport, a metro network and a maglev link. The river remains the geographic spine.',
    visual: 'transport',
    notes:
      'Explain how to use the city: metro for the centre, Changsha South for high-speed rail, Huanghua for flights. Mention that Wuyi Square is the Lines 1 and 2 interchange.',
    detail:
      'The metro connects Wuyi Square, Orange Isle and Meixi Lake. The airport maglev is a medium-low-speed line. Travel times vary; check current schedules.',
    sources: ['changsha-metro', 'hunan-gov'],
    duration: '1 min',
  },
  {
    id: 'oneday',
    kicker: '14 · A DAY IN CHANGSHA',
    title: 'One day, four rhythms',
    body: 'Morning on Yuelu, midday with the Han, afternoon in the old lanes, evening on the river. The itinerary is a way to see how the city fits together.',
    visual: 'itinerary',
    notes:
      'Use the four parts as the structure. Emphasise that this is a suggested route, not live navigation; opening hours and transport should be checked.',
    detail:
      'The full itinerary includes travel mode, estimated time, narration and a map location for each stop. It is designed for a relaxed day, not an endurance test.',
    sources: ['hunan-culture', 'osm'],
    duration: '1 min 30 sec',
  },
  {
    id: 'closing',
    kicker: '15 · CONCLUSION',
    title: 'Why Changsha matters',
    body: 'Because a city is not a skyline. It is a river, a classroom, a tomb, a bowl of noodles, a dialect, a night street — and the people who keep all of it alive.',
    visual: 'closing',
    notes:
      'Slow down. Return to the opening promise: we did not just describe Changsha, we moved through it. Invite questions. Mention the sources and image credits inside the experience.',
    detail:
      'The project combines real geospatial data (CesiumJS), a structured content database, real photography with credits, an interactive atlas, a food and culture explorer, a timeline, a one-day itinerary and a grounded local AI demo.',
    sources: ['hunan-gov', 'wikipedia-changsha'],
    duration: '1 min',
  },
]

// Presenter-facing guide. The audience sees only the projected title and visual;
// these notes are shown in the dedicated notes panel when requested.
export const PRESENTER_GUIDE = {
  journey: {
    time: '45 sec',
    say: 'Begin with silence while the city appears. “Today I am not going to show you a list of places. I am going to take you inside a city.” Pause. “Changsha sits in Hunan, in the middle of China. It has a documented urban history of more than two thousand years, a classroom founded in the tenth century, and a food culture known across the country.” Let the title settle for three seconds. Tell the audience that everything they will see — the imagery, the coordinates and the photographs — comes from verifiable sources, and that anything reconstructed or representative is labelled as such.',
    facts: [
      'Target coordinates: 28.2282° N, 112.9388° E.',
      'The subtitle uses the wider 3,000-year cultural frame; the documented urban history is usually given as more than 2,400 years.',
      'The presentation is about 15–18 minutes across 15 scenes.',
    ],
  },
  discover: {
    time: '1 min',
    say: '“First, where are we?” Let the globe move from Earth to China, then Hunan, then Changsha. “Changsha is the provincial capital of Hunan. The 2020 census counted just over ten million residents in the whole municipality — and that municipality is large, almost twelve thousand square kilometres, so the urban core is much smaller than that number suggests.” Point to the position on the map rather than the statistics. “The city is the anchor of the Changzhutan region, together with Zhuzhou and Xiangtan. From here, every place in this presentation is within reach.”',
    facts: [
      '2020 census: 10,047,914 residents; municipal area 11,819 km².',
      'Centre approximately 28.23° N, 112.94° E.',
      'The population figure is a census count, not a current estimate.',
    ],
  },
  geography: {
    time: '1 min 30 sec',
    say: '“The Xiang River is the line that explains the city.” Let the Cesium flight run for a few seconds before speaking. “On the west bank are Yuelu Mountain, the old academy and the universities. On the east bank are the historic streets, Wuyi Square and the twin IFS towers. Between them lies Orange Isle, a long island in the middle of the river.” Emphasise that the viewer is real geospatial data: satellite imagery, terrain and OpenStreetMap building footprints — not a game model. “When you understand this river, you understand why the city grew the way it did, and why the bridges matter.”',
    facts: [
      'The river flows north through the city; the west bank is the academic and mountain side.',
      'Orange Isle sits mid-river and is roughly five kilometres long.',
      'The 3D layer is real imagery and OSM geometry, not photogrammetry unless a Google key is configured.',
    ],
  },
  history: {
    time: '1 min 30 sec',
    say: '“Changsha has been destroyed and rebuilt more than once.” Do not read every date on the timeline. Choose four anchors: “the Qin commandery, the Han tombs at Mawangdui, the academy founded in 976, and the fire of 1938.” Explain the last one clearly: “The 1938 fire destroyed much of the old centre, which is why so much of what you see walking today is twentieth-century or later.” Then connect it to the present: “This is not a city preserved under glass. It is a city that keeps reinventing itself while holding on to its memory.”',
    facts: [
      'Yuelu Academy was founded in 976.',
      'The Wenxi Fire occurred in 1938.',
      'Use the 2,400-year urban-history figure unless labelling the 3,000-year cultural frame.',
    ],
  },
  mawangdui: {
    time: '1 min 30 sec',
    say: '“In 1972 and 1973, archaeologists opened three Western Han tombs at Mawangdui, near Changsha. One of them held the body of Xin Zhui, preserved to a remarkable degree.” Move along the images slowly. “The finds included silk paintings, lacquer vessels, textiles and manuscripts — ordinary objects from an elite household, preserved because of the conditions inside the tomb.” Be precise with the audience: the artefacts are displayed at Hunan Museum, while Mawangdui itself is the archaeological site. “These objects changed what historians know about daily life in the Han period.”',
    facts: [
      'Excavations took place in 1972–1974.',
      'The T-shaped silk painting is read as a cosmological image.',
      'The images shown here are representative historic objects, not photographs of the Mawangdui pieces.',
    ],
  },
  academy: {
    time: '1 min',
    say: '“This is Yuelu Academy, at the foot of the mountain, founded in 976.” Describe the space rather than just the date: “A sequence of gates, courtyards and halls — intimate in scale, not monumental. Zhu Xi taught here. In 1903 it became a modern school, and its lineage continues today inside Hunan University.” Make the link to the present: “Changsha is a city where education is not a separate sector. It is part of the city’s identity, with dozens of institutions and several nationally ranked universities.”',
    facts: [
      'Founded in 976; one of the traditional four great academies.',
      'Became a modern school in 1903 and continues within Hunan University.',
      'Changsha has 62 higher-education institutions; four are Double First-Class universities.',
    ],
  },
  nature: {
    time: '1 min',
    say: '“Use these three places as a route.” Point left to right. “Yuelu Mountain rises above the west bank; the Yunlu Peak is roughly three hundred metres. On the slope sits Aiwan Pavilion, first built in 1792 and rebuilt in the twentieth century. Below, Orange Isle stretches for about five kilometres in the middle of the Xiang.” Then make the important point: “These are not scenery behind glass. They are public space — places where people walk, exercise, take photographs and spend an afternoon.”',
    facts: [
      'Yuelu’s Yunlu Peak is about 300 m above sea level.',
      'Aiwan Pavilion was first built in 1792.',
      'Orange Isle is a national 5A scenic area.',
    ],
  },
  museums: {
    time: '1 min',
    say: '“A museum, a tomb and a working temple are three different kinds of heritage.” Start with Hunan Museum: “This is where the Mawangdui collection is displayed.” Then Tianxin Pavilion: “It stands on the last remaining stretch of the old city wall and was rebuilt after the 1938 fire.” Then Kaifu Temple: “This is a living Buddhist site, traditionally dated to the Five Dynasties period.” Ask the audience to notice the difference between an object in a case, a reconstructed monument and a place people still use.',
    facts: [
      'Hunan Museum reopened after expansion in 2017.',
      'Tianxin Pavilion was rebuilt after 1938.',
      'Kaifu Temple is traditionally dated to the Five Dynasties period.',
    ],
  },
  food: {
    time: '1 min 30 sec',
    say: '“Hunan food is direct.” This is the moment to slow down and enjoy the images. “Fresh chilli, dried chilli, fermented beans and smoke — less of the numbing Sichuan peppercorn, more immediate heat and preserved flavour.” Walk through the tiles: “Stinky tofu: a fermented smell, a crisp shell and a soft centre. Spicy crayfish: seasonal, noisy, eaten with the hands. Rice noodles: breakfast for the whole city. Steamed fish head with chopped chilli: a shared dish. Tangyou baba: sweet fried rice balls in syrup.” Finish with the social point: “This food is eaten standing up, in lanes and late at night. It is a way of being in the city.”',
    facts: [
      'Stinky tofu is strongly associated with Pozi Street and Fire God Palace.',
      'Crayfish is seasonal and is typically eaten with the hands.',
      'Hunan cuisine is generally less numbing than Sichuan cuisine.',
    ],
  },
  streets: {
    time: '1 min',
    say: '“Now let us walk.” Move through the sequence: “Taiping Street gives you the narrow lane; Fire God Palace is the unusual combination of temple and kitchen; Pozi Street is the food street; Huangxing Road is the modern crowd.” Be honest about the fabric: “Much of what you see was restored or rebuilt after 1938. The value is the urban pattern — narrow frontages, courtyards, mixed use — as much as any single building.” End with the sensory detail: “Smoke, steam, signs, people eating on stools. This is the city at pedestrian scale.”',
    facts: [
      'Taiping Street and Pozi Street are in the old city core.',
      'Fire God Palace combines a temple site with a famous food destination.',
      'Much of the current fabric is restored or reconstructed after 1938.',
    ],
  },
  culture: {
    time: '1 min 15 sec',
    say: '“Culture here is lived, not only displayed.” Say the motto slowly: 心忧天下，敢为人先 — “care about the world, dare to be pioneers.” Continue: “Huxiang scholarship joins classical learning with practical government. Flower-drum opera is performed in the local dialect and is closer to folk comedy than court opera. Xiang opera is a different, more formal tradition. Xiang embroidery is one of China’s four great embroidery schools, known for pictorial realism.” Mention the living detail: “In 2012 Changsha was named a UNESCO City of Media Arts — the old identity and the new one sit side by side.”',
    facts: [
      'The city motto is 心忧天下，敢为人先.',
      'Xiang embroidery is one of China’s four great embroidery traditions.',
      'Changsha was named a UNESCO City of Media Arts in 2012.',
    ],
  },
  modern: {
    time: '1 min',
    say: '“Use the IFS towers as the visual anchor for the modern city.” Explain that Changsha is not only a tourism city: “Construction machinery is the best-known industrial cluster. New materials and electronics matter too. Universities and hospitals form the knowledge base, and media shapes how the city is seen across China.” Add the dated evidence: “The Xiangjiang New Area was established in 2015, and by 2023 more than 180 Global 500 companies had a presence.” Then return to people: “The youth culture and late-night life you see in the streets are part of the same economy.”',
    facts: [
      'Xiangjiang New Area was established in 2015.',
      '180+ Global 500 companies had a presence by 2023.',
      'Key sectors: construction machinery, new materials, electronics, media, education.',
    ],
  },
  transport: {
    time: '1 min',
    say: '“This is how you actually use the city.” Walk through the diagram: “Metro for the centre. Wuyi Square is the Lines 1 and 2 interchange; Line 2 reaches Orange Isle and Meixi Lake. For high-speed rail, go to Changsha South — it connects to the Beijing–Guangzhou and Shanghai–Kunming corridors. For flights, Huanghua International Airport, with a medium-low-speed maglev connection.” Finally the river: “Bridges and tunnels link east and west, but the river is still the spine of the city.” Remind the audience that current schedules should always be checked.',
    facts: [
      'Wuyi Square is the Lines 1 and 2 interchange.',
      'Changsha South serves two major high-speed corridors.',
      'Travel times in the app are estimates, not live transit data.',
    ],
  },
  oneday: {
    time: '1 min 30 sec',
    say: '“Let us put the whole day together.” Use the four bands as a rhythm: “Morning on Yuelu Mountain and at the academy, then rice noodles. Midday at Hunan Museum with the Han. Afternoon in Taiping Street, Fire God Palace and Pozi Street. Evening on Orange Isle, Wuyi Square and the river skyline.” Emphasise the design intention: “This is a suggested route, not live navigation. Opening hours and transport should be checked before you go. The point is to show how the city fits together — mountain, river, museum, street and night.”',
    facts: [
      'The itinerary has four parts and twelve stops.',
      'Each stop includes a map location, travel mode, estimated time and narration.',
      'It is designed for a relaxed day, not an endurance test.',
    ],
  },
  closing: {
    time: '1 min',
    say: 'Slow down and let the final image hold. “I promised at the beginning that I would not just introduce a city, but take you inside it. We crossed the river, walked through a thousand-year classroom, looked at Han objects, ate with the streets, and watched the city become modern.” Pause. “Changsha is not just a destination. It is a story of history, culture, innovation and life.” Thank the audience and invite questions. If asked about sources, point to the source and image-credit panels inside the experience.',
    facts: [
      'The app contains 21 destination pages and a searchable knowledge base.',
      'All photography carries source, credit and licence information.',
      'The AI guide is a grounded local demo, not a connected language model.',
    ],
  },
}

export const PRESENTATION_META = {
  sceneCount: PRESENTATION.length,
  estimatedMinutes: '15–18',
  note: 'Timings are a guide, not a rigid clock. The speaker notes include the key point to make in each scene.',
}

// Small helper used by the presentation visuals so the data and the UI stay in
// sync without duplicating ids.
export const PRESENTATION_DATA = {
  food: ['stinky-tofu', 'spicy-crayfish', 'changsha-rice-noodles', 'steamed-fish-head', 'tangyou-baba'].map(food),
  culture: ['huxiang', 'flower-drum', 'xiang-embroidery'].map(culture),
  places: ['yuelu-mountain', 'aiwan-pavilion', 'orange-isle'].map(place),
  streets: ['taiping-street', 'fire-god-palace', 'pozi-street', 'huangxing-road'].map(place),
  heritage: ['hunan-museum', 'tianxin-pavilion', 'kaifu-temple'].map(place),
  timeline: HISTORY_TIMELINE,
  artifacts: MAWANGDUI_ARTIFACTS,
  stats: MODERN_STATS,
  transport: TRANSPORT_MODES,
  day: DAY_PARTS,
}
