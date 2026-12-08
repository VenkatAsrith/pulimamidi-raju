import { useState } from 'react';
import { FACEBOOK_URL, INSTAGRAM_URL } from '../data/profileData';
import { FacebookIcon, InstagramIcon, LocationPinIcon, PhoneIcon } from './Icons';
import { Reveal, SectionHeader } from './SectionHeader';

export function ContactSection() {
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanArea = area.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanArea || !cleanMsg) {
      setStatus({
        ok: false,
        text: 'Please fill in your name, village/ward, and message.',
      });
      return;
    }

    const formatted = `Public Connect Note for Sri Pulimamidi Raju Camp Office\nFrom: ${cleanName} (${cleanArea})\nMessage: ${cleanMsg}`;
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(formatted);
        copied = true;
      } catch {
        copied = false;
      }
    }

    setStatus({
      ok: true,
      text: copied
        ? 'Message formatted and copied to clipboard. You may share it directly with the Sadashivpet camp office (+91 70323 95933) or via Instagram and Facebook.'
        : 'Message prepared. Please reach the Sadashivpet camp office at +91 70323 95933 or connect via Instagram and Facebook.',
    });
    setName('');
    setArea('');
    setMessage('');
  };

  return (
    <section className="section section--beige" id="contact">
      <div className="container">
        <SectionHeader
          eyebrow="Public Connect"
          title="Office Address & Community Enquiries"
          subtitle="For education, healthcare, or PMR Foundation community assistance and local invitations across Sadashivpet and Sangareddy."
        />

        <div className="contact-grid">
          <Reveal className="contact-panel">
            <h3 className="contact-panel__title">Office &amp; Direct Connect</h3>
            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <LocationPinIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Permanent Address &amp; Camp Office</span>
                  <span className="contact-item__val">
                    H.No. 4-1-1/8/26/6, Guru Nagar Colony, Sadashivpet Village &amp; Mandal, Sangareddy District, Telangana – 502291
                  </span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <PhoneIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Camp Office Contact</span>
                  <a className="contact-item__val" href="tel:+917032395933">
                    +91 70323 95933
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <InstagramIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Instagram</span>
                  <a
                    className="contact-item__val contact-item__val--accent"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram — Sri Pulimamidi Raju &rarr;
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon" aria-hidden="true">
                  <FacebookIcon size={18} />
                </div>
                <div>
                  <span className="contact-item__label">Facebook</span>
                  <a
                    className="contact-item__val contact-item__val--accent"
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook — Sri Pulimamidi Raju &rarr;
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-panel">
            <h3 className="contact-panel__title">Draft a Community Note</h3>
            <p className="contact-panel__sub">
              Compose a structured community enquiry or invitation to copy and share with the Sadashivpet camp office.
            </p>
            <form className="enquiry-form" id="enquiry-form" noValidate onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="enq-name">Your Name</label>
                <input
                  type="text"
                  id="enq-name"
                  name="name"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="enq-area">Village / Ward / Mandal</label>
                <input
                  type="text"
                  id="enq-area"
                  name="area"
                  placeholder="e.g. Sadashivpet / Sangareddy"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="enq-msg">Message or Programme Details</label>
                <textarea
                  id="enq-msg"
                  name="message"
                  rows="3"
                  placeholder="Share details of your community request or event..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <button className="btn btn--primary" type="submit">
                Prepare &amp; Copy Message
              </button>
              {status && (
                <div
                  className={`form-status ${status.ok ? 'form-status--ok' : 'form-status--err'}`}
                  id="form-status"
                  role="status"
                  aria-live="polite"
                >
                  {status.text}
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
