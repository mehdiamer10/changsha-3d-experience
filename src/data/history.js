// Historical timeline and the Mawangdui museum experience.
import { imageFor } from './images.js'

export const HISTORY_TIMELINE = [
  {
    id: 'ancient',
    year: 'Before 221 BCE',
    era: 'Ancient Changsha',
    title: 'A river settlement before the empire',
    text:
      'Archaeological evidence shows settlement and burial in the Changsha region long before the Qin conquest. The name Changsha appears in early textual traditions, and the area was part of the cultural world of Chu.',
    place: 'Changsha region',
    source: 'wikipedia-changsha',
  },
  {
    id: 'chu',
    year: 'c. 5th–3rd century BCE',
    era: 'Chu culture',
    title: 'Chu influence and local elite culture',
    text:
      'Chu expansion brought Changsha into a wider southern network of bronze, lacquer, silk and burial practice. Chu-style objects and imagery are part of the deep background of Hunan’s material culture.',
    place: 'Hunan / Changsha',
    source: 'wikipedia-changsha',
  },
  {
    id: 'qin',
    year: '221 BCE',
    era: 'Qin and Han',
    title: 'Changsha Commandery',
    text:
      'After the Qin unification, Changsha became the seat of a commandery. Under the Western Han it was a kingdom; the Mawangdui tombs belong to this period and preserve an extraordinary picture of elite Han life.',
    place: 'Changsha commandery',
    source: 'wikipedia-mawangdui',
  },
  {
    id: 'mawangdui',
    year: '168–145 BCE',
    era: 'Mawangdui',
    title: 'The tombs of the Marquis of Dai',
    text:
      'The three Mawangdui tombs were built for Li Cang, his wife Xin Zhui and a younger family member. Excavated in 1972–1974, they yielded silk paintings, lacquerware, textiles, manuscripts and food remains.',
    place: 'Mawangdui, eastern Changsha',
    source: 'wikipedia-mawangdui',
  },
  {
    id: 'tang',
    year: 'Tang dynasty (618–907)',
    era: 'Tang',
    title: 'Kilns and export porcelain',
    text:
      'Changsha kilns produced underglaze-painted and inscribed ceramics that travelled through the river network and overseas trade. The city was a production and transport node, not only an administrative centre.',
    place: 'Tongguan kiln area, Changsha',
    source: 'wikipedia-changsha',
  },
  {
    id: 'song',
    year: '976',
    era: 'Song',
    title: 'Yuelu Academy founded',
    text:
      'A classical academy was established at the foot of Yuelu Mountain. After its 1165 rebuilding, Zhu Xi taught here and the academy became a major centre of Neo-Confucian learning.',
    place: 'Yuelu Mountain',
    source: 'wikipedia-yuelu',
  },
  {
    id: 'ming',
    year: 'Ming dynasty (1368–1644)',
    era: 'Ming',
    title: 'The walled city and Tianxin Pavilion',
    text:
      'The city wall was rebuilt and extended, and Tianxin Pavilion was founded. The surviving wall fragment beside the pavilion is the most visible trace of this defended city.',
    place: 'Tianxin, old city',
    source: 'wikipedia-changsha',
  },
  {
    id: 'qing',
    year: 'Late Qing',
    era: 'Qing',
    title: 'Rice, tea and a trading city',
    text:
      'Changsha became a major rice and tea trading centre linked to the Xiang River network. The old commercial lanes, guildhalls and river port shaped the city’s economy.',
    place: 'Xiang River port / old city',
    source: 'wikipedia-changsha',
  },
  {
    id: 'fire',
    year: '1938',
    era: 'Modern',
    title: 'The Wenxi Fire',
    text:
      'A devastating fire during the Second Sino-Japanese War destroyed much of the old city. The reconstruction that followed explains why so much of central Changsha is twentieth-century rather than pre-modern fabric.',
    place: 'Central Changsha',
    source: 'wikipedia-changsha',
  },
  {
    id: 'today',
    year: '21st century',
    era: 'Contemporary',
    title: 'A manufacturing, research and media city',
    text:
      'Changsha combines construction machinery, new materials, electronics, universities and a strong media sector. The Xiangjiang New Area, metro network and IFS skyline belong to this latest layer.',
    place: 'Changsha municipality',
    source: 'hunan-gov',
  },
]

export const MAWANGDUI_ARTIFACTS = [
  {
    id: 'silk-painting',
    name: 'T-shaped silk painting',
    chinese: 'T形帛画',
    category: 'Textile',
    description:
      'A large painted silk banner from Xin Zhui’s tomb, usually interpreted as a cosmological map connecting the underworld, the human world and the heavens. It is one of the most important Han paintings known.',
    why: 'It shows how a Han elite imagined the soul’s journey and the structure of the cosmos.',
    image: imageFor('culture-embroidery-detail'),
    imageNote: 'Representative textile detail, not the Mawangdui banner.',
  },
  {
    id: 'lacquerware',
    name: 'Lacquerware',
    chinese: '漆器',
    category: 'Vessel',
    description:
      'Bowls, cups, boxes and food containers coated in lacquer and painted with cloud, dragon and bird motifs. Many are inscribed with the owner’s name and workshop.',
    why: 'Lacquer preserved colours and forms that rarely survive from the Han world; it also documents elite dining and ritual.',
    image: imageFor('museum-artifact-bronze'),
    imageNote: 'Representative Han-era bronze vessel, not a Mawangdui lacquer piece.',
  },
  {
    id: 'textiles',
    name: 'Silk textiles and garments',
    chinese: '丝织品',
    category: 'Textile',
    description:
      'Fine silk, embroidered fabric, ribbons and garments from the tombs. The textiles show complex weaving, printing and embroidery techniques.',
    why: 'They are among the best-preserved Han textiles anywhere and document technical skill as well as fashion.',
    image: imageFor('culture-embroidery'),
    imageNote: 'Representative Chinese embroidery, not a Mawangdui textile.',
  },
  {
    id: 'manuscripts',
    name: 'Manuscripts on silk and bamboo',
    chinese: '帛书与竹简',
    category: 'Manuscript',
    description:
      'Texts covering philosophy, medicine, astronomy, military strategy and divination, including early versions of the Tao Te Ching and a chart of comets.',
    why: 'They changed the textual history of early China and show the breadth of a Han library.',
    image: imageFor('museum-figurine'),
    imageNote: 'Representative ancient Chinese figurine, not a Mawangdui manuscript.',
  },
  {
    id: 'xin-zhui',
    name: 'Xin Zhui, Lady Dai',
    chinese: '辛追',
    category: 'Person',
    description:
      'The wife of Li Cang, buried in Tomb No. 1. Her body was preserved with exceptional care, and her tomb contained food, clothing, cosmetics and household goods.',
    why: 'Her burial is the most complete surviving picture of a Han elite household in Changsha.',
    image: imageFor('museum-bronze-drum'),
    imageNote: 'Representative ancient bronze drum, not a portrait or burial object of Xin Zhui.',
  },
]

export const MAWANGDUI_NOTE =
  'Mawangdui object photography is not included here because no verified free-license image of the specific objects was available in this build. The cards are descriptions, not photographs of the artifacts; the Hunan Museum’s official site is the authoritative source.'
