import { useState } from 'react';
import { CONTACT_INFO } from '../data/profileData';
import { assetUrl } from '../utils/assets';
import { LocationPinIcon, PhoneIcon } from './Icons';
import { Reveal, SectionHeader } from './SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(CONTACT_INFO.phoneRaw);
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section className="section section--ivory page-section" id="contact">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Public Connect"
          title="Connect with Sri Pulimamidi Raju"
          subtitle="Reach the Sadashivpet camp office directly for education initiatives, healthcare support, PMR Foundation programmes, or community assistance across Sangareddy."
        />

        <div className="connect-grid">
          <Reveal className="connect-hero-card">
            <div className="connect-hero-card__avatar">
              <img
                src={assetUrl('/assets/images/raju-portrait.webp')}
                alt="Sri Pulimamidi Raju"
                width="140"
                height="188"
              />
            </div>
            <div className="connect-hero-card__body">
              <span className="connect-hero-card__eyebrow">Direct Office Line</span>
              <h3 className="connect-hero-card__name">{CONTACT_INFO.name}</h3>
              <p className="connect-hero-card__role">
                Mudiraj Sangam Sangareddy District President · PMR Foundation Chairman
              </p>
              <a className="connect-phone-display" href={CONTACT_INFO.phoneHref}>
                <PhoneIcon size={22} />
                <span>{CONTACT_INFO.phoneRaw}</span>
              </a>
              <div className="connect-actions">
                <a className="btn btn--primary" href={CONTACT_INFO.phoneHref}>
                  Call {CONTACT_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleCopyPhone}
                >
                  {copied ? 'Number Copied' : 'Copy Number'}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal className="connect-details-card">
            <h3 className="contact-panel__title">Camp Office &amp; Outreach</h3>
            <p className="contact-panel__sub">
              Citizens, students, families, and community representatives across Sadashivpet and Sangareddy are welcome to connect directly by telephone or in person.
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <LocationPinIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Camp Office &amp; Residence</span>
                  <span className="contact-item__val">{CONTACT_INFO.address}</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <PhoneIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Direct Telephone</span>
                  <a className="contact-item__val" href={CONTACT_INFO.phoneHref}>
                    {CONTACT_INFO.phoneDisplay} ({CONTACT_INFO.phoneRaw})
                  </a>
                </div>
              </div>
            </div>

            <div className="connect-focus-box">
              <strong>Key Community Support Areas</strong>
              <ul>
                <li>Education assistance, school infrastructure &amp; youth sports encouragement</li>
                <li>Healthcare outreach, clean water plants &amp; maternal care support</li>
                <li>PMR Foundation welfare, Annadanam &amp; Sadashivpet civic assistance</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
