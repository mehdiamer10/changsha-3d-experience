import { useMemo, useState } from 'react'
import { CheckCircle2, HelpCircle, MapPinned, RotateCcw, Trophy, Users, XCircle } from 'lucide-react'
import { ProgressBar, Reveal, Tag } from './ui.jsx'
import { getAttraction } from '../data/atlas.js'

const CHALLENGES = [
  {
    id: 'river-island',
    clue: 'I am a long, narrow island in the middle of the Xiang River. My name comes from the orange groves once grown here.',
    answer: 'orange-isle',
    options: ['orange-isle', 'meixi-lake', 'taiping-street', 'yuelu-academy'],
    explanation: 'Orange Isle is about five kilometres long and sits in the Xiang River. The Youth Mao sculpture is at its southern end.',
  },
  {
    id: 'academy',
    clue: 'I was founded in 976, I am one of China’s four great academies, and Zhu Xi taught here after my 1165 rebuilding.',
    answer: 'yuelu-academy',
    options: ['hunan-university', 'yuelu-academy', 'kaifu-temple', 'hunan-museum'],
    explanation: 'Yuelu Academy was founded in 976 at the foot of Yuelu Mountain and is now part of Hunan University.',
  },
  {
    id: 'tombs',
    clue: 'I am an archaeological site with three Western Han tombs. My most famous burial is that of Xin Zhui, and my objects are displayed in Hunan Museum.',
    answer: 'mawangdui',
    options: ['tianxin-pavilion', 'mawangdui', 'ancient-city-walls', 'jia-yi-residence'],
    explanation: 'Mawangdui was excavated in 1972–1974. The finds include silk, lacquerware and manuscripts; the collection is at Hunan Museum.',
  },
  {
    id: 'food-street',
    clue: 'I am a narrow old-city lane south of Wuyi Square, known for snack stalls and for Jia Yi’s former residence.',
    answer: 'taiping-street',
    options: ['huangxing-road', 'pozi-street', 'taiping-street', 'wuyi-square'],
    explanation: 'Taiping Street is a historic pedestrian lane with restored shopfronts and the Jia Yi residence nearby.',
  },
  {
    id: 'tower',
    clue: 'I am a two-tower complex beside Wuyi Square. My taller tower is 452.1 metres and I opened in 2018.',
    answer: 'changsha-ifs',
    options: ['changsha-ifs', 'tianxin-pavilion', 'hunan-museum', 'kaifu-temple'],
    explanation: 'Changsha IFS has a 452.1 m T1 tower and a 308 m T2 tower. It opened in 2018.',
  },
]

export function DiscoveryChallenge({ onOpenPlace }) {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const challenge = CHALLENGES[index]
  const answer = getAttraction(challenge.answer)

  const choose = (id) => {
    if (choice !== null) return
    setChoice(id)
    if (id === challenge.answer) setScore((value) => value + 1)
  }

  const next = () => {
    if (index + 1 >= CHALLENGES.length) {
      setFinished(true)
      return
    }
    setIndex((value) => value + 1)
    setChoice(null)
  }

  const restart = () => {
    setIndex(0)
    setChoice(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <Reveal className="challenge-card glass-panel">
      <div className="challenge-head">
        <div>
          <span className="mini-kicker"><MapPinned size={13} /> LANDMARK DISCOVERY CHALLENGE</span>
          <h3>Which place am I?</h3>
        </div>
        <Tag tone="violet">{finished ? 'COMPLETE' : `${index + 1} / ${CHALLENGES.length}`}</Tag>
      </div>

      {finished ? (
        <div className="challenge-finished">
          <Trophy size={34} />
          <h4>{score} / {CHALLENGES.length} correct</h4>
          <p>{score === CHALLENGES.length ? 'You know the city.' : 'Restart and try the clues again, or open the Atlas to read the entries.'}</p>
          <button type="button" className="primary-button small" onClick={restart}><RotateCcw size={14} /> Play again</button>
        </div>
      ) : (
        <>
          <ProgressBar value={index + 1} max={CHALLENGES.length} />
          <p className="challenge-clue"><HelpCircle size={16} /> “{challenge.clue}”</p>
          <div className="challenge-options">
            {challenge.options.map((id) => {
              const place = getAttraction(id)
              const isAnswer = id === challenge.answer
              const picked = choice === id
              const state = choice === null ? '' : isAnswer ? 'is-correct' : picked ? 'is-wrong' : 'is-dim'
              return (
                <button key={id} type="button" className={state} onClick={() => choose(id)} disabled={choice !== null}>
                  <span>{place.chinese}</span>
                  <strong>{place.name}</strong>
                  {choice !== null && isAnswer && <CheckCircle2 size={16} />}
                  {choice !== null && picked && !isAnswer && <XCircle size={16} />}
                </button>
              )
            })}
          </div>
          {choice !== null && (
            <div className="challenge-feedback">
              <p><strong>{choice === challenge.answer ? 'Correct.' : 'Not quite.'}</strong> {challenge.explanation}</p>
              <div>
                <button type="button" className="secondary-button small" onClick={() => onOpenPlace(challenge.answer)}>
                  Read the {answer.name} page
                </button>
                <button type="button" className="primary-button small" onClick={next}>
                  {index + 1 === CHALLENGES.length ? 'See result' : 'Next clue'}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </Reveal>
  )
}

const POLL_OPTIONS = [
  { id: 'academy', label: 'Yuelu Academy', detail: 'History and education' },
  { id: 'orange-isle', label: 'Orange Isle', detail: 'River landscape' },
  { id: 'food', label: 'The food streets', detail: 'Taste and night life' },
  { id: 'ifs', label: 'Changsha IFS', detail: 'Modern skyline' },
]

export function AudiencePoll() {
  const [votes, setVotes] = useState(() => Object.fromEntries(POLL_OPTIONS.map((item) => [item.id, 0])))
  const [voted, setVoted] = useState(null)
  const total = useMemo(() => Object.values(votes).reduce((sum, value) => sum + value, 0), [votes])

  const vote = (id) => {
    if (voted) return
    setVotes((current) => ({ ...current, [id]: current[id] + 1 }))
    setVoted(id)
  }

  const reset = () => {
    setVotes(Object.fromEntries(POLL_OPTIONS.map((item) => [item.id, 0])))
    setVoted(null)
  }

  return (
    <Reveal className="poll-card glass-panel">
      <div className="challenge-head">
        <div>
          <span className="mini-kicker"><Users size={13} /> AUDIENCE VOTING</span>
          <h3>Which Changsha would you visit first?</h3>
        </div>
        <Tag tone="cyan">{total} VOTE{total === 1 ? '' : 'S'}</Tag>
      </div>
      <div className="poll-options">
        {POLL_OPTIONS.map((option) => {
          const count = votes[option.id]
          const percent = total ? Math.round((count / total) * 100) : 0
          return (
            <button
              key={option.id}
              type="button"
              className={voted === option.id ? 'is-voted' : ''}
              onClick={() => vote(option.id)}
              disabled={Boolean(voted)}
            >
              <span className="poll-label"><strong>{option.label}</strong><small>{option.detail}</small></span>
              <span className="poll-bar"><i style={{ width: `${percent}%` }} /></span>
              <span className="poll-count">{count} · {percent}%</span>
            </button>
          )
        })}
      </div>
      <div className="poll-footer">
        <p>{voted ? 'Vote recorded on this device. Ask the audience to vote one by one.' : 'Tap an option to vote. Results update immediately.'}</p>
        <button type="button" className="text-button" onClick={reset}><RotateCcw size={13} /> Reset poll</button>
      </div>
    </Reveal>
  )
}

