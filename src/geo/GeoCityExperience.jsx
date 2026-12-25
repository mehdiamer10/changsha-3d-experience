import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Bot, Globe2, Layers3, Sparkles, WandSparkles } from 'lucide-react'
import { GOOGLE_MAPS_API_KEY, PROVIDERS, preferredProvider } from './geoConfig.js'
import AppErrorBoundary from '../components/ErrorBoundary.jsx'

const GeoCityViewer = lazy(() => import('./GeoCityViewer.jsx'))
const CityWorld = lazy(() => import('../city/CityWorld.jsx'))

export default function GeoCityExperience({ selectedId, onSelect, onNavigate }) {
  const [mode, setMode] = useState('real')
  const [provider, setProvider] = useState(preferredProvider())
  const [providerStatus, setProviderStatus] = useState(null)
  // Incrementing nonce lets the viewer re-trigger its camera flight every time
  // the visitor picks a different landmark.
  const [focusNonce, setFocusNonce] = useState(0)
  const lastSelected = useRef(selectedId)

  useEffect(() => {
    if (selectedId && selectedId !== lastSelected.current) {
      lastSelected.current = selectedId
      setFocusNonce((value) => value + 1)
    }
  }, [selectedId])

  return (
    <div className="geo-experience">
      <div className="geo-mode-switch">
        <button type="button" className={mode === 'real' ? 'is-active' : ''} onClick={() => setMode('real')}>
          <Globe2 size={15} /> Real Changsha · {provider === 'google' ? 'Google 3D Tiles' : provider === 'cesium-osm' ? 'Cesium OSM' : 'Imagery'}
        </button>
        <button type="button" className={mode === 'future' ? 'is-active' : ''} onClick={() => setMode('future')}>
          <WandSparkles size={15} /> Changsha 2050 · fictional concept
        </button>
      </div>

      {mode === 'real' ? (
        <>
          <div className="geo-provider-switch">
            <span><Layers3 size={12} /> DATA PROVIDER</span>
            {Object.values(PROVIDERS).map((item) => (
              <button
                key={item.id}
                type="button"
                className={provider === item.id ? 'is-active' : ''}
                onClick={() => setProvider(item.id)}
                title={item.description}
              >
                {item.short}{item.id === 'google' && !GOOGLE_MAPS_API_KEY ? ' · KEY REQUIRED' : ''}
              </button>
            ))}
          </div>
          <p className="geo-mode-note">
            Real coordinates, real terrain and real imagery. {provider === 'cesium-osm'
              ? 'OSM building geometry is accurate in location but is not photogrammetric photographic detail.'
              : provider === 'google'
                ? 'Google Photorealistic 3D Tiles require a billable Map Tiles API key and confirmed Changsha coverage.'
                : 'Imagery-only mode shows no 3D buildings. Choose another provider for building geometry.'}
            {' '}Use “Compare” for the AI-generated future mode.
          </p>
          <div className="geo-viewer-shell">
            <AppErrorBoundary fallback={<div className="scene-fallback">The geospatial viewer could not start. Check WebGL and provider credentials.</div>}>
              <Suspense fallback={<div className="geo-overlay"><span className="loading-ring" /> Loading Cesium geospatial engine…</div>}>
                <GeoCityViewer
                  provider={provider}
                  focusId={selectedId}
                  focusNonce={focusNonce}
                  autoIntro
                  showMarkers
                  onSelectLandmark={onSelect}
                  onStatus={setProviderStatus}
                />
              </Suspense>
            </AppErrorBoundary>
          </div>
          <div className="geo-actions">
            <button type="button" onClick={() => onNavigate('evolution')}><Sparkles size={14} /> Compare eras</button>
            <button type="button" onClick={() => onNavigate('assistant')}><Bot size={14} /> Ask the AI guide</button>
            <span>{providerStatus?.state === 'ready' ? '3D data streaming' : providerStatus?.state === 'error' ? 'Provider error — see banner' : 'Loading provider…'}</span>
          </div>
        </>
      ) : (
        <>
          <div className="fictional-mode-banner">
            <WandSparkles size={16} /> FICTIONAL AI-GENERATED VISUALIZATION · NOT THE REAL CITY · NOT AN OFFICIAL PLAN
          </div>
          <div className="geo-viewer-shell">
            <AppErrorBoundary fallback={<div className="scene-fallback">The fictional city view could not start.</div>}>
              <Suspense fallback={<div className="scene-loading"><span className="loading-ring" /> Loading fictional city…</div>}>
                <CityWorld selectedId={selectedId} onSelect={onSelect} onNavigate={onNavigate} />
              </Suspense>
            </AppErrorBoundary>
          </div>
        </>
      )}
    </div>
  )
}
