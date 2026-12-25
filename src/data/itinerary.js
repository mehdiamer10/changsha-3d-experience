// ONE DAY IN CHANGSHA — a suggested itinerary, not live transit directions.
// Travel times are estimates for a relaxed visit and should be checked on the day.
import { imageFor } from './images.js'
import { LAST_VERIFIED } from './sources.js'

export const DAY_PARTS = [
  {
    id: 'morning',
    label: 'Morning',
    time: '07:30–12:00',
    chinese: '清晨',
    theme: 'Mountain, academy and a bowl of noodles',
    summary: 'Start on the west bank with the city’s green ridge and its thousand-year classroom, then eat breakfast the way Changsha does.',
    stops: [
      {
        id: 'yuelu-mountain',
        placeId: 'yuelu-mountain',
        time: '07:30',
        title: 'Climb Yuelu Mountain',
        text: 'Enter from the Hunan University side and walk up through woodland. The path is steep in places but short; the reward is the view back across the Xiang River to the city.',
        duration: '1.5 hours',
        travel: 'Metro + walk from the centre',
        narration:
          'Begin early, before the heat and the crowds. Yuelu is not a wilderness mountain; it is a civic park, used every morning by people who live here.',
        image: imageFor('yuelu-hills'),
      },
      {
        id: 'aiwan-pavilion',
        placeId: 'aiwan-pavilion',
        time: '09:00',
        title: 'Aiwan Pavilion',
        text: 'Detour to the pavilion in Qingfeng Gorge. Read the poem behind its name, then continue down toward the academy.',
        duration: '30 minutes',
        travel: 'Walk on the mountain path',
        narration:
          'The pavilion is small, but the name carries a whole literary landscape: maple trees, autumn, and the refusal to hurry.',
        image: imageFor('aiwan-pavilion'),
      },
      {
        id: 'yuelu-academy',
        placeId: 'yuelu-academy',
        time: '10:00',
        title: 'Yuelu Academy',
        text: 'Walk through the courtyards and lecture hall of the academy founded in 976. This is the intellectual anchor of the whole city.',
        duration: '1 hour',
        travel: 'Walk downhill',
        narration:
          'The academy is still part of Hunan University. That continuity is the point: a thousand-year classroom, not a fossil.',
        image: imageFor('yuelu-academy'),
      },
      {
        id: 'rice-noodles',
        placeId: 'changsha-rice-noodles',
        time: '11:30',
        title: 'Changsha rice noodles',
        text: 'Find a neighbourhood noodle shop near the university and order a bowl of rice noodles with braised pork and pickles.',
        duration: '45 minutes',
        travel: 'Walk to the university district',
        narration:
          'This is the city’s real breakfast. Order at the counter, add chilli and pickles, and eat quickly like everyone else.',
        image: imageFor('food-rice-noodles'),
      },
    ],
  },
  {
    id: 'midday',
    label: 'Midday',
    time: '12:30–16:00',
    chinese: '正午',
    theme: 'Mawangdui and the Han world',
    summary: 'Cross the river to the Hunan Museum and spend the hottest hours with the Mawangdui collection.',
    stops: [
      {
        id: 'hunan-museum',
        placeId: 'hunan-museum',
        time: '13:00',
        title: 'Hunan Museum',
        text: 'Reserve a timed entry in advance. Start with the Mawangdui galleries: the T-shaped silk painting, lacquerware and textiles.',
        duration: '2 hours',
        travel: 'Metro / taxi across the river',
        narration:
          'The museum is the best introduction to Hunan’s deep history. Give the Mawangdui rooms time; they are the reason to come.',
        image: imageFor('hunan-museum'),
      },
      {
        id: 'mawangdui',
        placeId: 'mawangdui',
        time: '15:00',
        title: 'The Mawangdui story',
        text: 'Use the museum’s displays to understand the three tombs, the family buried there and the objects that survived.',
        duration: '1 hour',
        travel: 'Within the museum',
        narration:
          'Mawangdui is not a treasure hunt. It is a household preserved: food, clothes, medicine, books and a cosmology.',
        image: imageFor('museum-artifact-bronze'),
      },
    ],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    time: '16:30–19:00',
    chinese: '午后',
    theme: 'Old lanes, temple and snacks',
    summary: 'Return to the old city for Taiping Street, Fire God Palace and the food streets around Pozi Street.',
    stops: [
      {
        id: 'taiping-street',
        placeId: 'taiping-street',
        time: '16:30',
        title: 'Taiping Street',
        text: 'Walk the narrow lane south from Wuyi Square. Look at the shopfront rhythm, the courtyards and Jia Yi’s former residence.',
        duration: '45 minutes',
        travel: 'Metro to Wuyi Square + walk',
        narration:
          'This is the old commercial city at pedestrian scale. It is restored, but the pattern of lanes and shopfronts is real.',
        image: imageFor('taiping-street'),
      },
      {
        id: 'fire-god-palace',
        placeId: 'fire-god-palace',
        time: '17:30',
        title: 'Fire God Palace',
        text: 'Visit the temple courtyards and then join the snack hall for stinky tofu and other Changsha small eats.',
        duration: '1 hour',
        travel: 'Walk',
        narration:
          'Temple and kitchen in one complex. This is a very Changsha combination: incense, noise and something frying.',
        image: imageFor('changsha-heritage'),
      },
      {
        id: 'pozi-street',
        placeId: 'pozi-street',
        time: '18:30',
        title: 'Pozi Street',
        text: 'Continue into Pozi Street for more snacks. Share several small portions rather than committing to one restaurant.',
        duration: '45 minutes',
        travel: 'Walk',
        narration:
          'The street is the menu. Queue where the locals queue, and eat standing up.',
        image: imageFor('culture-lanterns'),
      },
    ],
  },
  {
    id: 'evening',
    label: 'Evening',
    time: '19:30–22:30',
    chinese: '夜晚',
    theme: 'River, skyline and the modern city',
    summary: 'Finish on Orange Isle and at Wuyi Square, then walk to the river for the skyline.',
    stops: [
      {
        id: 'orange-isle',
        placeId: 'orange-isle',
        time: '19:30',
        title: 'Orange Isle at dusk',
        text: 'Take Metro Line 2 to the island and walk toward the southern tip. The light is best just before sunset.',
        duration: '1 hour',
        travel: 'Metro Line 2',
        narration:
          'The island gives you the city from the middle of the river. It is the best place to understand the geography of Changsha.',
        image: imageFor('orange-isle-statue'),
      },
      {
        id: 'wuyi-square',
        placeId: 'wuyi-square',
        time: '20:45',
        title: 'Wuyi Square and IFS',
        text: 'Return to the centre for the evening crowd. Walk from the square to the IFS podium and look up at the towers.',
        duration: '45 minutes',
        travel: 'Metro Line 2',
        narration:
          'This is the contemporary city: retail, metro, glass towers and a crowd that stays out late.',
        image: imageFor('wuyi-square'),
      },
      {
        id: 'river-skyline',
        placeId: 'xiangjiang-river',
        time: '21:30',
        title: 'Xiangjiang skyline',
        text: 'Walk to the riverfront for the lit skyline and the bridges. End the day with the view that organises the whole city.',
        duration: '1 hour',
        travel: 'Walk',
        narration:
          'The river is where the day ends. Look west to Yuelu, east to the towers, and you have the whole itinerary in one frame.',
        image: imageFor('xiangjiang-aerial'),
      },
    ],
  },
]

export const ITINERARY_NOTE =
  'Travel times are estimates for a relaxed day and assume metro use. Opening hours, ticketing and transport should be checked on the day. The route is a suggested sequence, not live navigation.'

export const ITINERARY_STOPS = DAY_PARTS.flatMap((part) =>
  part.stops.map((stop) => ({ ...stop, part: part.id, partLabel: part.label })),
)

export const ITINERARY_LAST_VERIFIED = LAST_VERIFIED
