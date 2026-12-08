import { NAV_LINKS } from '../data/profileData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__name">Sri Pulimamidi Raju</div>
            <p className="footer__desc">
              Public leadership portfolio documenting civic service, Mudiraj Sangam stewardship, PMR Foundation welfare work, and regional engagement across Sadashivpet and Sangareddy, Telangana.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul>
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.mobileLabel}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Camp Office &amp; Connect</h4>
            <ul>
              <li>Guru Nagar Colony, Sadashivpet</li>
              <li>Sangareddy District, Telangana – 502291</li>
              <li>
                <a href="tel:+917032395933">+91 70323 95933</a>
              </li>
              <li>
                <a href="#contact">Send a Community Enquiry &rarr;</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; 2026 Sri Pulimamidi Raju (PMR) · Sadashivpet, Sangareddy, Telangana</span>
          <span>Personal Leadership &amp; Community Portfolio</span>
        </div>
      </div>
    </footer>
  );
}
