import { Globe2, Presentation } from 'lucide-react'
import { SOURCES } from '../data/changsha.js'

export default function Footer({ onPresent }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Globe2 size={22} />
          <div><strong>CHANGSHA 3D EXPERIENCE</strong><span>React · Three.js · React Three Fiber · AI</span></div>
        </div>
        <button type="button" className="present-button" onClick={onPresent}><Presentation size={15} /> Enter presentation mode</button>
      </div>
      <div className="footer-links">
        <span>SOURCES & CREDITS</span>
        {SOURCES.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>
        ))}
      </div>
      <div className="footer-bottom">
        <span>PHOTOGRAPHY: WIKIMEDIA COMMONS CONTRIBUTORS · INDIVIDUAL FILE PAGES LINKED IN THE LANDMARK CARDS</span>
        <span>BUILT AS A COMPUTER SCIENCE PRESENTATION PROJECT · 2026</span>
      </div>
    </footer>
  )
}
