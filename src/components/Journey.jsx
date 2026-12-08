import { TIMELINE_MILESTONES } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function Journey() {
  return (
    <section className="section section--ivory" id="journey">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Chronological Journey"
          title="Milestones in Public & Community Life"
          subtitle="A documented timeline of education, civic representation, community stewardship, and electoral participation in Sangareddy district."
        />

        <div className="timeline">
          {TIMELINE_MILESTONES.map((item) => (
            <Reveal as="article" className="timeline__item" key={item.year}>
              <span className="timeline__node" aria-hidden="true" />
              <div className="timeline__card">
                <span className="timeline__year">{item.year}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__desc">{item.description}</p>
                <p className="timeline__source">{item.source}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
