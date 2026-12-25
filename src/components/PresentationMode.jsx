import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, Clock3, Compass, Expand,
  FlaskConical, Globe2, MapPin, Maximize2, Minimize2, NotebookPen, Sparkles, TrainFront, X,
} from 'lucide-react'
import GlobeCanvas from './GlobeCanvas.jsx'
import AppErrorBoundary from './ErrorBoundary.jsx'
import { PRESENTATION, PRESENTATION_DATA, PRESENTER_GUIDE } from '../data/presentation.js'
import { imageFor } from '../data/images.js'
import { getSources } from '../data/sources.js'
import { GEO_SEQUENCE, preferredProvider } from '../geo/geoConfig.js'

const GeoCityViewer = lazy(() => import('../geo/GeoCityViewer.jsx'))

const nightImage = imageFor('changsha-dusk')
const skylineImage = imageFor('changsha-buildings')
const riverImage = imageFor('xiangjiang-aerial')

function imageListFor(scene) {
  if (!scene) return []
  switch (scene.visual) {
    case 'opening':
    case 'closing':
      return [nightImage.src, skylineImage.src]
    case 'image':
      return [scene.image?.src].filter(Boolean)
    case 'mawangdui':
      return PRESENTATION_DATA.artifacts.map((item) => item.image.src)
    case 'landmarks':
    case 'heritage':
    case 'atlas':
      return (scene.visual === 'heritage'
        ? PRESENTATION_DATA.heritage
        : scene.visual === 'atlas' ? PRESENTATION_DATA.streets : PRESENTATION_DATA.places)
        .map((place) => place.image.src)
    case 'food':
      return PRESENTATION_DATA.food.map((dish) => dish.image.src)
    case 'culture':
      return PRESENTATION_DATA.culture.map((item) => item.image.src)
    case 'timeline':
      return [imageFor('museum-artifact-bronze').src]
    case 'modern':
      return [skylineImage.src]
    case 'transport':
      return [imageFor('changsha-square').src]
    case 'itinerary':
      return [nightImage.src, riverImage.src]
    default:
      return []
  }
}

function FrameImage({ image, alt, className = '', style, eager = true }) {
  const [failed, setFailed] = useState(false)
  if (!image?.src || failed) {
    return <div className={`frame-image-fallback ${className}`} style={style} aria-hidden="true"><span>CHANGSHA</span></div>
  }
  return (
    <img
      className={className}
      src={image.src}
      alt={alt || image.note || image.credit || ''}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

function ImageCredit({ image, className = '' }) {
  if (!image?.page) return null
  return (
    <a className={`scene-credit ${className}`} href={image.page} target="_blank" rel="noreferrer">
      {image.credit} · {image.license}
    </a>
  )
}

function SceneCopy({ scene, inverted = false }) {
  return (
    <div className={`scene-copy ${inverted ? 'is-overlay is-inverted' : ''}`}>
      <span className="scene-kicker">{scene.kicker}</span>
      <h1>{scene.title}</h1>
      <p>{scene.body}</p>
    </div>
  )
}

function Vignette({ strong = false }) {
  return <div className={`scene-vignette ${strong ? 'is-strong' : ''}`} aria-hidden="true" />
}

function SceneVisual({ scene, phase, setPhase, onSelectLandmark, onClose }) {
  const [geoStep, setGeoStep] = useState(0)

  useEffect(() => {
    if (scene.visual !== 'geofly') return undefined
    const timers = GEO_SEQUENCE.slice(1).map((_, index) => setTimeout(() => setGeoStep(index + 1), (index + 1) * 3200))
    return () => timers.forEach(clearTimeout)
  }, [scene.visual, scene.id])

  if (scene.visual === 'opening') {
    return (
      <div className="scene-full scene-opening">
        <div className="scene-full-media scene-media-ken"><FrameImage image={nightImage} alt="Changsha at dusk, with the Xiangjiang River and city skyline" /></div>
        <Vignette strong />
        <div className="scene-opening-content">
          <span className="scene-opening-eyebrow">A DIGITAL CITY MUSEUM · HUNAN, CHINA</span>
          <h1 className="scene-opening-title"><span>CHANGSHA</span><em>THE LIVING 3D CITY</em></h1>
          <div className="scene-opening-rule" />
          <p className="scene-opening-tagline">A Journey Through 3,000 Years of<br />History, Culture, Food and Innovation.</p>
          <span className="scene-opening-coords">28.2282° N · 112.9388° E</span>
        </div>
        <ImageCredit image={nightImage} className="scene-credit-light" />
      </div>
    )
  }

  if (scene.visual === 'globe') {
    return (
      <div className="scene-full scene-globe-scene">
        <div className="scene-globe-bg">
          <AppErrorBoundary fallback={<div className="scene-fallback">3D globe unavailable in this browser.</div>}>
            <GlobeCanvas phase={phase} autoRotate={false} compact onSelect={() => onSelectLandmark('orange-isle')} />
          </AppErrorBoundary>
        </div>
        <Vignette strong />
        <SceneCopy scene={scene} inverted />
        <div className="scene-globe-controls">
          {[['world', 'Earth'], ['china', 'China · Hunan'], ['changsha', 'Changsha']].map(([value, label]) => (
            <button key={value} type="button" className={phase === value ? 'is-active' : ''} onClick={() => setPhase(value)}>{label}</button>
          ))}
        </div>
        <div className="scene-location-pin"><MapPin size={15} /> 28.2282° N · 112.9388° E</div>
      </div>
    )
  }

  if (scene.visual === 'geofly') {
    const sequence = GEO_SEQUENCE[geoStep] || GEO_SEQUENCE[0]
    return (
      <div className="scene-full scene-geo-scene">
        <div className="scene-geo-bg">
          <AppErrorBoundary fallback={<div className="scene-fallback">Real-world city view unavailable.</div>}>
            <Suspense fallback={<div className="scene-loading"><span className="loading-ring" /> Streaming real-world city data…</div>}>
              <GeoCityViewer
                provider={preferredProvider()}
                autoIntro={false}
                focusId={sequence.id}
                focusNonce={geoStep + 1}
                showMarkers={geoStep >= 3}
                compact
              />
            </Suspense>
          </AppErrorBoundary>
        </div>
        <div className="scene-geo-shade" />
        <div className="scene-geo-copy">
          <span className="scene-kicker">{scene.kicker}</span>
          <h1>{scene.title}</h1>
          <p>{geoStep >= 3 ? scene.body : `Cinematic flight · ${sequence.label}`}</p>
        </div>
        <div className="scene-geo-facts">
          <div><strong>WEST BANK</strong><span>Yuelu Mountain · the Academy</span></div>
          <div><strong>THE RIVER</strong><span>Xiangjiang · Orange Isle</span></div>
          <div><strong>EAST BANK</strong><span>Wuyi Square · the IFS towers</span></div>
        </div>
        <div className="scene-geo-sequence">
          <span>STEP {String(geoStep + 1).padStart(2, '0')} / {String(GEO_SEQUENCE.length).padStart(2, '0')} · {sequence.label.toUpperCase()}</span>
          <div>
            {GEO_SEQUENCE.map((item, index) => <i key={item.id} className={index === geoStep ? 'is-active' : index < geoStep ? 'is-done' : ''} />)}
          </div>
        </div>
        <div className="scene-geo-provider">REAL GEOGRAPHIC DATA · PROVIDER INDICATOR LIVE</div>
      </div>
    )
  }

  if (scene.visual === 'timeline') {
    return (
      <div className="scene-full scene-history-scene">
        <div className="scene-full-media scene-media-dim"><FrameImage image={imageFor('museum-artifact-bronze')} alt="Ancient Chinese bronze vessel, representative museum object" /></div>
        <Vignette strong />
        <SceneCopy scene={scene} inverted />
        <div className="scene-history-rail">
          {PRESENTATION_DATA.timeline.slice(0, 6).map((entry, i) => (
            <div key={entry.id} className="scene-history-node">
              <span className="scene-history-dot" style={{ '--node': i }} />
              <strong>{entry.year}</strong>
              <small>{entry.title}</small>
            </div>
          ))}
        </div>
        <ImageCredit image={imageFor('museum-artifact-bronze')} className="scene-credit-light" />
      </div>
    )
  }

  if (scene.visual === 'mawangdui') {
    return (
      <div className="scene-full scene-museum-scene">
        <div className="scene-museum-glow" />
        <SceneCopy scene={scene} inverted />
        <div className="scene-vitrine">
          {PRESENTATION_DATA.artifacts.slice(0, 4).map((item, i) => (
            <figure key={item.id} className="scene-vitrine-item" style={{ '--i': i }}>
              <div className="scene-vitrine-light" />
              <FrameImage image={item.image} alt={item.image.note || item.name} />
              <figcaption>
                <span>{item.category}</span>
                <strong>{item.name}</strong>
                <small>{item.chinese}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="scene-museum-note">OBJECTS SHOWN ARE REPRESENTATIVE HISTORIC ITEMS · SEE SOURCES</div>
      </div>
    )
  }

  if (scene.visual === 'image') {
    return (
      <div className="scene-full scene-architecture-scene">
        <div className="scene-split-copy"><SceneCopy scene={scene} /></div>
        <div className="scene-split-media">
          <FrameImage image={scene.image} alt={scene.imageCaption || scene.title} />
          <div className="scene-split-shade" />
          <span className="scene-split-vertical">岳麓书院 · YUELU ACADEMY</span>
          <ImageCredit image={scene.image} className="scene-credit-light" />
        </div>
      </div>
    )
  }

  if (scene.visual === 'landmarks' || scene.visual === 'heritage' || scene.visual === 'atlas') {
    const places = scene.visual === 'heritage'
      ? PRESENTATION_DATA.heritage
      : scene.visual === 'atlas' ? PRESENTATION_DATA.streets : PRESENTATION_DATA.places
    const layoutClass = scene.visual === 'heritage' ? 'is-heritage' : scene.visual === 'atlas' ? 'is-streets' : 'is-nature'
    return (
      <div className={`scene-full scene-gallery-scene ${layoutClass}`}>
        <div className="scene-gallery-top">
          <SceneCopy scene={scene} inverted />
        </div>
        <div className="scene-gallery-strip">
          {places.map((place, i) => (
            <button key={place.id} type="button" className="scene-gallery-panel" style={{ '--i': i }} onClick={() => { onSelectLandmark(place.id); onClose() }}>
              <FrameImage image={place.image} alt={place.imageNote || place.name} />
              <span className="scene-gallery-gradient" />
              <span className="scene-gallery-index">0{i + 1}</span>
              <span className="scene-gallery-label"><strong>{place.name}</strong><small>{place.chinese}</small></span>
            </button>
          ))}
        </div>
        {places[0]?.image && <ImageCredit image={places[0].image} className="scene-credit-light" />}
      </div>
    )
  }

  if (scene.visual === 'food') {
    const dishes = PRESENTATION_DATA.food
    return (
      <div className="scene-full scene-food-scene">
        <div className="scene-food-wash" />
        <div className="scene-food-copy"><SceneCopy scene={scene} inverted /></div>
        <div className="scene-food-mosaic">
          {dishes.map((dish, i) => (
            <figure key={dish.id} className="scene-food-tile" style={{ '--i': i }}>
              <FrameImage image={dish.image} alt={dish.imageNote || dish.name} />
              <figcaption>
                <span>{dish.chinese}</span>
                <strong>{dish.name}</strong>
                <small>{dish.ingredients.slice(0, 3).join(' · ')}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="scene-food-footnote">Representative food photography · ingredients from the Changsha food database</div>
      </div>
    )
  }

  if (scene.visual === 'culture') {
    return (
      <div className="scene-full scene-culture-scene">
        <div className="scene-culture-stage">
          {PRESENTATION_DATA.culture.map((item, i) => (
            <figure key={item.id} className="scene-culture-panel" style={{ '--i': i }}>
              <FrameImage image={item.image} alt={item.imageNote || item.name} />
              <figcaption><span>{item.chinese}</span><strong>{item.name}</strong></figcaption>
            </figure>
          ))}
        </div>
        <div className="scene-culture-shade" />
        <div className="scene-culture-copy"><SceneCopy scene={scene} inverted /></div>
        <div className="scene-culture-motto">心忧天下 · 敢为人先 <span>Care about the world, dare to be pioneers</span></div>
      </div>
    )
  }

  if (scene.visual === 'modern') {
    return (
      <div className="scene-full scene-modern-scene">
        <div className="scene-full-media scene-media-dim"><FrameImage image={skylineImage} alt="The IFS towers and modern Changsha skyline" /></div>
        <Vignette strong />
        <SceneCopy scene={scene} inverted />
        <div className="scene-modern-numbers">
          {PRESENTATION_DATA.stats.slice(0, 3).map((stat) => (
            <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><em>{stat.year}</em></div>
          ))}
        </div>
        <ImageCredit image={skylineImage} className="scene-credit-light" />
      </div>
    )
  }

  if (scene.visual === 'transport') {
    return (
      <div className="scene-full scene-transport-scene">
        <div className="scene-full-media scene-media-faint"><FrameImage image={imageFor('changsha-square')} alt="A public square in Changsha" /></div>
        <Vignette strong />
        <SceneCopy scene={scene} inverted />
        <div className="scene-network">
          <svg viewBox="0 0 900 210" role="img" aria-label="Schematic diagram of Changsha transport connections">
            <path d="M60 105 L840 105" className="network-line" />
            <path d="M240 105 L240 40 M480 105 L480 170 M700 105 L700 40" className="network-branch" />
            {[[60, 105], [240, 105], [480, 105], [700, 105], [840, 105], [240, 40], [480, 170], [700, 40]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 2 ? 10 : 7} className="network-node" />
            ))}
          </svg>
          <div className="scene-network-labels">
            {PRESENTATION_DATA.transport.map((mode, i) => (
              <div key={mode.id} style={{ '--i': i }}><span>{mode.title}</span><p>{mode.text}</p></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (scene.visual === 'itinerary') {
    return (
      <div className="scene-full scene-day-scene">
        <div className="scene-full-media scene-media-dim"><FrameImage image={nightImage} alt="Changsha at dusk" /></div>
        <Vignette strong />
        <SceneCopy scene={scene} inverted />
        <div className="scene-day-track">
          {PRESENTATION_DATA.day.map((part, i) => (
            <div key={part.id} className="scene-day-stop" style={{ '--i': i }}>
              <span className="scene-day-time">{part.time}</span>
              <span className="scene-day-pip" />
              <strong>{part.label}</strong>
              <p>{part.theme}</p>
            </div>
          ))}
        </div>
        <ImageCredit image={nightImage} className="scene-credit-light" />
      </div>
    )
  }

  return (
    <div className="scene-full scene-closing-scene">
      <div className="scene-full-media scene-media-ken"><FrameImage image={nightImage} alt="Changsha at dusk, with the Xiangjiang River and city skyline" /></div>
      <Vignette strong />
      <div className="scene-closing-content">
        <span className="scene-opening-eyebrow">CONCLUSION</span>
        <h1 className="scene-closing-quote">“Changsha is not just a destination.<br />It is a story of history, culture,<br />innovation and life.”</h1>
        <div className="scene-closing-rule" />
        <p>Thank you.</p>
        <small>{scene.body}</small>
      </div>
      <ImageCredit image={nightImage} className="scene-credit-light" />
    </div>
  )
}

export default function PresentationMode({ onClose, onSelectLandmark, onOpenExperiences, onOpenShowcase }) {
  const [index, setIndex] = useState(0)
  const [notesOpen, setNotesOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const [phase, setPhase] = useState('world')
  const [controlsVisible, setControlsVisible] = useState(true)
  const rootRef = useRef(null)
  const hideTimer = useRef(null)
  const scene = PRESENTATION[index]
  const sources = useMemo(() => getSources(scene.sources || []), [scene])
  const guide = PRESENTER_GUIDE[scene.id] || {}

  const revealControls = useCallback(() => {
    setControlsVisible(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setControlsVisible(false), 3200)
  }, [])

  const goTo = useCallback((nextIndex) => {
    setIndex(Math.max(0, Math.min(PRESENTATION.length - 1, nextIndex)))
    setDetailOpen(false)
    revealControls()
  }, [revealControls])

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const previous = useCallback(() => goTo(index - 1), [goTo, index])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await (rootRef.current || document.documentElement).requestFullscreen?.()
    } catch {
      // Fullscreen is optional; the fixed overlay still fills the viewport.
    }
    revealControls()
  }, [revealControls])

  useEffect(() => {
    hideTimer.current = setTimeout(() => setControlsVisible(false), 3200)
    return () => clearTimeout(hideTimer.current)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      const key = event.key
      if (key === 'ArrowRight' || key === ' ' || key === 'PageDown') {
        event.preventDefault()
        setIndex((current) => Math.min(current + 1, PRESENTATION.length - 1))
        setDetailOpen(false)
        revealControls()
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        event.preventDefault()
        setIndex((current) => Math.max(current - 1, 0))
        setDetailOpen(false)
        revealControls()
      } else if (key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (key.toLowerCase() === 'n') {
        setNotesOpen((value) => !value)
        setDetailOpen(false)
        revealControls()
      } else if (key.toLowerCase() === 'd') {
        setDetailOpen((value) => !value)
        setNotesOpen(false)
        revealControls()
      } else if (key.toLowerCase() === 'f') {
        toggleFullscreen()
      } else {
        revealControls()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, toggleFullscreen, revealControls])

  useEffect(() => {
    if (scene.visual !== 'globe') return undefined
    const timers = [
      setTimeout(() => setPhase('world'), 0),
      setTimeout(() => setPhase('china'), 1400),
      setTimeout(() => setPhase('changsha'), 3200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [scene.visual, scene.id])

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    // Ask for fullscreen only after the first frame has painted, so the
    // presentation never waits on a browser permission decision.
    const request = setTimeout(() => {
      if (!document.fullscreenElement) {
        try {
          rootRef.current?.requestFullscreen?.().catch(() => {})
        } catch {
          // The fixed overlay remains fully functional without fullscreen.
        }
      }
    }, 250)
    return () => { clearTimeout(request); document.removeEventListener('fullscreenchange', onChange) }
  }, [])

  useEffect(() => {
    const previousBody = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    rootRef.current?.focus?.({ preventScroll: true })
    return () => { document.body.style.overflow = previousBody }
  }, [])

  // Preload the next scene's photography so a scene change never shows a blank frame.
  useEffect(() => {
    const urls = imageListFor(PRESENTATION[index + 1])
    urls.forEach((src) => { const image = new Image(); image.src = src })
  }, [index])

  const progress = ((index + 1) / PRESENTATION.length) * 100
  const panelOpen = notesOpen || detailOpen
  const uiClass = controlsVisible || panelOpen ? '' : 'ui-hidden'

  return (
    <div
      className={`presentation-mode ${panelOpen ? 'has-panel' : ''} ${uiClass}`}
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Changsha cinematic presentation"
      tabIndex={-1}
      onPointerMove={revealControls}
      onPointerDown={revealControls}
    >
      <div className="presentation-grain" aria-hidden="true" />

      <header className="presentation-chrome presentation-header">
        <div className="presentation-brand"><Globe2 size={17} /> CHANGSHA <span>· LIVING 3D CITY</span></div>
        <div className="presentation-progress">
          <span>{String(index + 1).padStart(2, '0')} / {String(PRESENTATION.length).padStart(2, '0')}</span>
          <div className="presentation-progress-track"><div style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="presentation-header-actions">
          {onOpenShowcase && (
            <button type="button" onClick={onOpenShowcase} title="Open Explore Real Changsha">
              <Compass size={16} /> <span>Real City</span>
            </button>
          )}
          {onOpenExperiences && (
            <button type="button" onClick={onOpenExperiences} title="Open the interactive Experience Lab">
              <FlaskConical size={16} /> <span>Experiences</span>
            </button>
          )}
          <button type="button" onClick={() => { setDetailOpen((value) => !value); setNotesOpen(false); revealControls() }} className={detailOpen ? 'is-active' : ''} title="Expand details (D)">
            <BookOpen size={16} /> <span>Detail</span>
          </button>
          <button type="button" onClick={() => { setNotesOpen((value) => !value); setDetailOpen(false); revealControls() }} className={notesOpen ? 'is-active' : ''} title="Presenter notes (N)">
            <NotebookPen size={16} /> <span>Notes</span>
          </button>
          <button type="button" onClick={toggleFullscreen} title="Toggle fullscreen (F)" aria-label="Toggle fullscreen">
            {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button type="button" onClick={onClose} title="Exit presentation (Esc)" aria-label="Exit presentation"><X size={18} /></button>
        </div>
      </header>

      <div className="presentation-body">
        <main className="presentation-stage" key={scene.id}>
          <SceneVisual scene={scene} phase={phase} setPhase={setPhase} onSelectLandmark={onSelectLandmark} onClose={onClose} />
        </main>

        {panelOpen && (
          <aside className="presentation-panel" aria-label={notesOpen ? 'Presenter notes' : 'Scene detail'}>
            <div className="presentation-panel-head">
              <span>{notesOpen ? 'PRESENTER NOTES' : 'SCENE DETAIL'}</span>
              <button type="button" onClick={() => { setNotesOpen(false); setDetailOpen(false) }} aria-label="Close panel"><X size={16} /></button>
            </div>
            {notesOpen ? (
              <div className="presentation-panel-scroll">
                <div className="presenter-timing"><Clock3 size={14} /> Suggested time · {guide.time || scene.duration}</div>
                <span className="presenter-label">WHAT TO SAY</span>
                <p className="presenter-script">{guide.say || scene.notes}</p>
                {guide.facts?.length > 0 && (
                  <>
                    <span className="presenter-label">ADDITIONAL FACTS</span>
                    <ul className="presenter-facts">{guide.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
                  </>
                )}
                <span className="presenter-label">SOURCE REFERENCES</span>
                <div className="presenter-sources">
                  {sources.map((source) => (
                    <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.label} <ArrowRight size={11} /></a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="presentation-panel-scroll">
                <span className="presenter-label">DEEPER CONTEXT</span>
                <p className="presenter-script">{scene.detail}</p>
                <span className="presenter-label">KEY SOURCES</span>
                <div className="presenter-sources">
                  {sources.map((source) => (
                    <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.label} <ArrowRight size={11} /></a>
                  ))}
                </div>
                <p className="presenter-hint">Press <kbd>D</kbd> to hide this panel before presenting.</p>
              </div>
            )}
          </aside>
        )}
      </div>

      <footer className={`presentation-chrome presentation-footer ${uiClass}`}>
        <button type="button" onClick={previous} disabled={index === 0}>
          <ArrowLeft size={16} /> Previous
        </button>
        <div className="presentation-dots" role="group" aria-label="Presentation scenes">
          {PRESENTATION.map((item, i) => (
            <button key={item.id} type="button" className={i === index ? 'is-active' : ''} onClick={() => goTo(i)} aria-label={`Go to scene ${i + 1}: ${item.title}`} />
          ))}
        </div>
        <button type="button" onClick={next} disabled={index === PRESENTATION.length - 1}>
          Next <ArrowRight size={16} />
        </button>
      </footer>

      <button type="button" className="presentation-edge prev" onClick={previous} disabled={index === 0} aria-label="Previous scene"><ChevronLeft size={28} /></button>
      <button type="button" className="presentation-edge next" onClick={next} disabled={index === PRESENTATION.length - 1} aria-label="Next scene"><ChevronRight size={28} /></button>

      <div className="presentation-shortcuts" aria-hidden="true">
        <span><TrainFront size={11} /> ← → / SPACE · SCENES</span>
        <span><NotebookPen size={11} /> N · NOTES</span>
        <span><BookOpen size={11} /> D · DETAIL</span>
        <span><Expand size={11} /> F · FULLSCREEN</span>
        <span><Sparkles size={11} /> ESC · EXIT</span>
      </div>
    </div>
  )
}
