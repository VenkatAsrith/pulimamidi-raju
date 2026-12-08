import { REGION_PLACES } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { Reveal, SectionHeader } from './SectionHeader';

export function RegionalIdentity() {
  return (
    <section className="section section--beige" id="region">
      <div className="container">
        <SectionHeader
          eyebrow="Regional Identity"
          title="Sadashivpet & Sangareddy, Telangana"
          subtitle="Every chapter of Sri Pulimamidi Raju’s life—birth, schooling, enterprise, and public service—is anchored in the towns and villages of Sangareddy district along the NH-65 corridor."
        />

        <div className="region-grid">
          <Reveal className="region-map-card">
            <div className="region-map-card__head">
              <strong>Sangareddy Constituency Corridor</strong>
              <span>Telangana · 502291</span>
            </div>

            <svg
              className="region-map-svg"
              viewBox="0 0 520 270"
              width="520"
              height="270"
              role="img"
              aria-label="Schematic map of Sadashivpet, Pathakeri, Maddikunta, Kambala, and Sangareddy"
            >
              <rect x="0" y="0" width="520" height="270" rx="14" fill="#FFF9EF" stroke="rgba(201,164,92,0.35)" />
              <g stroke="rgba(201,164,92,0.18)" strokeWidth="1">
                <line x1="0" y1="68" x2="520" y2="68" />
                <line x1="0" y1="135" x2="520" y2="135" />
                <line x1="0" y1="202" x2="520" y2="202" />
                <line x1="130" y1="0" x2="130" y2="270" />
                <line x1="260" y1="0" x2="260" y2="270" />
                <line x1="390" y1="0" x2="390" y2="270" />
              </g>

              <path d="M 35 162 Q 180 130 285 138 T 485 110" fill="none" stroke="#C9A45C" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
              <path d="M 35 162 Q 180 130 285 138 T 485 110" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="6 5" />
              <text x="255" y="122" fontFamily="DM Sans, sans-serif" fontSize="10" fontWeight="700" fill="#D97706" letterSpacing="1">
                NH-65 CORRIDOR
              </text>

              <circle cx="95" cy="92" r="7" fill="#FFF9EF" stroke="#D97706" strokeWidth="2.5" />
              <text x="95" y="75" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="600" fill="#252525">Pathakeri</text>
              <text x="95" y="113" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9" fill="#57524B">Birthplace</text>

              <circle cx="195" cy="142" r="11" fill="#D97706" />
              <circle cx="195" cy="142" r="17" fill="none" stroke="#D97706" strokeWidth="1.5" opacity="0.4" />
              <text x="195" y="176" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="13" fontWeight="700" fill="#252525">Sadashivpet</text>
              <text x="195" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#57524B">Home &amp; Camp Office</text>

              <circle cx="295" cy="138" r="7" fill="#FFF9EF" stroke="#D97706" strokeWidth="2.5" />
              <text x="295" y="164" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="600" fill="#252525">Maddikunta</text>
              <text x="295" y="178" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9" fill="#57524B">54-ft Hanuman Site</text>

              <circle cx="150" cy="222" r="6.5" fill="#FFF9EF" stroke="#C9A45C" strokeWidth="2.5" />
              <text x="150" y="246" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fontWeight="600" fill="#252525">Kambala Village</text>

              <circle cx="425" cy="116" r="10" fill="#252525" stroke="#C9A45C" strokeWidth="2.5" />
              <text x="425" y="96" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="13" fontWeight="700" fill="#252525">Sangareddy</text>
              <text x="425" y="141" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="9.5" fill="#57524B">District HQ &amp; Constituency</text>
            </svg>

            <div className="region-places">
              {REGION_PLACES.map((place) => (
                <div className="place-chip" key={place.title}>
                  <strong>{place.title}</strong>
                  <span>{place.subtitle}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="region-photos">
            <figure className="region-photo-frame">
              <img
                src={assetUrl('/assets/images/hanuman-statue-project.webp')}
                alt="Community organizers standing before the 54-foot Hanuman statue under construction at Maddikunta X Road, Sadashivpet"
                width="1400"
                height="921"
                loading="lazy"
              />
              <figcaption>
                Construction of the 54-foot Sri Hanuman statue landmark at Maddikunta X Road on NH-65 in Sadashivpet, personally funded by Sri Pulimamidi Raju.
              </figcaption>
            </figure>

            <figure className="region-photo-frame">
              <img
                src={assetUrl('/assets/images/public-meeting-02.webp')}
                alt="Sangareddy District Mudiraj Sangam awareness conference led by Sri Pulimamidi Raju"
                width="1400"
                height="721"
                loading="lazy"
              />
              <figcaption>
                District-level awareness convention of the Mudiraj Sangam, Fisheries, and Women’s wings in Sangareddy.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
