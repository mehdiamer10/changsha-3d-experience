import { SectionTitle } from './ui.jsx'
import { AudiencePoll, DiscoveryChallenge } from './ClassroomFeatures.jsx'

export default function ClassroomSection({ onOpenPlace }) {
  return (
    <section className="section classroom-section" id="classroom">
      <div className="section-inner">
        <SectionTitle
          index="15"
          eyebrow="INTERACTIVE CLASSROOM"
          title="Test what you noticed"
          chinese="互动课堂"
          description="Two live activities for a classroom or a presentation: a landmark discovery challenge and an audience vote. Both work without a network connection once the page is loaded."
        />
        <div className="classroom-layout">
          <DiscoveryChallenge onOpenPlace={onOpenPlace} />
          <AudiencePoll />
        </div>
      </div>
    </section>
  )
}
