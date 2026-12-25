import { useState } from 'react'
import { Clock3, Sparkles, WandSparkles } from 'lucide-react'
import { Reveal, SectionTitle, Tag } from './ui.jsx'
import { assetUrl } from '../utils/assetUrl.js'

function HistoricScene() {
  return (
    <svg viewBox="0 0 1000 560" className="then-scene" preserveAspectRatio="xMidYMid slice" aria-label="Illustration of historic Changsha">
      <defs>
        <linearGradient id="oldsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b3448" />
          <stop offset="100%" stopColor="#6b6452" />
        </linearGradient>
        <linearGradient id="oldriver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#335c67" />
          <stop offset="100%" stopColor="#162f3f" />
        </linearGradient>
      </defs>
      <rect width="1000" height="560" fill="url(#oldsky)" />
      <circle cx="760" cy="130" r="52" fill="#d8b878" opacity="0.5" />
      <path d="M0 380 Q220 330 420 370 T1000 340 L1000 560 L0 560 Z" fill="#5b5243" />
      <path d="M420 370 Q620 410 700 560 L1000 560 L1000 340 Z" fill="url(#oldriver)" opacity="0.85" />
      <g fill="#2c2c28" opacity="0.95">
        <path d="M60 380 L60 300 L180 300 L180 380 Z" />
        <path d="M45 300 L120 262 L195 300 Z" />
        <path d="M205 385 L205 320 L300 320 L300 385 Z" />
        <path d="M190 320 L252 285 L315 320 Z" />
        <path d="M320 390 L320 335 L405 335 L405 390 Z" />
        <path d="M305 335 L362 305 L420 335 Z" />
      </g>
      <g fill="#3a3228">
        <rect x="730" y="230" width="16" height="150" />
        <rect x="760" y="230" width="16" height="150" />
        <rect x="790" y="230" width="16" height="150" />
        <path d="M720 232 L773 190 L826 232 Z" />
        <path d="M736 200 L773 166 L810 200 Z" />
      </g>
      <g stroke="#c9a86c" strokeWidth="2" opacity="0.7" fill="none">
        <path d="M0 455 Q200 430 400 460 T1000 440" />
      </g>
      <rect width="1000" height="560" fill="#0b1a24" opacity="0.28" />
    </svg>
  )
}

export function ThenNowSlider() {
  const [split, setSplit] = useState(50)

  return (
    <Reveal className="comparison-wrap">
          <div className="compare-frame">
            <div className="compare-layer then-layer"><HistoricScene /></div>
            <div className="compare-layer now-layer" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
              <img src={assetUrl('/assets/landmarks/yuelu-mountain.jpg')} alt="Modern Changsha seen from Yuelu Mountain" loading="lazy" />
            </div>
            <div className="compare-divider" style={{ left: `${split}%` }}>
              <span className="compare-handle">↔</span>
            </div>
            <span className="compare-label then-label">THEN · HISTORIC ILLUSTRATION</span>
            <span className="compare-label now-label">NOW · REAL PHOTOGRAPH</span>
            <input
              type="range"
              min="0"
              max="100"
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              aria-label="Compare historical illustration with modern photograph"
              className="compare-range"
            />
          </div>

          <div className="compare-columns">
            <div className="compare-col">
              <span className="compare-col-title"><Clock3 size={16} /> THEN</span>
              <ul>
                <li>Qin commandery and Han kingdom capital.</li>
                <li>Yuelu Academy founded in 976.</li>
                <li>Rice and tea trade flourished in the late Qing.</li>
                <li>Much of the old city was lost in the 1938 Wenxi Fire.</li>
              </ul>
              <Tag tone="amber">ILLUSTRATION · NOT A HISTORICAL PHOTOGRAPH</Tag>
            </div>
            <div className="compare-col">
              <span className="compare-col-title"><Sparkles size={16} /> NOW</span>
              <ul>
                <li>Capital of Hunan with a national transport hub.</li>
                <li>62 higher-education institutions as of 2025.</li>
                <li>Manufacturing and research clusters along the Xiang.</li>
                <li>Riverfront public space and a dense metro network.</li>
              </ul>
              <Tag tone="cyan">PHOTOGRAPH · CHANGSHA FROM YUELU MOUNTAIN</Tag>
            </div>
          </div>
    </Reveal>
  )
}

export function ThenNow() {
  return (
    <section className="section comparison-section" id="comparison">
      <div className="section-inner">
        <SectionTitle
          index="13"
          eyebrow="THEN / NOW"
          title="A city rebuilt again and again"
          chinese="今昔对比"
          description="Drag the divider to compare an illustrative reconstruction of historic Changsha with a real photograph of the modern city."
        />
        <ThenNowSlider />
      </div>
    </section>
  )
}

export function FutureVision() {
  return (
    <section className="section future-section" id="future">
      <div className="section-inner">
        <SectionTitle
          index="08"
          eyebrow="FUTURE VISION"
          title="Changsha in 2050?"
          chinese="未来畅想"
          description="A fictional AI-generated concept built for this presentation. It is not a prediction, urban plan or depiction of a real place."
        />
        <Reveal className="future-layout">
          <div className="future-image-wrap">
            <img src={assetUrl('/assets/changsha-2050.png')} alt="Fictional AI-generated concept of Changsha in 2050" loading="lazy" />
            <div className="fiction-badge"><WandSparkles size={15} /> FICTIONAL · AI-GENERATED CONCEPT</div>
          </div>
          <div className="future-copy glass-panel">
            <span className="mini-kicker">IMAGINATION, LABELLED HONESTLY</span>
            <h3>What is real here — and what is not</h3>
            <div className="future-points">
              <div><strong>Real geography</strong><p>The Xiang River, Orange Isle and the Yuelu Mountain backdrop refer to actual features of Changsha.</p></div>
              <div><strong>Fictional architecture</strong><p>The towers, transit systems and lighting are invented by an image model. No such buildings exist.</p></div>
              <div><strong>No forecast</strong><p>This image is not based on planning documents and must not be read as a prediction or official proposal.</p></div>
            </div>
            <p className="future-footnote">
              The visit to this section is deliberately explicit: AI visualization is powerful precisely because it looks convincing.
              A technical presentation should label generated content clearly.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
