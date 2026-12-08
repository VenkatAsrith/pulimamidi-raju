import { DEVELOPER_CREDITS, FACEBOOK_URL, INSTAGRAM_URL, NAV_LINKS } from '../data/profileData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__name">Sri Pulimamidi Raju (PMR)</div>
            <p className="footer__desc">
              Public leadership portfolio presenting Sri Pulimamidi Raju’s vision for education and healthcare, Mudiraj Sangam stewardship, PMR Foundation social initiatives, and regional service across Sadashivpet and Sangareddy, Telangana.
            </p>
            <div className="footer__socials">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h4>Sections</h4>
            <ul>
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.mobileLabel}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Camp Office &amp; Credits</h4>
            <ul>
              <li>H.No. 4-1-1/8/26/6, Guru Nagar Colony</li>
              <li>Sadashivpet, Sangareddy, Telangana – 502291</li>
              <li>
                <a href="tel:+917032395933">+91 70323 95933</a>
              </li>
              <li className="footer__credit-item">
                Lead Developer (MERN Stack):{' '}
                <a
                  href={DEVELOPER_CREDITS.leadDeveloper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {DEVELOPER_CREDITS.leadDeveloper.name}
                </a>
              </li>
              <li className="footer__credit-item">
                Research:{' '}
                <a
                  href={DEVELOPER_CREDITS.researcher.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {DEVELOPER_CREDITS.researcher.name}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; 2026 Sri Pulimamidi Raju (PMR) · Sadashivpet, Sangareddy, Telangana. All Rights Reserved.
          </span>
          <span>
            Engineered by{' '}
            <a
              href={DEVELOPER_CREDITS.leadDeveloper.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {DEVELOPER_CREDITS.leadDeveloper.name}
            </a>{' '}
            · Research by{' '}
            <a
              href={DEVELOPER_CREDITS.researcher.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {DEVELOPER_CREDITS.researcher.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
