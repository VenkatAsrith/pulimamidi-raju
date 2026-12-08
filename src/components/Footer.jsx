import {
  CONTACT_INFO,
  DEVELOPER_CREDITS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LEGAL_PAGES,
  NAV_PAGES,
} from '../data/profileData';

export function Footer({ onNavigate }) {
  const go = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__name">{CONTACT_INFO.name}</div>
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
            <h4>Pages</h4>
            <ul>
              {NAV_PAGES.map((link) => (
                <li key={link.path}>
                  <a href={link.path} onClick={(e) => go(e, link.path)}>
                    {link.mobileLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Connect &amp; Legal</h4>
            <ul>
              <li>H.No. 4-1-1/8/26/6, Guru Nagar Colony</li>
              <li>Sadashivpet, Sangareddy, Telangana – 502291</li>
              <li>
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
              </li>
              {LEGAL_PAGES.map((page) => (
                <li key={page.path} className="footer__credit-item">
                  <a href={page.path} onClick={(e) => go(e, page.path)}>
                    {page.label} &rarr;
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; 2026 {CONTACT_INFO.name} · Sadashivpet, Sangareddy, Telangana.{' '}
            <a href="/copyright" onClick={(e) => go(e, '/copyright')}>
              Copyright Notice
            </a>
          </span>
          <span>
            Lead Developer:{' '}
            <a
              href={DEVELOPER_CREDITS.leadDeveloper.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {DEVELOPER_CREDITS.leadDeveloper.name}
            </a>{' '}
            · Research &amp; Author:{' '}
            <a
              href={DEVELOPER_CREDITS.researcher.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {DEVELOPER_CREDITS.researcher.name}
            </a>{' '}
            ·{' '}
            <a href="/developers" onClick={(e) => go(e, '/developers')}>
              Credits Page
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
