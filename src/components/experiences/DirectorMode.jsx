import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Crown, Info, MapPin, Radio, Send, Sparkles, Users } from 'lucide-react'
import { DIRECTOR_PLACES } from '../../data/experiences.js'

const CHANNEL = 'changsha-director-votes'
const STORAGE = 'changsha-director-votes'

function readVotes() {
  try { return JSON.parse(localStorage.getItem(STORAGE) || '{}') } catch { return {} }
}
function writeVotes(value) {
  try { localStorage.setItem(STORAGE, JSON.stringify(value)) } catch { /* storage may be disabled */ }
}
function useVoteChannel(onVote) {
  const channelRef = useRef(null)
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return undefined
    const channel = new BroadcastChannel(CHANNEL)
    channelRef.current = channel
    channel.onmessage = () => onVote()
    return () => { channel.close(); channelRef.current = null }
  }, [onVote])
  return channelRef
}

export function AudienceVote() {
  const [votes, setVotes] = useState(readVotes)
  const [submitted, setSubmitted] = useState(null)
  const refresh = useCallback(() => setVotes(readVotes()), [])
  const channel = useVoteChannel(refresh)

  const vote = (id) => {
    const next = { ...readVotes(), [id]: (readVotes()[id] || 0) + 1 }
    writeVotes(next)
    setVotes(next)
    setSubmitted(id)
    channel.current?.postMessage({ type: 'vote', id })
  }

  const total = Object.values(votes).reduce((sum, value) => sum + value, 0)

  return (
    <div className="audience-vote">
      <header className="audience-header">
        <div><Radio size={17} /> CHANGSHA · YOU ARE THE DIRECTOR</div>
        <span>AUDIENCE DEVICE</span>
      </header>
      <main className="audience-main">
        <span className="mini-kicker">CHOOSE THE NEXT DESTINATION</span>
        <h1>Where should we go next?</h1>
        <p>Your vote appears on the teacher’s screen. This is a local classroom demo — votes sync between tabs on this device or network origin.</p>
        <div className="audience-options">
          {DIRECTOR_PLACES.map((place) => (
            <button key={place.id} type="button" className={submitted === place.id ? 'is-voted' : ''} onClick={() => vote(place.id)}>
              <span><MapPin size={14} /> {place.label}</span>
              <small>{place.note}</small>
              <strong>{votes[place.id] || 0}</strong>
            </button>
          ))}
        </div>
        <div className="audience-footer">
          {submitted ? <p className="audience-thanks"><Send size={14} /> Vote recorded for <strong>{DIRECTOR_PLACES.find((p) => p.id === submitted)?.label}</strong>.</p> : <p>Waiting for your choice…</p>}
          <span>{total} vote{total === 1 ? '' : 's'} in this session</span>
        </div>
      </main>
    </div>
  )
}

export default function DirectorMode({ onFlyTo }) {
  const [votes, setVotes] = useState(readVotes)
  const [teacherMode, setTeacherMode] = useState(false)
  const [autoFly, setAutoFly] = useState(false)
  const [manual, setManual] = useState(DIRECTOR_PLACES[0].id)
  const flownRef = useRef(null)
  const refresh = useCallback(() => setVotes(readVotes()), [])
  const channel = useVoteChannel(refresh)

  const total = useMemo(() => Object.values(votes).reduce((sum, value) => sum + value, 0), [votes])
  const leader = useMemo(() => {
    const sorted = [...DIRECTOR_PLACES].sort((a, b) => (votes[b.id] || 0) - (votes[a.id] || 0))
    return sorted[0]
  }, [votes])
  const leadCount = votes[leader.id] || 0
  const voteUrl = useMemo(() => `${window.location.origin}${window.location.pathname}?director=1`, [])

  useEffect(() => {
    if (!autoFly || teacherMode || total === 0) return
    if (leadCount >= 3 && flownRef.current !== leader.id) {
      flownRef.current = leader.id
      onFlyTo?.(leader.id)
    }
  }, [autoFly, teacherMode, total, leadCount, leader.id, onFlyTo])

  const reset = () => {
    writeVotes({})
    setVotes({})
    flownRef.current = null
    channel.current?.postMessage({ type: 'reset' })
  }

  return (
    <div className="exp-director">
      <div className="exp-director-head">
        <div>
          <span className="mini-kicker"><Crown size={13} /> YOU ARE THE DIRECTOR</span>
          <h3>The audience chooses the next stop</h3>
          <p>Display the QR code on the projector. Vote results update live, then the teacher can fly the real Cesium camera to the winning place.</p>
        </div>
        <div className="exp-director-controls">
          <button type="button" className={teacherMode ? 'is-active' : ''} onClick={() => setTeacherMode((value) => !value)}>
            <Crown size={14} /> {teacherMode ? 'Teacher control ON' : 'Teacher control OFF'}
          </button>
          <button type="button" className={autoFly ? 'is-active' : ''} onClick={() => setAutoFly((value) => !value)} disabled={teacherMode}>
            <Sparkles size={14} /> {autoFly ? 'Auto-fly ON' : 'Auto-fly OFF'}
          </button>
          <button type="button" onClick={reset}>Reset votes</button>
        </div>
      </div>

      <div className="exp-director-layout">
        <aside className="exp-qr-card">
          <span className="mini-kicker">AUDIENCE ACCESS</span>
          <div className="exp-qr-frame"><QRCodeSVG value={voteUrl} size={168} bgColor="#ffffff" fgColor="#081721" level="M" /></div>
          <p>Scan to open the voting page on a phone or second screen.</p>
          <code>{voteUrl}</code>
          <small>Works on the same device or network origin. No votes leave this browser.</small>
        </aside>

        <div className="exp-director-main">
          <div className="exp-director-status">
            <div><Users size={16} /><strong>{total}</strong><span>votes cast</span></div>
            <div><MapPin size={16} /><strong>{leadCount}</strong><span>leading · {leader.label}</span></div>
          </div>

          <div className="exp-director-results">
            {DIRECTOR_PLACES.map((place) => {
              const count = votes[place.id] || 0
              const percent = total ? Math.round((count / total) * 100) : 0
              return (
                <button key={place.id} type="button" className={place.id === leader.id ? 'is-leading' : ''} onClick={() => setManual(place.id)}>
                  <span className="exp-result-label">{place.label}</span>
                  <span className="exp-result-bar"><i style={{ width: `${percent}%` }} /></span>
                  <strong>{percent}%</strong>
                </button>
              )
            })}
          </div>

          <div className="exp-director-fly">
            <span className="mini-kicker">{teacherMode ? 'TEACHER SELECTION' : `SELECTED · ${leader.label}`}</span>
            <select value={teacherMode ? manual : leader.id} onChange={(event) => setManual(event.target.value)} disabled={!teacherMode} aria-label="Destination for camera flight">
              {DIRECTOR_PLACES.map((place) => <option key={place.id} value={place.id}>{place.label}</option>)}
            </select>
            <button type="button" className="primary-button small" onClick={() => onFlyTo?.(teacherMode ? manual : leader.id)} disabled={!teacherMode && total === 0}>
              <MapPin size={14} /> Fly camera & open information
            </button>
          </div>
        </div>
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>Local demo:</strong> voting uses the browser’s BroadcastChannel and localStorage, so the teacher view and audience page must share the same origin. There is no server, no external survey tool and no anonymous data collection. After the flight, the destination’s educational page opens automatically.</p>
      </div>
    </div>
  )
}
