import { useState } from 'react'
import { ArrowUpRight, BookOpen, Camera, Landmark, ShieldAlert, Sparkles } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { HISTORY_TIMELINE, MAWANGDUI_ARTIFACTS, MAWANGDUI_NOTE } from '../data/history.js'
import { getSources } from '../data/sources.js'
import { imageFor } from '../data/images.js'

export function HistoryTimeline() {
  const [activeId, setActiveId] = useState('mawangdui')
  const active = HISTORY_TIMELINE.find((item) => item.id === activeId) || HISTORY_TIMELINE[0]
  const sources = getSources([active.source])

  return (
    <section className="section history-section" id="history">
      <div className="section-inner">
        <SectionTitle
          index="07"
          eyebrow="THE HISTORICAL EXPERIENCE"
          title="A city that keeps rebuilding itself"
          chinese="长沙历史"
          description="Ten moments from the deep past to the present. Select an era to see what changed, where it happened, and why it still matters in the city today."
        />

        <Reveal className="timeline-shell">
          <div className="timeline-rail" role="tablist" aria-label="Historical eras">
            {HISTORY_TIMELINE.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active.id}
                className={item.id === active.id ? 'is-active' : ''}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.year}</span>
                <strong>{item.era}</strong>
              </button>
            ))}
          </div>

          <div className="timeline-detail" key={active.id}>
            <div className="timeline-detail-year">{active.year}</div>
            <div className="timeline-detail-copy">
              <span className="mini-kicker">{active.era}</span>
              <h3>{active.title}</h3>
              <p>{active.text}</p>
              <div className="timeline-detail-meta">
                <span><Landmark size={13} /> {active.place}</span>
                <a href={sources[0]?.url} target="_blank" rel="noreferrer">
                  <BookOpen size={13} /> {sources[0]?.label} <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>

          <div className="timeline-progress">
            {HISTORY_TIMELINE.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === active.id ? 'is-active' : ''}
                onClick={() => setActiveId(item.id)}
                aria-label={`Go to ${item.era}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function MawangduiMuseum() {
  const [activeId, setActiveId] = useState('silk-painting')
  const active = MAWANGDUI_ARTIFACTS.find((item) => item.id === activeId) || MAWANGDUI_ARTIFACTS[0]

  return (
    <section className="section mawangdui-section" id="mawangdui">
      <div className="section-inner">
        <SectionTitle
          index="08"
          eyebrow="MUSEUM EXPERIENCE · MAWANGDUI"
          title="A Han household under the earth"
          chinese="马王堆汉墓"
          description="Three Western Han tombs, excavated in 1972–1974, preserved a world of silk, lacquer, food and books. This is a guided look at what survived and why it matters."
        />

        <div className="mawangdui-hero">
          <div className="mawangdui-hero-image">
            <img src={imageFor('hunan-museum').src} alt="Hunan Museum, home of the Mawangdui collection" />
            <span><Landmark size={13} /> HUNAN MUSEUM · CHANGSHA</span>
          </div>
          <div className="mawangdui-hero-copy">
            <Tag tone="amber">ARCHAEOLOGY · WESTERN HAN</Tag>
            <h3>The tombs of the Marquis of Dai</h3>
            <p>
              Li Cang, his wife Xin Zhui and a younger family member were buried at Mawangdui in the second century BCE.
              The tombs were sealed with charcoal and clay, which preserved organic material that almost never survives:
              silk, lacquer, food, medicine and manuscripts.
            </p>
            <div className="mawangdui-stats">
              <div><strong>3</strong><span>tombs</span></div>
              <div><strong>1972–74</strong><span>excavation</span></div>
              <div><strong>Hunan Museum</strong><span>collection</span></div>
            </div>
            <a className="secondary-button small" href="https://www.hnmuseum.com/" target="_blank" rel="noreferrer">
              Visit the official museum site <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="mawangdui-layout">
          <div className="mawangdui-list" role="tablist" aria-label="Mawangdui artifacts">
            {MAWANGDUI_ARTIFACTS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active.id}
                className={item.id === active.id ? 'is-active' : ''}
                onClick={() => setActiveId(item.id)}
              >
                <span>{item.category}</span>
                <strong>{item.name}</strong>
                <small>{item.chinese}</small>
              </button>
            ))}
          </div>

          <div className="mawangdui-detail glass-panel" key={active.id}>
            <div className="mawangdui-detail-image">
              <img src={active.image.src} alt={active.image.note || active.name} loading="lazy" />
              <span><Camera size={12} /> {active.image.credit}</span>
            </div>
            <div className="mawangdui-detail-copy">
              <Tag tone="violet">{active.category}</Tag>
              <h3>{active.name}</h3>
              <span className="mawangdui-chinese">{active.chinese}</span>
              <p>{active.description}</p>
              <p className="mawangdui-why"><Sparkles size={14} /> <strong>Why it matters:</strong> {active.why}</p>
              <p className="mawangdui-image-note"><ShieldAlert size={13} /> {active.imageNote}</p>
            </div>
          </div>
        </div>

        <div className="mawangdui-note">
          <ShieldAlert size={17} />
          <p>{MAWANGDUI_NOTE}</p>
        </div>
      </div>
    </section>
  )
}
