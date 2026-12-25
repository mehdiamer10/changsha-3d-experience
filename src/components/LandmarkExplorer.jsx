import { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowRight, Compass, ExternalLink, Info, MapPin } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { useInView } from '../hooks/useInView.js'
import { LANDMARKS } from '../data/changsha.js'
import AppErrorBoundary from './ErrorBoundary.jsx'

const GeoCityExperience = lazy(() => import('../geo/GeoCityExperience.jsx'))

export default function LandmarkExplorer({ selectedId, onSelect, onNavigate, onOpenShowcase }) {
  const [sceneRef, sceneVisible] = useInView('250px', 0.02)
  const index = Math.max(0, LANDMARKS.findIndex((item) => item.id === selectedId))
  const landmark = LANDMARKS[index]

  const move = (direction) => {
    onSelect(LANDMARKS[(index + direction + LANDMARKS.length) % LANDMARKS.length].id)
  }

  return (
    <section className="section landmarks-section" id="landmarks">
      <div className="section-inner">
        <SectionTitle
          index="03"
          eyebrow="REAL CHANGSHA · GEOSPATIAL WORLD"
          title="Explore the real city"
          chinese="探索长沙"
          description="A CesiumJS digital-twin view of Changsha: real coordinates, terrain, streamed 3D buildings and aerial imagery. Switch to the clearly labelled fictional 2050 concept only when you want imagination, not geography."
        />

        {onOpenShowcase && (
          <div className="landmark-showcase-cta">
            <div>
              <strong>EXPLORE REAL CHANGSHA</strong>
              <span>Open the full-screen geospatial viewer with ten landmark presets and five camera modes.</span>
            </div>
            <button type="button" className="primary-button small" onClick={onOpenShowcase}>
              <Compass size={15} /> Launch immersive viewer
            </button>
          </div>
        )}

        <div className="landmark-layout" ref={sceneRef}>
          <div className="city-scene-card">
            <div className="city-scene-top">
              <span>REAL GEOGRAPHIC CITY · CESIUMJS</span>
              <div className="city-scene-badges">
                <Tag tone="cyan">REAL COORDINATES</Tag>
              </div>
            </div>
            <div className="city-scene-canvas">
              {sceneVisible ? (
                <AppErrorBoundary fallback={<div className="scene-fallback">3D city view unavailable — use the landmark list.</div>}>
                  <Suspense fallback={<div className="scene-loading"><span className="loading-ring" /> Loading geospatial environment…</div>}>
                    <GeoCityExperience selectedId={selectedId} onSelect={onSelect} onNavigate={onNavigate} />
                  </Suspense>
                </AppErrorBoundary>
              ) : (
                <div className="scene-loading"><span className="loading-ring" /> Loading geospatial environment…</div>
              )}
            </div>
            <div className="city-scene-bottom">
              <span>DRAG TO ORBIT · SCROLL TO ZOOM · CLICK A MARKER</span>
              <span>Real coordinates · streamed 3D data</span>
            </div>
          </div>

          <div className="landmark-sidebar">
            <div className="landmark-list" role="tablist" aria-label="Landmarks">
              {LANDMARKS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedId === item.id}
                  className={`landmark-list-item ${selectedId === item.id ? 'is-active' : ''}`}
                  onClick={() => onSelect(item.id)}
                >
                  <span className="landmark-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="landmark-list-names">
                    <strong>{item.name}</strong>
                    <small>{item.chinese}</small>
                  </span>
                  <span className="landmark-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="landmark-detail" delay={80}>
          <div className="landmark-image-wrap">
            <img src={landmark.image} alt={`${landmark.name}, Changsha`} loading="lazy" />
            <a className="photo-credit" href={landmark.credit} target="_blank" rel="noreferrer">
              Photo: Wikimedia Commons <ExternalLink size={11} />
            </a>
          </div>
          <div className="landmark-info">
            <div className="landmark-info-head">
              <div>
                <span className="mini-kicker">LANDMARK {String(index + 1).padStart(2, '0')} / {String(LANDMARKS.length).padStart(2, '0')}</span>
                <h3>{landmark.name}</h3>
                <span className="landmark-chinese">{landmark.chinese}</span>
              </div>
              <div className="landmark-nav">
                <button type="button" onClick={() => move(-1)} aria-label="Previous landmark"><ArrowLeft size={17} /></button>
                <button type="button" onClick={() => move(1)} aria-label="Next landmark"><ArrowRight size={17} /></button>
              </div>
            </div>

            <p className="landmark-tagline">“{landmark.tagline}”</p>

            <div className="landmark-meta">
              <span><MapPin size={14} /> {landmark.district}</span>
              <span><Info size={14} /> {landmark.period}</span>
            </div>

            <div className="landmark-text">
              <div><h4>Historical background</h4><p>{landmark.history}</p></div>
              <div><h4>Cultural importance</h4><p>{landmark.culture}</p></div>
              <div><h4>Visiting note</h4><p>{landmark.visit}</p></div>
            </div>

            <div className="landmark-facts">
              {landmark.facts.map((fact) => <span key={fact}>{fact}</span>)}
              <a
                href={`https://www.openstreetmap.org/?mlat=${landmark.lat}&mlon=${landmark.lon}#map=17/${landmark.lat}/${landmark.lon}`}
                target="_blank"
                rel="noreferrer"
              >
                {landmark.lat.toFixed(4)}° N, {landmark.lon.toFixed(4)}° E <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
