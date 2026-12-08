import { PROFILE_META } from '../data/profileData';
import { Reveal, SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section className="section section--white" id="about">
      <div className="container">
        <SectionHeader
          eyebrow="Personal Profile"
          title="Rooted in Sadashivpet, Committed to Sangareddy"
          subtitle="From humble beginnings in Pathakeri village to grassroots municipal governance, community leadership, and regional philanthropy through the PMR Foundation."
        />

        <div className="about-grid">
          <Reveal className="about-media">
            <div className="about-photo-card">
              <img
                src="/assets/images/raju-about-portrait.webp"
                alt="Sri Pulimamidi Raju in traditional white attire with tilak and folded hands"
                width="1000"
                height="1107"
                loading="lazy"
              />
            </div>

            <div className="about-split-photos">
              <div className="full-length-box">
                <img
                  src="/assets/images/raju-full-length.webp"
                  alt="Full-length portrait of Sri Pulimamidi Raju waving to community members"
                  width="352"
                  height="708"
                  loading="lazy"
                />
              </div>
              <div className="about-quote-box">
                <p>
                  “Outstanding leaders go out of the way to boost the self-esteem of their people. When communities believe in themselves, what they can accomplish together is remarkable.”
                </p>
                <span>PMR · Sadashivpet</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="about-prose">
            <h3>Early Life &amp; Family Roots</h3>
            <p>
              Born on December 15, 1980, to Late Sri Pulimamidi Mallaiah and Smt. Pulimamidi Bhagamma in Pathakeri village of Sadashivpet Mandal, Sangareddy District, Sri Pulimamidi Raju grew up closely connected to the everyday realities of rural and semi-urban Telangana. He completed his Secondary School Certificate (SSC) in 1995–1996 at Government / Zilla Parishad Boys’ High School in Sadashivpet.
            </p>

            <h3>Enterprise &amp; Infrastructure</h3>
            <p>
              Alongside public service, he built an entrepreneurial career in regional infrastructure and urban development as the founder of <strong>PMR Developer Infrastructure</strong> (and Pulimamidi Raju Infra LLP), contributing to local housing and civic growth around Sadashivpet and Sangareddy.
            </p>

            <h3>Community Leadership &amp; Governance</h3>
            <p>
              In 2020, voters elected him as the <strong>12th Ward Councillor in Sadashivpet Municipality</strong>, where his spouse Smt. Pulimamidi Mamatha Raju also serves as Ward 12 Councillor in municipal welfare drives. In 2021, he was elected <strong>Sangareddy District President of the Telangana Mudiraj Sangam</strong> and appointed President of the 5-Constituency Mudiraj Sangham, representing Backward Class communities and coordinating welfare initiatives across the district.
            </p>

            <h3>Public Service &amp; Political Journey</h3>
            <p>
              Beginning his political journey with the BRS in 2013, he later contested the November 2023 Telangana Legislative Assembly election from the Sangareddy constituency on a BJP ticket, polling <strong>20,921 votes</strong> (11.16% vote share) and deepening his grassroots engagement across the constituency. In April 2024, he joined the <strong>Indian National Congress (INC)</strong> in Hyderabad in the presence of Chief Minister A. Revanth Reddy, continuing his active involvement in Sangareddy and Sadashivpet public life.
            </p>

            <div className="profile-meta-grid">
              {PROFILE_META.map((item) => (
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
