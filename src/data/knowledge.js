// Searchable knowledge index built from the same content used by the pages.
// The local AI demo retrieves from this index; it never invents an answer.
import { ATTRACTIONS } from './atlas.js'
import { DISHES } from './food.js'
import { CULTURE_ITEMS } from './culture.js'
import { HISTORY_TIMELINE, MAWANGDUI_ARTIFACTS } from './history.js'
import { MODERN_STATS, ECONOMY_SECTORS, TRANSPORT_MODES, UNIVERSITIES } from './modern.js'
import { DAY_PARTS } from './itinerary.js'
import { getSources } from './sources.js'

const DOCS = [
  ...ATTRACTIONS.map((item) => ({
    type: 'place',
    id: item.id,
    title: item.name,
    subtitle: `${item.chinese} · ${item.pinyin}`,
    text: [item.intro, item.history, item.culture, item.architecture, item.facts.join('. ')].join(' '),
    keywords: [item.name, item.chinese, item.pinyin, item.tagline, item.district, item.category, ...item.see],
    sources: item.sources,
    href: `#place/${item.id}`,
    image: item.image,
  })),
  ...DISHES.map((item) => ({
    type: 'dish',
    id: item.id,
    title: item.name,
    subtitle: `${item.chinese} · ${item.pinyin}`,
    text: [item.tagline, item.taste, item.culture, item.when, item.ingredients.join(', ')].join(' '),
    keywords: [item.name, item.chinese, item.pinyin, item.tagline, ...item.ingredients, ...item.locations],
    sources: item.sources,
    href: '#food',
    image: item.image,
  })),
  ...CULTURE_ITEMS.map((item) => ({
    type: 'culture',
    id: item.id,
    title: item.name,
    subtitle: `${item.chinese} · ${item.pinyin}`,
    text: [item.summary, item.detail, item.terms.map((term) => `${term[0]} ${term[1]} ${term[2]}`).join(' ')].join(' '),
    keywords: [item.name, item.chinese, item.pinyin, item.tag, item.summary, ...item.terms.map((term) => term[0])],
    sources: item.sources,
    href: '#culture',
    image: item.image,
  })),
  ...HISTORY_TIMELINE.map((item) => ({
    type: 'history',
    id: item.id,
    title: item.title,
    subtitle: `${item.year} · ${item.era}`,
    text: item.text,
    keywords: [item.title, item.era, item.year, item.place, item.text],
    sources: [item.source],
    href: '#history',
  })),
  ...MAWANGDUI_ARTIFACTS.map((item) => ({
    type: 'artifact',
    id: item.id,
    title: item.name,
    subtitle: `${item.chinese} · ${item.category}`,
    text: `${item.description} ${item.why}`,
    keywords: [item.name, item.chinese, item.category, item.description, item.why],
    sources: ['hunan-museum', 'wikipedia-mawangdui'],
    href: '#mawangdui',
  })),
  ...MODERN_STATS.map((item) => ({
    type: 'stat',
    id: `stat-${item.label}`,
    title: item.label,
    subtitle: `${item.value} · ${item.year}`,
    text: item.detail,
    keywords: [item.label, item.value, item.year, item.detail],
    sources: [item.source],
    href: '#modern',
  })),
  ...ECONOMY_SECTORS.map((item) => ({
    type: 'economy',
    id: item.id,
    title: item.title,
    subtitle: 'Economy and technology',
    text: item.text,
    keywords: [item.title, item.text],
    sources: ['hunan-gov', 'changsha-statistics'],
    href: '#modern',
  })),
  ...TRANSPORT_MODES.map((item) => ({
    type: 'transport',
    id: item.id,
    title: item.title,
    subtitle: 'Transport',
    text: `${item.text} ${item.tip}`,
    keywords: [item.title, item.text, item.tip],
    sources: ['changsha-metro', 'hunan-gov'],
    href: '#modern',
  })),
  ...UNIVERSITIES.map((item) => ({
    type: 'university',
    id: item.id,
    title: item.name,
    subtitle: item.chinese,
    text: `${item.note} Strengths: ${item.strength}.`,
    keywords: [item.name, item.chinese, item.note, item.strength],
    sources: ['hunan-university', 'csu', 'hunan-gov'],
    href: '#modern',
  })),
  ...DAY_PARTS.flatMap((part) =>
    part.stops.map((stop) => ({
      type: 'itinerary',
      id: `${part.id}-${stop.id}`,
      title: stop.title,
      subtitle: `${part.label} · ${stop.time}`,
      text: `${stop.text} ${stop.narration}`,
      keywords: [stop.title, part.label, part.theme, stop.text, stop.narration],
      sources: ['hunan-culture', 'osm'],
      href: '#oneday',
    })),
  ),
]

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'what', 'which', 'who', 'why', 'how',
  'of', 'in', 'on', 'at', 'to', 'for', 'and', 'or', 'about', 'tell', 'me', 'can', 'you',
  'please', 'does', 'do', 'did', 'it', 'this', 'that', 'with', 'from', 'should', 'i',
])

const SYNONYMS = {
  food: ['dish', 'eat', 'cuisine', 'snack', 'restaurant', 'taste', 'flavour', 'flavor'],
  history: ['historical', 'dynasty', 'ancient', 'old', 'past', 'timeline'],
  museum: ['gallery', 'collection', 'exhibition', 'mawangdui'],
  opera: ['performance', 'theatre', 'theater', 'stage'],
  river: ['xiang', 'water', 'bank', 'waterfront'],
  architecture: ['building', 'house', 'roof', 'courtyard', 'lane'],
  university: ['campus', 'college', 'education', 'student'],
  transport: ['metro', 'train', 'airport', 'travel', 'getting around'],
  modern: ['economy', 'technology', 'development', 'innovation'],
}

function normalise(value) {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ').trim()
}

function tokens(query) {
  const base = normalise(query).split(/\s+/).filter((word) => word.length > 1 && !STOP_WORDS.has(word))
  const expanded = new Set(base)
  for (const [key, list] of Object.entries(SYNONYMS)) {
    if (base.includes(key) || list.some((word) => base.includes(word))) {
      expanded.add(key)
      list.forEach((word) => expanded.add(word))
    }
  }
  return [...expanded]
}

function scoreDoc(doc, queryTokens) {
  const haystack = normalise([doc.title, doc.subtitle, doc.text, ...(doc.keywords || [])].join(' '))
  const title = normalise(doc.title)
  let score = 0
  for (const token of queryTokens) {
    if (!token) continue
    if (title.includes(token)) score += 12
    if (haystack.includes(token)) score += 4
    const matches = haystack.split(token).length - 1
    score += Math.min(matches, 4)
  }
  return score
}

export function searchKnowledge(query, limit = 3) {
  const queryTokens = tokens(query)
  if (!queryTokens.length) return []
  return DOCS
    .map((doc) => ({ doc, score: scoreDoc(doc, queryTokens) }))
    .filter((item) => item.score > 5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => ({ ...item.doc, score: item.score }))
}

const INTENTS = [
  {
    test: /(which|what).*(museum|gallery)/i,
    answer:
      'Start with Hunan Museum for the Mawangdui collection, then use the City Atlas entries for Tianxin Pavilion and Kaifu Temple if you want smaller heritage sites. The museum is the only one of these with a major archaeological collection; the others are historic sites rather than museums.',
    docs: ['hunan-museum', 'mawangdui'],
  },
  {
    test: /(different|unique|special).*(changsha|city)|what makes changsha/i,
    answer:
      'Changsha combines a very long urban history with a unusually public food and night culture. The Xiang River and Yuelu Mountain give it a strong geographic identity; Yuelu Academy gives it a thousand-year educational lineage; and the modern city is a manufacturing, research and media centre. The result is a city that feels both old and young at the same time.',
    docs: ['xiangjiang-river', 'yuelu-academy', 'changsha-ifs'],
  },
  {
    test: /(hunan cuisine|hunan food|what is special about.*food)/i,
    answer:
      'Hunan cuisine is known for direct chilli heat, salt, smoke and preserved ingredients. Unlike Sichuan cuisine, it is less about numbing peppercorn and more about fresh or dried chilli, fermented beans and pickles. In Changsha, the everyday expression is rice noodles, stir-fried pork with chilli, steamed fish head and street snacks such as stinky tofu.',
    docs: ['fried-pork-chilli', 'steamed-fish-head', 'stinky-tofu'],
  },
  {
    test: /(most famous|signature|must try|should i eat|local dishes)/i,
    answer:
      'The essential Changsha list is stinky tofu, rice noodles, spicy crayfish in season, fried pork with chilli, steamed fish head with chopped chilli, tangyou baba and zimei tuanzi. Start with the street snacks, then sit down for the fish head and the pork.',
    docs: ['stinky-tofu', 'changsha-rice-noodles', 'spicy-crayfish'],
  },
]

export function answerFromKnowledge(question) {
  const intent = INTENTS.find((item) => item.test.test(question))
  if (intent) {
    const docs = intent.docs.map((id) => DOCS.find((doc) => doc.id === id)).filter(Boolean)
    return {
      answer: intent.answer,
      docs,
      sources: uniqueSources(docs.flatMap((doc) => doc.sources || [])),
      matched: true,
    }
  }

  const matches = searchKnowledge(question, 3)
  if (!matches.length) {
    return {
      answer:
        'I could not find that in the verified content yet. Try a place (Orange Isle, Yuelu Academy, Hunan Museum, Taiping Street), a dish (stinky tofu, rice noodles, steamed fish head), a tradition (flower-drum opera, Xiang embroidery) or a period (Mawangdui, the 1938 fire).',
      docs: [],
      sources: [],
      matched: false,
    }
  }

  const top = matches[0]
  const extra = matches.slice(1, 3)
  const answer = [
    top.text.split(/(?<=\.)\s+/).slice(0, 3).join(' '),
    extra.length ? `Related: ${extra.map((doc) => doc.title).join(', ')}.` : '',
  ].filter(Boolean).join(' ')

  return {
    answer,
    docs: matches,
    sources: uniqueSources(matches.flatMap((doc) => doc.sources || [])),
    matched: true,
  }
}

function uniqueSources(ids) {
  return [...new Set(ids)].map((id) => getSources([id])[0]).filter(Boolean)
}

export const KNOWLEDGE_DOCS = DOCS

export const SUGGESTED_QUESTIONS = [
  'What is the history of Orange Isle?',
  'Why is Yuelu Academy important?',
  'What is special about Hunan cuisine?',
  'Which museums should I visit?',
  'What makes Changsha different from other Chinese cities?',
  'What is Mawangdui?',
  'What is Flower-Drum Opera?',
  'What are the most famous local dishes?',
]
