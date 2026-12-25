import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Camera, Compass, ExternalLink,
  Landmark, MapPin, Route, Volume2, VolumeX, X,
} from 'lucide-react'
import { ATTRACTIONS, getAttraction } from '../data/atlas.js'
import { getSources } from '../data/sources.js'
import { imageFor } from '../data/images.js'

const THREE_D_IDS = new Set([
  'orange-isle', 'yuelu-mountain', 'yuelu-academy', 'hunan-museum',
  'taiping-street', 'wuyi-square', 'changsha-ifs',
])

export default function DestinationPage({ id, onClose, onOpen, onExplore }) {
  const place = getAttraction(id)
  const index = useMemo(() => ATTRACTIONS.findIndex((item) => item.id === id), [id])
  const [speaking, setSpeaking] = useState(false)
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.scrollTo({ top: 0 })
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [onClose])

  if (!place) {
    return (
      <div className="destination-page">
        <div className="destination-missing glass-panel">
          <h2>That place is not in the atlas</h2>
          <button type="button" className="primary-button" onClick={onClose}>Back to the atlas</button>
        </div>
      </div>
    )
  }

  const sources = getSources(place.sources)

  const narrate = () => {
    if (!speechSupported) return
    window.speechSynthesis.cancel()
    if (speaking) {
      setSpeaking(false)
      return
    }
    const utterance = new SpeechSynthesisUtterance(`${place.name}. ${place.intro} ${place.history}`)
    utterance.lang = 'en-US'
    utterance.rate = 0.94
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }
  const previous = ATTRACTIONS[(index - 1 + ATTRACTIONS.length) % ATTRACTIONS.length]
  const next = ATTRACTIONS[(index + 1) % ATTRACTIONS.length]
  const gallery = (place.gallery || []).map((key) => imageFor(key)).filter(Boolean)

  return (
    <div className="destination-page" role="dialog" aria-modal="true" aria-label={`${place.name} destination page`}>
      <header className="destination-topbar">
        <button type="button" className="destination-back" onClick={onClose}>
          <ArrowLeft size={17} /> City Atlas
        </button>
        <span className="destination-topbar-title">CHANGSHA · DESTINATION {String(index + 1).padStart(2, '0')} / {String(ATTRACTIONS.length).padStart(2, '0')}</span>
        <button type="button" className="destination-close" onClick={onClose} aria-label="Close destination page">
          <X size={18} />
        </button>
      </header>

      <div className="destination-scroll">
        <section className="destination-hero">
          <img src={place.image.src} alt={place.image.note || place.name} />
          <div className="destination-hero-overlay" />
          <div className="destination-hero-content">
            <span className="destination-category"><Landmark size={14} /> {place.category.replace('-', ' ').toUpperCase()}</span>
            <h1>{place.name}</h1>
            <div className="destination-hero-chinese">
              <span>{place.chinese}</span>
              <span>{place.pinyin}</span>
            </div>
            <p>{place.tagline}</p>
            <div className="destination-hero-meta">
              <span><MapPin size={14} /> {place.coords.lat.toFixed(5)}° N · {place.coords.lon.toFixed(5)}° E</span>
              <span><Compass size={14} /> {place.district}</span>
            </div>
          </div>
          <a className="destination-credit" href={place.image.page} target="_blank" rel="noreferrer">
            <Camera size={12} /> {place.image.credit} · {place.image.license} <ExternalLink size={11} />
          </a>
        </section>

        {place.imageNote && (
          <div className="destination-image-note">
            <Camera size={14} /> <span>{place.imageNote}</span>
          </div>
        )}

        <div className="destination-layout">
          <main className="destination-main">
            <section className="destination-section">
              <span className="mini-kicker">01 · INTRODUCTION</span>
              <p className="destination-lede">{place.intro}</p>
            </section>

            <section className="destination-section">
              <span className="mini-kicker">02 · HISTORICAL BACKGROUND</span>
              <h2>How it came to be</h2>
              <p>{place.history}</p>
            </section>

            <section className="destination-section">
              <span className="mini-kicker">03 · CULTURAL SIGNIFICANCE</span>
              <h2>Why it matters</h2>
              <p>{place.culture}</p>
            </section>

            <section className="destination-section">
              <span className="mini-kicker">04 · ARCHITECTURE & LANDSCAPE</span>
              <h2>What you are looking at</h2>
              <p>{place.architecture}</p>
            </section>

            <section className="destination-section">
              <span className="mini-kicker">05 · WHAT VISITORS CAN SEE</span>
              <h2>In the frame</h2>
              <ul className="destination-see">
                {place.see.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            {gallery.length > 0 && (
              <section className="destination-section">
                <span className="mini-kicker">06 · GALLERY</span>
                <h2>More views</h2>
                <div className="destination-gallery">
                  {gallery.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.note} loading="lazy" />
                      <figcaption>
                        {image.note}
                        <a href={image.page} target="_blank" rel="noreferrer">{image.credit} <ExternalLink size={10} /></a>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <section className="destination-section destination-sources">
              <span className="mini-kicker"><BookOpen size={13} /> SOURCES & VERIFICATION</span>
              <h2>Where this comes from</h2>
              <div className="destination-source-list">
                {sources.map((source) => (
                  <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
                    <strong>{source.label}</strong>
                    <span>{source.publisher}</span>
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
              <p className="destination-verified">Last verified: {place.lastVerified}</p>
            </section>
          </main>

          <aside className="destination-side">
            <div className="destination-side-card glass-panel">
              <span className="mini-kicker"><Route size={13} /> VISITOR EXPERIENCE</span>
              <p>{place.visit}</p>
              <div className="destination-facts">
                {place.facts.map((fact) => <span key={fact}>{fact}</span>)}
              </div>
            </div>

            <div className="destination-side-card glass-panel">
              <span className="mini-kicker"><MapPin size={13} /> LOCATION</span>
              <div className="destination-coords">
                <strong>{place.coords.lat.toFixed(6)}° N</strong>
                <strong>{place.coords.lon.toFixed(6)}° E</strong>
              </div>
              <a
                className="destination-osm"
                href={`https://www.openstreetmap.org/?mlat=${place.coords.lat}&mlon=${place.coords.lon}#map=16/${place.coords.lat}/${place.coords.lon}`}
                target="_blank"
                rel="noreferrer"
              >
                Open in OpenStreetMap <ExternalLink size={12} />
              </a>
              <button type="button" className="secondary-button small destination-narrate" onClick={narrate} disabled={!speechSupported}>
                {speaking ? <VolumeX size={15} /> : <Volume2 size={15} />} {speaking ? 'Stop narration' : 'Listen to the introduction'}
              </button>
              {!speechSupported && <p className="destination-speech-note">Browser speech is unavailable here; the narration text is above.</p>}
              {THREE_D_IDS.has(place.id) ? (
                <button type="button" className="primary-button small destination-3d" onClick={() => onExplore(place.id)}>
                  <Compass size={15} /> Open in the 3D city
                </button>
              ) : (
                <button type="button" className="secondary-button small destination-3d" onClick={() => onExplore('map')}>
                  <MapPin size={15} /> Find it on the city map
                </button>
              )}
            </div>

            <div className="destination-side-card glass-panel">
              <span className="mini-kicker">RELATED PLACES</span>
              <div className="destination-related">
                {(place.related || []).map((relatedId) => {
                  const related = getAttraction(relatedId)
                  if (!related) return null
                  return (
                    <button key={relatedId} type="button" onClick={() => onOpen(relatedId)}>
                      <span>{related.chinese}</span>
                      <small>{related.name}</small>
                      <ArrowUpRight size={13} />
                    </button>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>

        <nav className="destination-pager" aria-label="Destination navigation">
          <button type="button" onClick={() => onOpen(previous.id)}>
            <ArrowLeft size={16} />
            <span><small>Previous</small><strong>{previous.name}</strong></span>
          </button>
          <button type="button" onClick={() => onOpen(next.id)}>
            <span><small>Next</small><strong>{next.name}</strong></span>
            <ArrowRight size={16} />
          </button>
        </nav>
      </div>
    </div>
  )
}
