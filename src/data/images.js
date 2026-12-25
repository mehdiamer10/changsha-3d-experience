import { assetUrl } from '../utils/assetUrl.js'

// Image registry. Every visual used by the Atlas, food gallery and culture
// gallery is listed here with a credit and a source page.
// Pexels images are used under the Pexels license (free to use, attribution
// appreciated). Wikimedia images keep their individual file-page credit.

const pexels = (file, id, credit, note = '') => ({
  src: assetUrl(`/assets/atlas/${file}.jpg`),
  credit,
  license: 'Pexels License',
  page: `https://www.pexels.com/photo/${id}/`,
  note,
})

export const ATLAS_IMAGES = {
  'xiangjiang-aerial': pexels('xiangjiang-aerial', 35422085, 'China Yu / Pexels', 'Aerial view of the Xiangjiang River in Changsha.'),
  'changsha-sunset': pexels('changsha-sunset', 35422090, 'China Yu / Pexels', 'Changsha at sunset.'),
  'changsha-skyline': pexels('changsha-skyline', 39357344, 'China Yu / Pexels', 'Modern Changsha skyline.'),
  'changsha-dusk': pexels('changsha-dusk', 35422087, 'China Yu / Pexels', 'Changsha at dusk.'),
  'meixi-lake': pexels('meixi-lake', 35422091, 'China Yu / Pexels', 'Meixi Lake and the Changsha skyline.'),
  'orange-isle-statue': pexels('orange-isle-statue', 12007421, 'mmg-cancelli / Pexels', 'The Youth Mao Zedong sculpture on Orange Isle.'),
  'orange-isle-monument': pexels('orange-isle-monument', 32385687, 'Pexels contributor 2148460223', 'Monument of Youth Mao Zedong, Orange Isle.'),
  'aiwan-pavilion': pexels('aiwan-pavilion', 40700046, 'shrnbshr / Pexels', 'A pavilion in the Yuelu Mountain area. The exact Aiwan Pavilion was not available under a verified free license in this build.'),
  'yuelu-hills': pexels('yuelu-hills', 38830544, 'China Yu / Pexels', 'Green hills and the city seen from the Yuelu Mountain area.'),
  'yuelu-temple': pexels('yuelu-temple', 22819724, 'hujason / Pexels', 'Temple architecture in the forested hills above Changsha.'),
  'changsha-heritage': pexels('changsha-heritage', 41032783, 'Pexels contributor 2148460223', 'Traditional architecture in Changsha.'),
  'changsha-square': pexels('changsha-square', 38758698, 'China Yu / Pexels', 'A public square in Changsha.'),
  'changsha-buildings': pexels('changsha-buildings', 10582763, 'cz-jen / Pexels', 'A view of buildings in Changsha, including the IFS towers.'),
  'changsha-pagoda': pexels('changsha-pagoda', 40114752, 'China Yu / Pexels', 'A pagoda overlooking Changsha.'),
  'food-stinky-tofu': pexels('food-stinky-tofu', 36010457, 'Neilstha Firman / Pexels', 'Fried tofu with red chilli — representative of Changsha stinky tofu.'),
  'food-crayfish': pexels('food-crayfish', 32149291, 'change-c-c / Pexels', 'Spicy crawfish with coriander — representative of Changsha’s spicy crayfish.'),
  'food-rice-noodles': pexels('food-rice-noodles', 7594052, 'cottonbro / Pexels', 'A bowl of rice noodles — representative of Changsha rice noodles.'),
  'food-fried-pork': pexels('food-fried-pork', 35627597, 'Pexels contributor 1433506698', 'Stir-fried pork with chillies — representative of Hunan fried pork.'),
  'food-steamed-fish': pexels('food-steamed-fish', 5695580, 'Shourav Sheikh / Pexels', 'Steamed fish with red chillies and lime — representative of the Hunan preparation.'),
  'food-tangyou-baba': pexels('food-tangyou-baba', 36865965, 'Jauhar Musthofal Qulub / Pexels', 'Sweet glutinous rice balls in syrup — representative of tangyou baba.'),
  'food-gua-liang-fen': pexels('food-gua-liang-fen', 38525988, 'Jasmine Jin Yu Lin / Pexels', 'Chilled noodles — representative of cold jelly noodles.'),
  'food-zimei-tuanzi': pexels('food-zimei-tuanzi', 5949005, 'H i Nguyễn / Pexels', 'Sesame-coated glutinous rice balls — representative of zimei tuanzi.'),
  'food-red-braised-pork': pexels('food-red-braised-pork', 34474143, 'vietnamhiddenlight / Pexels', 'Red-braised pork belly — representative of the Hunan home dish.'),
  'food-laba-beans': pexels('food-laba-beans', 14363801, 'Busranur Aydin / Pexels', 'Preserved vegetables in jars — representative of Hunan preserved foods.'),
  'culture-opera': pexels('culture-opera', 36545226, 'David Lund / Pexels', 'Chinese opera performer in costume — representative of regional opera, not verified as Hunan flower-drum opera.'),
  'culture-opera-stage': pexels('culture-opera-stage', 30639094, 'Mohamad Ikhwan / Pexels', 'A Chinese opera performance — representative image.'),
  'culture-embroidery': pexels('culture-embroidery', 40505915, 'Wang Qihang / Pexels', 'Chinese dragon embroidery — representative of Xiang embroidery’s figurative tradition.'),
  'culture-embroidery-detail': pexels('culture-embroidery-detail', 34751695, 'Yudi Ding / Pexels', 'Embroidered textile detail — representative image.'),
  'culture-tea': pexels('culture-tea', 37765492, 'Cheng Shi Song / Pexels', 'A traditional Chinese tea room.'),
  'culture-knot': pexels('culture-knot', 7364217, 'Angela Roma / Pexels', 'A Chinese knot ornament.'),
  'culture-lanterns': pexels('culture-lanterns', 41074803, 'Jim / Pexels', 'A lantern-lit historic lane in China — representative of old-city atmosphere.'),
  'museum-artifact-bronze': pexels('museum-artifact-bronze', 35379074, 'K. Zhao / Pexels', 'Ancient Chinese bronze vessel — representative museum object, not a Mawangdui piece.'),
  'museum-figurine': pexels('museum-figurine', 30870554, 'YM Z / Pexels', 'Ancient Chinese figurine — representative museum object, not a Mawangdui piece.'),
  'museum-bronze-drum': pexels('museum-bronze-drum', 35210860, 'Pexels contributor 1433506698', 'Ancient bronze drum — representative museum object, not a Mawangdui piece.'),

  'orange-isle': {
    src: assetUrl('/assets/landmarks/orange-isle.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Orange_Isle,_Changsha_8.jpg',
    note: 'Orange Isle, Changsha.',
  },
  'yuelu-mountain': {
    src: assetUrl('/assets/landmarks/yuelu-mountain.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Changsha_Yuelu_20230723.jpg',
    note: 'Night panorama of Changsha from Yuelu Mountain.',
  },
  'yuelu-academy': {
    src: assetUrl('/assets/landmarks/yuelu-academy.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Yuelu_Academy_10839-Changsha_(48757244728).jpg',
    note: 'Yuelu Academy, Changsha.',
  },
  'hunan-museum': {
    src: assetUrl('/assets/landmarks/hunan-museum.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Entrance_of_Hunan_Museum,_2018-09-28.jpg',
    note: 'Entrance of Hunan Museum.',
  },
  'taiping-street': {
    src: assetUrl('/assets/landmarks/taiping.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Taiping_Street,_Changsha.jpg',
    note: 'Taiping Street, Changsha.',
  },
  'wuyi-square': {
    src: assetUrl('/assets/landmarks/wuyi-square.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:%E9%95%BF%E6%B2%99%E4%BA%94%E4%B8%80%E5%B9%BF%E5%9C%BA.jpg',
    note: 'Wuyi Square, Changsha.',
  },
  'changsha-ifs': {
    src: assetUrl('/assets/landmarks/changsha-ifs.jpg'),
    credit: 'Wikimedia Commons',
    license: 'See file page',
    page: 'https://commons.wikimedia.org/wiki/File:Changsha_IFS_2021.jpg',
    note: 'Changsha IFS.',
  },
}

export function imageFor(key) {
  return ATLAS_IMAGES[key] || ATLAS_IMAGES['changsha-buildings']
}
