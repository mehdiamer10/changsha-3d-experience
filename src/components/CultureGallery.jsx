import { useState } from 'react'
import { ArrowUpRight, BookOpen, Camera, Music2, Sparkles } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { CULTURE_ITEMS } from '../data/culture.js'
import { getSources } from '../data/sources.js'

export default function CultureGallery() {
  const [activeId, setActiveId] = useState('huxiang')
  const active = CULTURE_ITEMS.find((item) => item.id === activeId) || CULTURE_ITEMS[0]
  const sources = getSources(active.sources)

  return (
    <section className="section culture-section" id="culture">
      <div className="section-inner">
        <SectionTitle
          index="06"
          eyebrow="THE SOUL OF HUNAN"
          title="A culture you can hear"
          chinese="湖湘文化"
          description="Huxiang scholarship, opera, embroidery, dialect, markets and temple fairs. Select an element to read what it is, where to meet it, and which terms to listen for."
        />

        <Reveal className="culture-layout">
          <div className="culture-rail" role="tablist" aria-label="Cultural elements">
            {CULTURE_ITEMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active.id}
                className={item.id === active.id ? 'is-active' : ''}
                onClick={() => setActiveId(item.id)}
              >
                <span className="culture-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="culture-rail-names">
                  <strong>{item.name}</strong>
                  <small>{item.chinese}</small>
                </span>
                <span className="culture-rail-tag">{item.tag}</span>
              </button>
            ))}
          </div>

          <div className="culture-detail" key={active.id}>
            <div className="culture-detail-media">
              <img src={active.image.src} alt={active.image.note || active.name} loading="lazy" />
              <div className="culture-detail-overlay" />
              <div className="culture-detail-title">
                <Tag tone="violet">{active.tag}</Tag>
                <h3>{active.name}</h3>
                <span>{active.chinese} · {active.pinyin}</span>
              </div>
              <a className="culture-credit" href={active.image.page} target="_blank" rel="noreferrer">
                <Camera size={11} /> {active.image.credit} <ArrowUpRight size={10} />
              </a>
            </div>

            <div className="culture-detail-body">
              <p className="culture-summary">{active.summary}</p>
              <p>{active.detail}</p>

              <div className="culture-terms">
                <span className="mini-kicker"><Music2 size={13} /> TERMS TO LISTEN FOR</span>
                {active.terms.map(([chinese, pinyin, meaning]) => (
                  <div key={chinese}>
                    <strong>{chinese}</strong>
                    <span>{pinyin}</span>
                    <small>{meaning}</small>
                  </div>
                ))}
              </div>

              {active.imageNote && <p className="culture-image-note"><Camera size={12} /> {active.imageNote}</p>}

              <div className="culture-sources">
                <span className="mini-kicker"><BookOpen size={13} /> SOURCES</span>
                {sources.map((source) => (
                  <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
                    {source.label} <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="culture-strip">
          {CULTURE_ITEMS.slice(0, 6).map((item) => (
            <button key={item.id} type="button" onClick={() => setActiveId(item.id)}>
              <img src={item.image.src} alt="" loading="lazy" />
              <span><Sparkles size={11} /> {item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
