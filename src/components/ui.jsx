import { useInView } from '../hooks/useInView.js'

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function SectionTitle({ index, eyebrow, title, chinese, description }) {
  return (
    <Reveal className="section-title-wrap">
      <div className="section-kicker">
        <span className="kicker-index">{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="section-title-row">
        <h2>{title}</h2>
        {chinese && <span className="section-chinese">{chinese}</span>}
      </div>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  )
}

export function GlassPanel({ children, className = '' }) {
  return <div className={`glass-panel ${className}`.trim()}>{children}</div>
}

export function Tag({ children, tone = 'cyan' }) {
  return <span className={`tag tag-${tone}`}>{children}</span>
}

export function ProgressBar({ value, max, tone = 'cyan' }) {
  const width = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div className="progress-track">
      <div className={`progress-fill progress-${tone}`} style={{ width: `${width}%` }} />
    </div>
  )
}
