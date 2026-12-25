import { ArrowDownRight, Compass, Play, Sparkles } from 'lucide-react'
import GlobeCanvas from './GlobeCanvas.jsx'
import { CITY } from '../data/changsha.js'

const PHASE_LABELS = {
  world: { title: 'GLOBAL LOCATION', detail: 'EARTH VIEW' },
  china: { title: 'ZOOMING TO CHINA', detail: 'HUNAN PROVINCE' },
  changsha: { title: 'ARRIVING IN CHANGSHA', detail: '28.23° N · 112.94° E' },
}

export default function Hero({ phase, autoRotate, onToggleRotate, onStart, onExplore, onReset, onOpenAtlas }) {
  const label = PHASE_LABELS[phase] || PHASE_LABELS.world

  return (
    <section className="hero" id="top">
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15} /> A COMPUTER SCIENCE &amp; GEOSPATIAL DEMONSTRATION</div>
        <p className="overline">CHANGSHA — THE LIVING 3D CITY</p>
        <h1>
          Enter
          <span>Changsha.</span>
        </h1>
        <p className="hero-subtitle">A journey through 3,000 years of history, culture, food and innovation.</p>
        <p className="description">
          A real river city, explored through CesiumJS geospatial data, a searchable atlas of twenty-one places,
          a food and culture database, and an AI guide grounded in the same verified content.
        </p>

        <div className="hero-actions">
          <button type="button" className="primary-button" onClick={onStart}>
            <Play size={17} fill="currentColor" /> Start the journey
          </button>
          <button type="button" className="secondary-button" onClick={onOpenAtlas || onExplore}>
            Open the City Atlas <ArrowDownRight size={17} />
          </button>
        </div>

        <div className="hero-controls">
          <button type="button" className="text-button" onClick={onToggleRotate}>
            <Compass size={15} /> {autoRotate ? 'Pause globe rotation' : 'Resume globe rotation'}
          </button>
          <button type="button" className="text-button" onClick={onExplore}>
            Explore the 3D city <ArrowDownRight size={14} />
          </button>
          <button type="button" className="text-button" onClick={onReset}>
            Reset view
          </button>
        </div>

        <div className="coordinates">
          <span>{CITY.lat}° N</span>
          <span className="coordinate-divider" />
          <span>{CITY.lon}° E</span>
          <span className="coordinate-divider" />
          <span>HUNAN · CHINA</span>
        </div>
      </div>

      <div className="globe-panel" id="earth">
        <div className="globe-heading">
          <span>NULL / {label.title}</span>
          <span className="live-status"><i /> {label.detail}</span>
        </div>
        <div className="globe-canvas">
          <GlobeCanvas phase={phase} autoRotate={autoRotate} onSelect={onExplore} />
          <div className="globe-caption">
            <span className="caption-line" />
            <div>
              <strong>CHANGSHA, CHINA</strong>
              <small>HUNAN PROVINCE · {CITY.label}</small>
            </div>
          </div>
          <div className="globe-badge">REAL-TIME 3D · DRAG TO ROTATE · SCROLL TO ZOOM</div>
        </div>
        <div className="globe-footer">
          <span>EARTH TEXTURE · NASA-DERIVED PUBLIC DATA</span>
          <span>CHINA / HUNAN OVERLAYS · GEOMETRIC</span>
        </div>
      </div>
    </section>
  )
}
