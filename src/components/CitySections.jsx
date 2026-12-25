import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, ExternalLink } from 'lucide-react'
import { Reveal, SectionTitle } from './ui.jsx'
import { SECTIONS, SOURCES, TIMELINE } from '../data/changsha.js'

export default function CitySections({ onNavigate }) {
  const [active, setActive] = useState(0)
  const section = SECTIONS[active]

  const move = (direction) => setActive((current) => (current + direction + SECTIONS.length) % SECTIONS.length)

  return (
    <section className="section knowledge-section" id="knowledge">
      <div className="section-inner">
        <SectionTitle
          index="03"
          eyebrow="CITY INFORMATION"
          title="Ten lenses on one city"
          chinese="城市百科"
          description="Geography, history, culture, food, education, economy and the everyday life that connects them. Select a topic to explore."
        />

        <div className="knowledge-layout">
          <div className="topic-rail" role="tablist" aria-label="City topics">
            {SECTIONS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                className={`topic-item ${index === active ? 'is-active' : ''}`}
                onClick={() => setActive(index)}
              >
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <ChevronRight size={14} />
              </button>
            ))}
          </div>

          <Reveal className="topic-detail" key={section.id} delay={40}>
            <div className="topic-detail-top">
              <span className="mini-kicker"><BookOpen size={13} /> TOPIC {section.number} / 10</span>
              <div className="topic-nav">
                <button type="button" onClick={() => move(-1)} aria-label="Previous topic"><ArrowLeft size={16} /></button>
                <button type="button" onClick={() => move(1)} aria-label="Next topic"><ArrowRight size={16} /></button>
              </div>
            </div>

            <h3>{section.title}</h3>
            <span className="topic-chinese">{section.chinese}</span>
            <p className="topic-lead">{section.lead}</p>

            <div className="topic-paragraphs">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            {section.id === 'history' && (
              <div className="timeline">
                {TIMELINE.map((entry) => (
                  <div className="timeline-entry" key={entry.year}>
                    <span className="timeline-year">{entry.year}</span>
                    <div><strong>{entry.title}</strong><p>{entry.text}</p></div>
                  </div>
                ))}
              </div>
            )}

            {section.id === 'tourism' && (
              <button type="button" className="inline-link-button" onClick={() => onNavigate('landmarks')}>
                Open the 3D landmark explorer <ArrowRight size={15} />
              </button>
            )}

            <div className="topic-highlights">
              {section.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
            </div>
          </Reveal>
        </div>

        <div className="sources-note">
          <span>DATA & SOURCES</span>
          <div>
            {SOURCES.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                {source.label} <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
