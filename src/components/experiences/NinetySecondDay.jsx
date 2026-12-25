import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Info, Pause, Play, RotateCcw } from 'lucide-react'
import AppErrorBoundary from '../ErrorBoundary.jsx'
import { preferredProvider } from '../../geo/geoConfig.js'
import { DAY_BEATS } from '../../data/experiences.js'

const GeoCityViewer = lazy(() => import('../../geo/GeoCityViewer.jsx'))
const TOTAL = DAY_BEATS.reduce((sum, beat) => sum + beat.seconds, 0)

const CUMULATIVE = DAY_BEATS.reduce((acc, beat) => {
  const start = acc.length ? acc[acc.length - 1].end : 0
  acc.push({ ...beat, start, end: start + beat.seconds })
  return acc
}, [])

export default function NinetySecondDay() {
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(false)
  const elapsedRef = useRef(0)
  const beat = CUMULATIVE.find((item) => elapsed >= item.start && elapsed < item.end) || CUMULATIVE[CUMULATIVE.length - 1]
  const progress = Math.min(100, (elapsed / TOTAL) * 100)

  useEffect(() => { elapsedRef.current = elapsed }, [elapsed])

  useEffect(() => {
    if (!playing) return undefined
    const timer = setInterval(() => {
      const next = elapsedRef.current + 0.1
      if (next >= TOTAL) {
        clearInterval(timer)
        setPlaying(false)
        setElapsed(TOTAL)
      } else {
        setElapsed(next)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [playing])

  const seek = (seconds) => { setElapsed(Math.max(0, Math.min(TOTAL, seconds))) }
  const restart = () => { setElapsed(0); setPlaying(true) }
  const beatIndex = useMemo(() => CUMULATIVE.findIndex((item) => item.id === beat.id), [beat.id])

  return (
    <div className="exp-dayfilm">
      <div className="exp-dayfilm-head">
        <div>
          <span className="mini-kicker">A DAY IN 90 SECONDS</span>
          <h3>Sunrise to night, one city</h3>
          <p>Eight cinematic beats follow a visitor from Yuelu Mountain to the river at night. Pause, scrub or jump to any moment.</p>
        </div>
        <div className="exp-dayfilm-clock">{String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(Math.floor(elapsed % 60)).padStart(2, '0')} / 01:30</div>
      </div>

      <div className="exp-dayfilm-stage">
        {beat.useCesium ? (
          <div className="exp-dayfilm-geo">
            <AppErrorBoundary fallback={<img src={beat.image.src} alt={beat.image.note || beat.label} />}>
              <Suspense fallback={<img src={beat.image.src} alt={beat.image.note || beat.label} />}>
                <GeoCityViewer provider={preferredProvider()} autoIntro={false} focusId="overview" focusNonce={1} compact showMarkers={false} />
              </Suspense>
            </AppErrorBoundary>
            <div className="exp-dayfilm-geo-label">LIVE CESIUMJS · REAL IMAGERY + OSM BUILDINGS</div>
          </div>
        ) : (
          <img key={beat.id} className="exp-dayfilm-image" src={beat.image.src} alt={beat.image.note || beat.label} />
        )}
        <div className="exp-dayfilm-shade" />
        <div className="exp-dayfilm-copy" key={`${beat.id}-copy`}>
          <span>{beat.time} · BEAT {String(beatIndex + 1).padStart(2, '0')} / {CUMULATIVE.length}</span>
          <h4>{beat.label}</h4>
          <p>{beat.text}</p>
        </div>
      </div>

      <div className="exp-dayfilm-controls">
        <button type="button" className="exp-dayfilm-play" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause sequence' : 'Play sequence'}>
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <button type="button" className="exp-dayfilm-reset" onClick={restart} aria-label="Restart sequence"><RotateCcw size={16} /></button>
        <div className="exp-dayfilm-track">
          <input type="range" min="0" max={TOTAL} step="0.1" value={elapsed} onChange={(event) => seek(Number(event.target.value))} aria-label="Sequence position" />
          <div className="exp-dayfilm-bars">
            {CUMULATIVE.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === beat.id ? 'is-active' : ''}
                style={{ flex: item.seconds }}
                onClick={() => seek(item.start + 0.1)}
                title={`${item.time} · ${item.label}`}
              >
                <span>{item.time}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="exp-dayfilm-percent">{Math.round(progress)}%</div>
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p><strong>Media:</strong> all stills come from the project’s credited image registry. The city beat mounts the real CesiumJS viewer with satellite imagery and OpenStreetMap buildings; it is not a generated city model.</p>
      </div>
    </div>
  )
}
