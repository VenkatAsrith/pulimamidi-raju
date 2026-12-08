import { COMMUNITY_LEADERSHIP_PILLARS } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function CommunityLeadership() {
  return (
    <section className="section section--white" id="community">
      <div className="container">
        <SectionHeader
          eyebrow="Community Stewardship"
          title="Mudiraj Sangam & Five-Constituency Leadership"
          subtitle="Elected in 2021 as Sangareddy District President of the Mudiraj Sangam and appointed President of the Five-Constituency Mudiraj Sangham—representing Backward Class aspirations with unity and purpose."
        />

        <div className="leadership-banner reveal">
          <div className="leadership-banner__photo">
            <img
              src={assetUrl('/assets/images/public-meeting-02.webp')}
              alt="Sangareddy District Mudiraj Sangam awareness convention led by Sri Pulimamidi Raju"
              width="1400"
              height="721"
              loading="lazy"
            />
          </div>
          <div className="leadership-banner__content">
            <span className="eyebrow">Mandate Since 2021</span>
            <h3>Voice of the Sangareddy Mudiraj Community</h3>
            <p>
              Built on years of grassroots trust, Sri Pulimamidi Raju assumed leadership across all five constituencies of Sangareddy District—improving visibility for community challenges, advocating for educational and socio-economic advancement, and strengthening access to welfare schemes.
            </p>
            <div className="leadership-banner__tags">
              <span>District President (2021)</span>
              <span>5-Constituency President</span>
              <span>12th Ward Councillor (2020)</span>
            </div>
          </div>
        </div>

        <div className="pillars-grid">
          {COMMUNITY_LEADERSHIP_PILLARS.map((pillar) => (
            <Reveal as="article" className="pillar-card" key={pillar.title}>
              <span className="pillar-card__cat">{pillar.category}</span>
              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__desc">{pillar.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
