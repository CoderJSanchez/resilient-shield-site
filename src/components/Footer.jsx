import { Link } from 'react-router-dom';
import './Footer.css';

const LOGO_URL = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/9fe62f05-c8cb-4b5d-bbc8-3a17eb725319/673DD80D-123C-46F9-B5EE-CFDF1243AAA5.PNG';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src={LOGO_URL} alt="Resilient Shield LLC" className="footer__logo" />
            <p className="footer__tagline">
              Built on integrity, honor and commitment. Professional security services designed to protect what matters most.
            </p>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Navigation</h4>
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/book">Book Now</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__list">
              <li>Executive Protection</li>
              <li>Residential Security</li>
              <li>Security Consulting</li>
              <li>Threat Assessments</li>
              <li>Secure Transportation</li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <ul className="footer__list">
              <li>
                <a href="mailto:info@resilientshieldllc.com">info@resilientshieldllc.com</a>
              </li>
              <li>
                <a href="tel:+14696089306">(469) 608-9306</a>
              </li>
              <li>Texas, USA</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Resilient Shield LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
