import { useState } from 'react'
import {
  ArrowUpRight, Building2, BusFront, GraduationCap, Landmark, Lightbulb,
  Plane, TrainFront, TrendingUp, Users,
} from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import {
  DAILY_LIFE, ECONOMY_SECTORS, MODERN_NOTE, MODERN_STATS,
  TRANSPORT_MODES, UNIVERSITIES, YOUTH_CULTURE,
} from '../data/modern.js'
import { getSources } from '../data/sources.js'

const TABS = [
  { id: 'economy', label: 'Economy & technology', icon: TrendingUp },
  { id: 'transport', label: 'Transport', icon: TrainFront },
  { id: 'education', label: 'Universities', icon: GraduationCap },
  { id: 'life', label: 'Daily life', icon: Users },
]

export default function ModernChangsha() {
  const [tab, setTab] = useState('economy')

  return (
    <section className="section modern-section" id="modern">
      <div className="section-inner">
        <SectionTitle
          index="10"
          eyebrow="MODERN CHANGSHA"
          title="Cranes, glass and code"
          chinese="现代长沙"
          description="A manufacturing city with a research base, a media industry and a very public night life. Every statistic below keeps its reporting year."
        />

        <div className="modern-stats">
          {MODERN_STATS.map((stat, index) => (
            <Reveal className="modern-stat" key={stat.label} delay={index * 60}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <small>{stat.detail}</small>
              <em>{stat.year}</em>
            </Reveal>
          ))}
        </div>

        <div className="modern-layout">
          <div className="modern-tabs" role="tablist" aria-label="Modern Changsha topics">
            {TABS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={tab === item.id ? 'is-active' : ''}
                  onClick={() => setTab(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>

          <div className="modern-detail" key={tab}>
            {tab === 'economy' && (
              <div className="modern-card-grid">
                {ECONOMY_SECTORS.map((sector) => (
                  <article className="modern-card glass-panel" key={sector.id}>
                    <span className="modern-card-icon"><Building2 size={17} /></span>
                    <h3>{sector.title}</h3>
                    <p>{sector.text}</p>
                  </article>
                ))}
              </div>
            )}

            {tab === 'transport' && (
              <div className="modern-card-grid">
                {TRANSPORT_MODES.map((mode) => (
                  <article className="modern-card glass-panel" key={mode.id}>
                    <span className="modern-card-icon">
                      {mode.id === 'air' ? <Plane size={17} /> : mode.id === 'rail' ? <TrainFront size={17} /> : mode.id === 'metro' ? <BusFront size={17} /> : <Landmark size={17} />}
                    </span>
                    <h3>{mode.title}</h3>
                    <p>{mode.text}</p>
                    <small className="modern-tip">{mode.tip}</small>
                  </article>
                ))}
              </div>
            )}

            {tab === 'education' && (
              <div className="university-list">
                {UNIVERSITIES.map((uni) => (
                  <article className="university-card" key={uni.id}>
                    <div>
                      <h3>{uni.name}</h3>
                      <span>{uni.chinese}</span>
                    </div>
                    <p>{uni.note}</p>
                    <small>{uni.strength}</small>
                  </article>
                ))}
              </div>
            )}

            {tab === 'life' && (
              <div className="daily-life">
                <div className="daily-rhythm">
                  {DAILY_LIFE.map((item, index) => (
                    <div key={item.title}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="youth-card glass-panel">
                  <span className="modern-card-icon"><Lightbulb size={17} /></span>
                  <h3>Youth culture</h3>
                  <p>{YOUTH_CULTURE}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modern-sources">
          <Tag tone="cyan">DATED STATISTICS</Tag>
          <p>{MODERN_NOTE}</p>
          <div>
            {['hunan-gov', 'hunan-statistics', 'changsha-metro'].map((id) => {
              const source = getSources([id])[0]
              if (!source) return null
              return (
                <a key={id} href={source.url} target="_blank" rel="noreferrer">
                  {source.label} <ArrowUpRight size={11} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
