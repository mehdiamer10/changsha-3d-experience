import { useEffect, useState } from 'react'
import { Compass, Globe2, Menu, Presentation, X } from 'lucide-react'

const LINKS = [
  { id: 'landmarks', label: '3D City' },
  { id: 'atlas', label: 'Atlas' },
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'history', label: 'History' },
  { id: 'oneday', label: 'One Day' },
  { id: 'modern', label: 'Modern' },
  { id: 'experience-lab', label: 'Experiences' },
  { id: 'assistant', label: 'AI Guide' },
]

export default function Navbar({ onNavigate, onPresent, onOpenShowcase }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <nav className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <button type="button" className="brand" onClick={() => go('top')} aria-label="Back to top">
        <span className="brand-icon"><Globe2 size={20} /></span>
        <span>CHANGSHA<span className="brand-light">.LIVING</span></span>
      </button>

      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {LINKS.map((link) => (
          <button key={link.id} type="button" onClick={() => go(link.id)}>
            {link.label}
          </button>
        ))}
      </div>

      <div className="nav-actions">
        <span className="nav-location"><span className="live-dot" /> HUNAN, CHINA</span>
        <button type="button" className="showcase-button" onClick={onOpenShowcase} title="Open the full-screen real Changsha viewer">
          <Compass size={15} /> <span>Real City</span>
        </button>
        <button type="button" className="present-button" onClick={onPresent}>
          <Presentation size={16} /> <span>Present</span>
        </button>
        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </nav>
  )
}
