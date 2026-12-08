import { BIODATA_SPECS } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section className="section section--white" id="about">
      <div className="container">
        <SectionHeader
          eyebrow="Early Life & Profile"
          title="Rooted in Pathakeri & Sadashivpet"
          subtitle="From Zilla Parishad Boys’ High School in Sadashivpet to building regional infrastructure through PMR Developer Infrastructure and serving Sangareddy communities."
        />

        <div className="about-grid">
          <Reveal className="about-media">
            <div className="about-photo-card">
              <img
                src={assetUrl('/assets/images/raju-about-portrait.webp')}
                alt="Sri Pulimamidi Raju in traditional white attire with tilak and folded hands"
                width="1000"
                height="1107"
                loading="lazy"
              />
            </div>

            <div className="about-split-photos">
              <div className="full-length-box">
                <img
                  src={assetUrl('/assets/images/raju-full-length.webp')}
                  alt="Full-length portrait of Sri Pulimamidi Raju waving to community members"
                  width="352"
                  height="708"
                  loading="lazy"
                />
              </div>
              <div className="about-quote-box">
                <p>
                  “Outstanding leaders go out of the way to boost the self-esteem of their personnel. If people believe in themselves, what they can accomplish is amazing.”
                </p>
                <span>Sri Pulimamidi Raju (PMR)</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="about-prose">
            <h3>Early Life &amp; Childhood</h3>
            <p>
              On <strong>15 December 1980</strong>, Pulimamidi Raju was born to Sri Pulimamidi Mallaiah and Smt. Pulimamidi Bhagamma in <strong>Pathakeri village</strong>, Sadashivpet Mandal, Sangareddy District, Telangana. He completed his Secondary Board of Education (SSC) at <strong>Zilla Parishad Boys’ High School, Sadashivpet</strong>, during 1995–1996.
            </p>

            <h3>Endeavor in PMR Developer Infrastructure</h3>
            <p>
              As the founder and driving force behind <strong>PMR Developer Infrastructure</strong>, Sri Pulimamidi Raju channeled entrepreneurial energy into regional development—supporting improvements in transportation, housing, and urban planning while creating sustainable livelihoods across Sadashivpet and Sangareddy.
            </p>

            <h3>Civic &amp; Political Trajectory</h3>
            <p>
              Active in local social initiatives for many years, he entered organized politics with the BRS in 2013 and was elected <strong>12th Ward Councillor in Sadashivpet</strong> in 2020. In November 2023, he contested the Telangana Legislative Assembly election from the Sangareddy constituency on a BJP ticket (securing 20,921 votes), and in April 2024 transitioned to the Indian National Congress in Hyderabad alongside Chief Minister A. Revanth Reddy.
            </p>

            <div className="profile-meta-grid">
              {BIODATA_SPECS.map((item) => (
                <div className="meta-pill" key={item.key}>
                  <span className="meta-pill__k">{item.key}</span>
                  <span className="meta-pill__v">{item.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
