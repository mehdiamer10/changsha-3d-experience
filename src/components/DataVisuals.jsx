import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { STATS } from '../data/changsha.js'
import { ATTRACTIONS } from '../data/atlas.js'

function CountUp({ value, decimals = 0, suffix = '' }) {
  const nodeRef = useRef(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    }, { threshold: 0.4 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return undefined
    const duration = 1500
    const startTime = performance.now()
    let frame

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started, value])

  const number = current.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={nodeRef} className="stat-value">
      {number}{suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="section stats-section" id="stats">
      <div className="section-inner">
        <SectionTitle
          index="02"
          eyebrow="THE CITY AT A GLANCE"
          title="Numbers with sources"
          chinese="城市数据"
          description="Each figure below is tied to a published source. Where estimates differ, this experience uses the 2020 national census."
        />
        <div className="stat-grid">
          {STATS.map((stat, index) => (
            <Reveal className="stat-card" key={stat.label} delay={index * 70}>
              <span className="stat-index">0{index + 1}</span>
              <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              <strong>{stat.label}</strong>
              <small>{stat.detail}</small>
              <span className="stat-note">{stat.note}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const BOUNDS = { minLon: 112.875, maxLon: 113.005, minLat: 28.145, maxLat: 28.235 }
const W = 700
const H = 500

function project(lat, lon) {
  return {
    x: ((lon - BOUNDS.minLon) / (BOUNDS.maxLon - BOUNDS.minLon)) * W,
    y: ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * H,
  }
}

const RIVER_POINTS = [
  [28.232, 112.948], [28.224, 112.951], [28.216, 112.956], [28.208, 112.959],
  [28.200, 112.962], [28.192, 112.965], [28.184, 112.968], [28.176, 112.972],
  [28.168, 112.976], [28.158, 112.979],
]

const CATEGORY_COLOR = {
  nature: '#6ce3d2',
  heritage: '#ffd166',
  'old-city': '#ff9f7a',
  education: '#b9a7ff',
}

function layoutMarkers(places) {
  const placed = []
  return places.map((place) => {
    const base = project(place.coords.lat, place.coords.lon)
    let point = base
    let attempt = 0
    while (attempt < 14 && placed.some((other) => Math.hypot(other.x - point.x, other.y - point.y) < 17)) {
      const angle = attempt * 2.399
      const radius = 12 + attempt * 2.2
      point = { x: base.x + Math.cos(angle) * radius, y: base.y + Math.sin(angle) * radius }
      attempt += 1
    }
    placed.push(point)
    return { place, point }
  })
}

export function CityMap({ onOpenPlace }) {
  const [hovered, setHovered] = useState(null)
  const current = ATTRACTIONS.find((item) => item.id === hovered) || ATTRACTIONS[0]
  const markers = layoutMarkers(ATTRACTIONS)
  const riverPath = RIVER_POINTS.map(([lat, lon], index) => {
    const p = project(lat, lon)
    return `${index === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  }).join(' ')

  return (
    <section className="section map-section" id="map">
      <div className="section-inner">
        <SectionTitle
          index="11"
          eyebrow="INTERACTIVE MAP"
          title="Where the city’s places sit"
          chinese="交互地图"
          description="All twenty-one atlas locations plotted from their real coordinates. The river line and grid are schematic; the markers are not."
        />
        <Reveal className="map-layout">
          <div className="map-frame">
            <div className="map-frame-top">
              <span>CHANGSHA · SCHEMATIC LOCATOR</span>
              <Tag tone="cyan">21 REAL COORDINATES</Tag>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="city-map" role="img" aria-label="Schematic map of Changsha atlas locations">
              <defs>
                <pattern id="mapgrid" width="70" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 70 0 L 0 0 0 50" fill="none" stroke="#1c4b63" strokeWidth="0.8" opacity="0.45" />
                </pattern>
                <linearGradient id="rivergrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2aa5d8" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#1c6aa8" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <rect width={W} height={H} fill="#081d2e" />
              <rect width={W} height={H} fill="url(#mapgrid)" />
              <path d={riverPath} fill="none" stroke="#0b3d5c" strokeWidth="46" strokeLinecap="round" />
              <path d={riverPath} fill="none" stroke="url(#rivergrad)" strokeWidth="34" strokeLinecap="round" />
              <text x={project(28.208, 112.952).x + 20} y={project(28.208, 112.952).y} className="map-river-label">Xiang River (schematic)</text>

              {markers.map(({ place, point: p }) => {
                const active = place.id === current.id
                return (
                  <g
                    key={place.id}
                    className={`map-marker ${active ? 'is-active' : ''}`}
                    onClick={() => onOpenPlace(place.id)}
                    onMouseEnter={() => setHovered(place.id)}
                    onMouseLeave={() => setHovered(null)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onOpenPlace(place.id) }}
                    aria-label={`${place.name} at ${place.coords.lat}, ${place.coords.lon}`}
                  >
                    <circle cx={p.x} cy={p.y} r={active ? 18 : 11} className="map-marker-halo" style={{ fill: CATEGORY_COLOR[place.category] }} />
                    <circle cx={p.x} cy={p.y} r={active ? 6.5 : 4.5} className="map-marker-dot" />
                    {active && <text x={p.x + 14} y={p.y + 4} className="map-marker-label">{place.chinese}</text>}
                  </g>
                )
              })}
            </svg>
            <div className="map-frame-bottom">
              <span>112.875° E — 113.005° E</span>
              <span>28.145° N — 28.235° N</span>
            </div>
          </div>

          <div className="map-info glass-panel">
            <span className="mini-kicker"><Navigation size={13} /> {hovered ? 'HOVERED LOCATION' : 'ATLAS PREVIEW'}</span>
            <h3>{current.name}</h3>
            <span className="map-info-zh">{current.chinese} · {current.pinyin}</span>
            <p>{current.tagline}</p>
            <div className="map-coords">
              <MapPin size={15} />
              <span>{current.coords.lat.toFixed(6)}° N<br />{current.coords.lon.toFixed(6)}° E</span>
            </div>
            <button type="button" className="secondary-button small map-open" onClick={() => onOpenPlace(current.id)}>
              Open the {current.name} page <ArrowUpRight size={13} />
            </button>
            <div className="map-legend">
              {Object.entries(CATEGORY_COLOR).map(([key, color]) => (
                <span key={key}><i style={{ background: color }} /> {key.replace('-', ' ')}</span>
              ))}
            </div>
            <p className="map-note">Hover a marker to preview it; click to open its page. Close markers are nudged apart for legibility — the coordinates are exact.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
