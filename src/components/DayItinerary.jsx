import { useMemo, useState } from 'react'
import { ArrowUpRight, Clock3, Footprints, MapPin, Navigation, TrainFront } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { DAY_PARTS, ITINERARY_NOTE, ITINERARY_STOPS } from '../data/itinerary.js'
import { getAttraction } from '../data/atlas.js'

const W = 620
const H = 460

function makeProject(bounds) {
  return (lat, lon) => ({
    x: ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * W,
    y: ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * H,
  })
}

function boundsFor(part) {
  const coords = part.stops
    .map((item) => getAttraction(item.placeId)?.coords)
    .filter(Boolean)
  if (!coords.length) return { minLon: 112.925, maxLon: 113.0, minLat: 28.17, maxLat: 28.225 }
  const lats = coords.map((c) => c.lat)
  const lons = coords.map((c) => c.lon)
  const padLat = Math.max(0.006, (Math.max(...lats) - Math.min(...lats)) * 0.35)
  const padLon = Math.max(0.008, (Math.max(...lons) - Math.min(...lons)) * 0.35)
  return {
    minLat: Math.min(...lats) - padLat,
    maxLat: Math.max(...lats) + padLat,
    minLon: Math.min(...lons) - padLon,
    maxLon: Math.max(...lons) + padLon,
  }
}

const RIVER = [
  [28.224, 112.951], [28.216, 112.956], [28.208, 112.959],
  [28.200, 112.962], [28.192, 112.965], [28.184, 112.968], [28.176, 112.972],
]

function TravelIcon({ travel }) {
  if (/metro|train/i.test(travel)) return <TrainFront size={13} />
  if (/walk/i.test(travel)) return <Footprints size={13} />
  return <Navigation size={13} />
}

export default function DayItinerary({ onOpenPlace }) {
  const [partId, setPartId] = useState('morning')
  const [stopId, setStopId] = useState(DAY_PARTS[0].stops[0].id)
  const part = DAY_PARTS.find((item) => item.id === partId) || DAY_PARTS[0]
  const stop = part.stops.find((item) => item.id === stopId) || part.stops[0]
  const place = getAttraction(stop.placeId)
  const bounds = useMemo(() => boundsFor(part), [part])
  const project = useMemo(() => makeProject(bounds), [bounds])

  const riverPath = useMemo(
    () => RIVER.map(([lat, lon], index) => {
      const p = project(lat, lon)
      return `${index === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    }).join(' '),
    [project],
  )

  const routePath = useMemo(
    () => part.stops.map((item, index) => {
      const coords = getAttraction(item.placeId)?.coords
      if (!coords) return ''
      const p = project(coords.lat, coords.lon)
      return `${index === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    }).filter(Boolean).join(' '),
    [part, project],
  )

  const choosePart = (id) => {
    const next = DAY_PARTS.find((item) => item.id === id)
    setPartId(id)
    setStopId(next.stops[0].id)
  }

  return (
    <section className="section oneday-section" id="oneday">
      <div className="section-inner">
        <SectionTitle
          index="09"
          eyebrow="ONE DAY IN CHANGSHA"
          title="A day, four rhythms"
          chinese="长沙一日"
          description="A suggested route from Yuelu Mountain to the river at night. Every stop has a real location, a travel mode and a short narration; the times are a guide, not live navigation."
        />

        <div className="oneday-tabs" role="tablist" aria-label="Parts of the day">
          {DAY_PARTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === part.id}
              className={item.id === part.id ? 'is-active' : ''}
              onClick={() => choosePart(item.id)}
            >
              <span>{item.time}</span>
              <strong>{item.label}</strong>
              <small>{item.theme}</small>
            </button>
          ))}
        </div>

        <Reveal className="oneday-layout">
          <div className="oneday-map-card">
            <div className="oneday-map-top">
              <span>SUGGESTED ROUTE · {part.label.toUpperCase()}</span>
              <Tag tone="cyan">{part.chinese}</Tag>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="oneday-map" role="img" aria-label={`Suggested route for the ${part.label}`}>
              <defs>
                <pattern id="daygrid" width="54" height="46" patternUnits="userSpaceOnUse">
                  <path d="M 54 0 L 0 0 0 46" fill="none" stroke="#1c4b63" strokeWidth="0.7" opacity="0.4" />
                </pattern>
              </defs>
              <rect width={W} height={H} fill="#081d2e" />
              <rect width={W} height={H} fill="url(#daygrid)" />
              <path d={riverPath} fill="none" stroke="#0b3d5c" strokeWidth="40" strokeLinecap="round" />
              <path d={riverPath} fill="none" stroke="#1b7fa8" strokeWidth="28" strokeLinecap="round" opacity="0.7" />
              <text x={project(28.206, 112.955).x + 16} y={project(28.206, 112.955).y} className="map-river-label">Xiang River</text>

              <path d={routePath} fill="none" stroke="#6ce3d2" strokeWidth="2.4" strokeDasharray="7 6" opacity="0.85" />

              {part.stops.map((item, index) => {
                const coords = getAttraction(item.placeId)?.coords
                if (!coords) return null
                const p = project(coords.lat, coords.lon)
                const active = item.id === stop.id
                return (
                  <g
                    key={item.id}
                    className={`day-marker ${active ? 'is-active' : ''}`}
                    onClick={() => setStopId(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') setStopId(item.id) }}
                    aria-label={`${item.title} at ${item.time}`}
                  >
                    <circle cx={p.x} cy={p.y} r={active ? 20 : 14} className="day-marker-halo" />
                    <circle cx={p.x} cy={p.y} r={active ? 7 : 5} className="day-marker-dot" />
                    <text x={p.x + 15} y={p.y + 4} className="day-marker-label">{index + 1}. {item.title}</text>
                  </g>
                )
              })}
            </svg>
            <div className="oneday-map-bottom">
              <span><Clock3 size={12} /> {part.time}</span>
              <span>{part.summary}</span>
            </div>
          </div>

          <div className="oneday-stops">
            <div className="oneday-stop-list">
              {part.stops.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === stop.id ? 'is-active' : ''}
                  onClick={() => setStopId(item.id)}
                >
                  <span className="oneday-stop-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="oneday-stop-copy">
                    <strong>{item.title}</strong>
                    <small>{item.time} · {item.duration}</small>
                  </span>
                  <ArrowUpRight size={13} />
                </button>
              ))}
            </div>

            <div className="oneday-detail" key={stop.id}>
              <div className="oneday-detail-image">
                <img src={stop.image.src} alt={stop.image.note || stop.title} loading="lazy" />
                <span>{stop.time}</span>
              </div>
              <div className="oneday-detail-copy">
                <span className="mini-kicker"><MapPin size={12} /> {place?.name || stop.title}</span>
                <h3>{stop.title}</h3>
                <p>{stop.text}</p>
                <p className="oneday-narration">“{stop.narration}”</p>
                <div className="oneday-meta">
                  <span><TravelIcon travel={stop.travel} /> {stop.travel}</span>
                  <span><Clock3 size={13} /> {stop.duration}</span>
                </div>
                {place && (
                  <button type="button" className="secondary-button small" onClick={() => onOpenPlace(place.id)}>
                    Open the full place page <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <p className="oneday-note">{ITINERARY_NOTE}</p>
        <div className="oneday-summary">
          {ITINERARY_STOPS.slice(0, 8).map((item) => (
            <span key={`${item.part}-${item.id}`}>{item.time} · {item.title}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
