import { lazy, Suspense, useState } from 'react'
import { Compass, Info, MousePointer2, X } from 'lucide-react'
import AppErrorBoundary from '../ErrorBoundary.jsx'
import { preferredProvider } from '../../geo/geoConfig.js'
import { TOURS } from '../../data/experiences.js'

const GeoCityViewer = lazy(() => import('../../geo/GeoCityViewer.jsx'))

export default function VirtualTour() {
  const [active, setActive] = useState(TOURS[0].id)
  const [hotspot, setHotspot] = useState(null)
  const tour = TOURS.find((item) => item.id === active) || TOURS[0]

  const select = (id) => {
    setActive(id)
    setHotspot(null)
  }

  return (
    <div className="exp-tour">
      <div className="exp-tour-head">
        <div>
          <span className="mini-kicker"><Compass size={13} /> INTERACTIVE GEOGRAPHIC ORBIT</span>
          <h3>{tour.name}</h3>
          <p>{tour.summary}</p>
        </div>
        <div className="exp-tour-tabs" role="tablist" aria-label="360-degree tour locations">
          {TOURS.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === active} className={item.id === active ? 'is-active' : ''} onClick={() => select(item.id)}>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="exp-tour-stage">
        <AppErrorBoundary fallback={<div className="exp-fallback">The live geographic viewer is unavailable on this device.</div>}>
          <Suspense fallback={<div className="exp-loading"><span className="loading-ring" /> Streaming real-world imagery…</div>}>
            <GeoCityViewer
              key={tour.id}
              provider={preferredProvider()}
              autoIntro={false}
              focusId={tour.focus}
              focusNonce={1}
              compact
              showMarkers={false}
            />
          </Suspense>
        </AppErrorBoundary>

        {tour.hotspots.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`exp-hotspot ${hotspot?.title === item.title ? 'is-active' : ''}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            onClick={() => setHotspot(item)}
            aria-label={`Information: ${item.title}`}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}

        <div className="exp-tour-hint"><MousePointer2 size={13} /> Drag to orbit · scroll or pinch to zoom · tap a numbered hotspot</div>
        <div className="exp-tour-badge">LIVE CESIUMJS · REAL GEOGRAPHY</div>

        {hotspot && (
          <div className="exp-hotspot-card" role="status">
            <button type="button" onClick={() => setHotspot(null)} aria-label="Close hotspot"><X size={15} /></button>
            <span>POINT OF INTEREST</span>
            <strong>{hotspot.title}</strong>
            <p>{hotspot.text}</p>
          </div>
        )}
      </div>

      <div className="exp-honesty">
        <Info size={15} />
        <p>
          <strong>What this is:</strong> a full 360° orbit around real geographic coordinates, rendered from satellite imagery,
          terrain and OpenStreetMap buildings. <strong>What it is not:</strong> a photographic panorama. No licensed
          equirectangular street panorama was verified for these landmarks, so no ordinary photograph is presented as one.
        </p>
      </div>
    </div>
  )
}
