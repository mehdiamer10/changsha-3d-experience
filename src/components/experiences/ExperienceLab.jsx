import { useState } from 'react'
import {
  AudioLines, ChefHat, Compass, Crown, Landmark, Languages, Play, Sparkles,
} from 'lucide-react'
import { Reveal, SectionTitle } from '../ui.jsx'
import VirtualTour from './VirtualTour.jsx'
import Soundscape from './Soundscape.jsx'
import VirtualMuseum from './VirtualMuseum.jsx'
import CookingLab from './CookingLab.jsx'
import DirectorMode from './DirectorMode.jsx'
import LocalSpeech from './LocalSpeech.jsx'
import NinetySecondDay from './NinetySecondDay.jsx'

const TABS = [
  { id: 'tour', label: '360° Tours', short: '360°', icon: Compass, component: VirtualTour },
  { id: 'sound', label: 'Soundscape', short: 'Sound', icon: AudioLines, component: Soundscape },
  { id: 'museum', label: 'Virtual Museum', short: 'Museum', icon: Landmark, component: VirtualMuseum },
  { id: 'cook', label: 'Cooking', short: 'Cook', icon: ChefHat, component: CookingLab },
  { id: 'director', label: 'You Are the Director', short: 'Director', icon: Crown, component: DirectorMode },
  { id: 'speech', label: 'Speak Like a Local', short: 'Local', icon: Languages, component: LocalSpeech },
  { id: 'dayfilm', label: 'A Day in 90 Seconds', short: '90 sec', icon: Play, component: NinetySecondDay },
]

export default function ExperienceLab({ onFlyTo }) {
  const [active, setActive] = useState('tour')
  const Current = TABS.find((tab) => tab.id === active)?.component || VirtualTour

  return (
    <section className="section experience-section" id="experience-lab">
      <div className="section-inner">
        <SectionTitle
          index="17"
          eyebrow="THE LIVING EXPERIENCE · INTERACTIVE LAB"
          title="Seven ways to step inside the city"
          chinese="沉浸体验"
          description="Geographic orbits, original soundscapes, an examination room, a cooking lab, audience-directed camera flights, pronunciation practice and a ninety-second day."
        />

        <Reveal>
          <div className="exp-tabs" role="tablist" aria-label="Experience modules">
            {TABS.map((tab) => {
              const Icon = tab.icon
              return (
                <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? 'is-active' : ''} onClick={() => setActive(tab.id)}>
                  <Icon size={15} />
                  <span>{tab.label}</span>
                  <small>{tab.short}</small>
                </button>
              )
            })}
          </div>

          <div className="exp-panel" key={active}>
            <Current onFlyTo={onFlyTo} />
          </div>
        </Reveal>

        <div className="exp-footnote">
          <Sparkles size={14} />
          <p>Every module states what is real, what is reconstructed and what is unavailable. No ordinary photograph is presented as a 360° panorama, and no synthesized audio is presented as a field recording.</p>
        </div>
      </div>
    </section>
  )
}
