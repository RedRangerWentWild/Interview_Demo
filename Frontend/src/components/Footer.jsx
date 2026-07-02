import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__top">
        <div className="footer__col">
          <div className="footer__mark">
            <img src="/assets/logo-icon.png" alt="Work With Dignity" className="footer__mark-icon" />
            Work With Dignity
          </div>
          <p className="footer__desc">
            Connecting society, government, and market to build sustainable,
            dignified livelihoods across India.
          </p>
          <div className="footer__social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M22 5.9c-.7.3-1.5.6-2.4.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.9a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.6a11.6 11.6 0 0 0 6.3 1.9c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1Z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.4c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9Z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Quick links</div>
          <Link to="/about">Who We Are</Link>
          <Link to="/initiatives">Our Initiatives</Link>
          <Link to="/partner">Partner With Us</Link>
          <Link to="/volunteer">Volunteers</Link>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Get in touch</div>
          <div className="footer__contact-row">
            <span>+91 98208 66406</span>
          </div>
          <div className="footer__contact-row">
            <span>info@workwithdignity.org</span>
          </div>
          <div className="footer__contact-row">
            <span>
              414, Senapati Bapat Marg, Empire Industries Complex, Empire
              Business Centre, Lower Parel, Mumbai, Maharashtra 400013
            </span>
          </div>
        </div>
      </div>

      <div className="wrap footer__bottom">
        <span className="footer__meta">Copyright © 2026 Work With Dignity · Registered NGO</span>
      </div>
    </footer>
  );
}

export default Footer;
