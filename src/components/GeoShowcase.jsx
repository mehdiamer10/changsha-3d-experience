import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight, Camera, Compass, Expand, Globe2, Info, Layers3, Maximize2, Minimize2, X,
} from 'lucide-react'
import AppErrorBoundary from './ErrorBoundary.jsx'
import { CAMERA_MODES, REAL_CITY_PLACES, preferredProvider } from '../geo/geoConfig.js'

const GeoCityViewer = lazy(() => import('../geo/GeoCityViewer.jsx'))

export default function GeoShowcase({ onClose, onOpenPlace }) {
  const [selected, setSelected] = useState(REAL_CITY_PLACES[3])
  const [focusNonce, setFocusNonce] = useState(1)
  const [cameraMode, setCameraMode] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [provider, setProvider] = useState(preferredProvider)
  const rootRef = useRef(null)

  const flyTo = useCallback((place) => {
    setSelected(place)
    setCameraMode(null)
    setFocusNonce((value) => value + 1)
  }, [])

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    onClose?.()
  }, [onClose])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await rootRef.current?.requestFullscreen?.()
    } catch {
      // The fixed overlay remains immersive without browser fullscreen.
    }
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); close() }
      if (event.key.toLowerCase() === 'f') toggleFullscreen()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onChange)
      document.body.style.overflow = previous
    }
  }, [close, toggleFullscreen])

  return (
    <div className="geo-showcase" ref={rootRef} role="dialog" aria-modal="true" aria-label="Explore Real Changsha">
      <header className="geo-showcase-header">
        <div className="geo-showcase-brand">
          <Globe2 size={20} />
          <div><strong>EXPLORE REAL CHANGSHA</strong><span>Real coordinates · real imagery · honest providers</span></div>
        </div>
        <div className="geo-showcase-tools">
          <button type="button" onClick={toggleFullscreen} title="Toggle fullscreen (F)">
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />} <span>Fullscreen</span>
          </button>
          <button type="button" onClick={close} title="Close (Esc)"><X size={18} /></button>
        </div>
      </header>

      <div className="geo-showcase-body">
        <aside className="geo-showcase-sidebar">
          <span className="mini-kicker"><Compass size={13} /> TEN REAL DESTINATIONS</span>
          <div className="geo-showcase-list" role="listbox" aria-label="Changsha destinations">
            {REAL_CITY_PLACES.map((place) => (
              <button
                key={place.id}
                type="button"
                role="option"
                aria-selected={place.id === selected.id}
                className={place.id === selected.id ? 'is-active' : ''}
                onClick={() => flyTo(place)}
              >
                <span className="geo-showcase-index">{String(REAL_CITY_PLACES.indexOf(place) + 1).padStart(2, '0')}</span>
                <span className="geo-showcase-names">
                  <strong>{place.name}</strong>
                  <small>{place.chinese} · {place.pinyin}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="geo-showcase-place-card">
            <img src={selected.image} alt={selected.name} />
            <div>
              <span><Info size={12} /> {selected.chinese} · {selected.pinyin}</span>
              <strong>{selected.name}</strong>
              <p>{selected.note}</p>
              <small>Photograph: {selected.credit}</small>
              <button type="button" onClick={() => onOpenPlace?.(selected.id)}>
                Full educational page <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </aside>

        <main className="geo-showcase-main">
          <div className="geo-showcase-controls">
            <div className="geo-showcase-modes">
              <Camera size={14} />
              {CAMERA_MODES.map((item) => (
                <button key={item.id} type="button" className={cameraMode === item.id ? 'is-active' : ''} onClick={() => { setCameraMode(null); requestAnimationFrame(() => setCameraMode(item.id)) }} title={item.subtitle}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="geo-showcase-provider">
              <Layers3 size={14} />
              <select value={provider} onChange={(event) => setProvider(event.target.value)} aria-label="Data provider">
                <option value="google">Google Photorealistic 3D (key required)</option>
                <option value="cesium-osm">Cesium OSM Buildings (not photogrammetric)</option>
                <option value="imagery">Imagery only</option>
              </select>
            </div>
          </div>

          <div className="geo-showcase-viewer">
            <AppErrorBoundary fallback={<div className="geo-showcase-fallback">The geographic viewer could not start on this device.</div>}>
              <Suspense fallback={<div className="geo-showcase-fallback">Loading the geographic renderer…</div>}>
                <GeoCityViewer
                  key={provider}
                  provider={provider}
                  focusId={selected.id}
                  focusNonce={focusNonce}
                  cameraMode={cameraMode}
                  showMarkers
                  onProviderChange={setProvider}
                  onStatus={(status) => {
                    const badge = document.querySelector('.geo-showcase-status')
                    if (badge) badge.textContent = `${status.provider || provider} · ${status.state}`
                  }}
                />
              </Suspense>
            </AppErrorBoundary>
          </div>

          <div className="geo-showcase-footer">
            <Expand size={13} /> Drag to orbit · scroll to tilt/zoom · click a marker · <span className="geo-showcase-status">{provider} · loading</span>
          </div>
        </main>
      </div>
    </div>
  )
}
