import { useMemo, useState } from 'react'
import { ArrowUpRight, MapPin, Search, SlidersHorizontal, X } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { ATLAS_CATEGORIES, ATTRACTIONS, searchAttractions } from '../data/atlas.js'

const CATEGORY_LABEL = Object.fromEntries(ATLAS_CATEGORIES.map((item) => [item.id, item.label]))

export default function CityAtlas({ onOpen }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const results = useMemo(() => {
    const searched = searchAttractions(query)
    return category === 'all' ? searched : searched.filter((item) => item.category === category)
  }, [query, category])

  return (
    <section className="section atlas-section" id="atlas">
      <div className="section-inner">
        <SectionTitle
          index="04"
          eyebrow="THE CITY ATLAS"
          title="Twenty-one places, one city"
          chinese="长沙城市图鉴"
          description="A searchable database of the places that explain Changsha: the river and the mountain, the tombs and the academy, the old lanes and the new towers. Every entry has its own page, coordinates and sources."
        />

        <Reveal className="atlas-controls">
          <label className="atlas-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a place, Chinese name, pinyin or keyword…"
              aria-label="Search the city atlas"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>
            )}
          </label>
          <div className="atlas-filters" role="tablist" aria-label="Atlas categories">
            <button
              type="button"
              className={category === 'all' ? 'is-active' : ''}
              onClick={() => setCategory('all')}
            >
              <SlidersHorizontal size={14} /> All <span>{ATTRACTIONS.length}</span>
            </button>
            {ATLAS_CATEGORIES.map((item) => {
              const count = ATTRACTIONS.filter((place) => place.category === item.id).length
              return (
                <button
                  key={item.id}
                  type="button"
                  className={category === item.id ? 'is-active' : ''}
                  onClick={() => setCategory(item.id)}
                >
                  {item.label} <span>{count}</span>
                </button>
              )
            })}
          </div>
          <p className="atlas-count">
            {results.length} {results.length === 1 ? 'place' : 'places'}
            {query ? ` matching “${query}”` : ''}
            {category !== 'all' ? ` · ${CATEGORY_LABEL[category]}` : ''}
          </p>
        </Reveal>

        {results.length ? (
          <div className="atlas-grid">
            {results.map((place, index) => (
              <Reveal className={`atlas-card ${index === 0 ? 'is-featured' : ''}`} key={place.id} delay={Math.min(index * 35, 240)}>
                <button type="button" className="atlas-card-button" onClick={() => onOpen(place.id)}>
                  <div className="atlas-card-media">
                    <img src={place.image.src} alt={place.image.note || place.name} loading="lazy" />
                    <span className="atlas-card-category">{CATEGORY_LABEL[place.category]}</span>
                    <span className="atlas-card-arrow"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="atlas-card-body">
                    <div className="atlas-card-title">
                      <h3>{place.name}</h3>
                      <span>{place.chinese}</span>
                    </div>
                    <span className="atlas-pinyin">{place.pinyin}</span>
                    <p>{place.tagline}</p>
                    <div className="atlas-card-meta">
                      <span><MapPin size={12} /> {place.coords.lat.toFixed(4)}° N · {place.coords.lon.toFixed(4)}° E</span>
                      <span>{place.district}</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="atlas-empty glass-panel">
            <Search size={26} />
            <h3>No place matches that search</h3>
            <p>Try “river”, “academy”, “temple”, “street”, “museum”, or a Chinese name such as 岳麓书院.</p>
            <button type="button" className="secondary-button small" onClick={() => { setQuery(''); setCategory('all') }}>
              Clear filters
            </button>
          </div>
        )}

        <div className="atlas-footnote">
          <Tag tone="cyan">REAL COORDINATES</Tag>
          <p>
            Coordinates are decimal degrees (WGS84), checked against OpenStreetMap and official tourism material.
            Photographs are individually credited on each page. Where no verified free photograph of the exact site
            was available, the caption says so rather than mislabelling a different place.
          </p>
        </div>
      </div>
    </section>
  )
}
