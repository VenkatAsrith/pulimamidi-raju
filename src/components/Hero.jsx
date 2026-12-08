import { HERO_FACTS } from '../data/profileData';
import { LocationPinIcon } from './Icons';

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__location">
            <LocationPinIcon size={14} />
            Sadashivpet · Sangareddy · Telangana
          </div>

          <h1 className="hero__title">
            Sri Pulimamidi Raju
            <span>Public Leader · Community Servant · Founder, PMR Foundation</span>
          </h1>

          <p className="hero__lead">
            Rooted in Pathakeri and Sadashivpet of Sangareddy district, Sri Pulimamidi Raju (PMR) is an entrepreneur, former Sadashivpet 12th Ward Councillor, Sangareddy District President of the Mudiraj Sangam, and 2023 Sangareddy Assembly candidate—dedicated to community welfare, clean water access, and cultural stewardship across the region.
          </p>

          <div className="hero__cta">
            <a className="btn btn--primary" href="#about">Explore Profile</a>
            <a className="btn btn--secondary" href="#engagement">View Public Activities</a>
          </div>

          <div className="hero__facts">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <span className="fact__label">{fact.label}</span>
                <div className="fact__val">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="portrait-frame">
            <img
              src="/assets/images/raju-portrait.webp"
              alt="Portrait of Sri Pulimamidi Raju greeting with folded hands in white linen attire"
              width="954"
              height="1280"
              fetchPriority="high"
            />
            <div className="portrait-caption">
              <div className="portrait-caption__title">Sri Pulimamidi Raju (PMR)</div>
              <div className="portrait-caption__sub">Sadashivpet, Sangareddy District</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
