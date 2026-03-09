import { Link } from 'react-router-dom';
import './Home.css';

const HERO_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/d55a9b92-6f96-4422-b619-6afe645007db/4E14AAE4-B914-4319-A003-A587CB2AA308.PNG';
const RESIDENTIAL_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/af4ab043-8365-449c-805b-57219cd09718/AA102926-C04D-414C-B3BA-EE9468372E62.PNG';
const EXECUTIVE_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/abd65ec5-86e3-4470-851f-612d5929735b/53658806-9D74-427C-ABBF-F7B45463B211.PNG';

const icons = {
  shield: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  house: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
      <path d="M9 21V12h6v9" />
    </svg>
  ),
  clipboard: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M9 12h6M9 16h4" />
    </svg>
  ),
  eye: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  warning: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  car: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14v-5l-2-6H7L5 12v5z" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
      <path d="M5 12h14" />
    </svg>
  ),
};

const services = [
  {
    icon: icons.shield,
    title: 'Executive Protection',
    desc: 'Close protection for high-net-worth individuals, corporate executives, and public figures with discretion and professionalism.',
  },
  {
    icon: icons.house,
    title: 'Residential Security',
    desc: 'Comprehensive residential security programs tailored to safeguard your home, family, and property around the clock.',
  },
  {
    icon: icons.clipboard,
    title: 'Security Consulting',
    desc: 'Expert analysis and strategic guidance to identify vulnerabilities and implement effective security solutions.',
  },
  {
    icon: icons.eye,
    title: 'Protective Intelligence',
    desc: 'Proactive threat monitoring, risk analysis, and intelligence gathering to stay ahead of potential security concerns.',
  },
  {
    icon: icons.warning,
    title: 'Threat & Vulnerability Assessments',
    desc: 'Thorough evaluation of your security posture to identify risks and develop mitigation strategies.',
  },
  {
    icon: icons.car,
    title: 'Secure Transportation',
    desc: 'Safe, reliable transportation operations with trained protective drivers and advance route planning.',
  },
];

const stats = [
  { value: '9+', label: 'Years Law Enforcement' },
  { value: '5', label: 'Continents Operated' },
  { value: '24/7', label: 'Availability' },
  { value: '100%', label: 'Client Discretion' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg">
          <img src={HERO_IMG} alt="Resilient Shield security operations" />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content container">
          <p className="section-label">Resilient Shield LLC</p>
          <h1 className="hero__title">
            Built on Integrity,<br />Honor &amp; Commitment
          </h1>
          <p className="hero__subtitle">
            Professional security services designed to protect what matters most — your people, your property, and your peace of mind.
          </p>
          <div className="hero__actions">
            <Link to="/services" className="btn btn-primary">Explore Our Services</Link>
            <Link to="/book" className="btn btn-outline">Book a Consultation</Link>
          </div>
        </div>
        <div className="hero__scroll">
          <span />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="container">
          <div className="services__header">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Premium Security &amp; Protective Services</h2>
            <p className="section-subtitle">
              From executive protection to threat assessments, we deliver comprehensive security solutions with unmatched professionalism.
            </p>
          </div>
          <div className="services__grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <span className="service-card__icon">{s.icon}</span>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE BREAK */}
      <section className="image-break">
        <div className="image-break__grid">
          <div className="image-break__item">
            <img src={RESIDENTIAL_IMG} alt="Residential Security" />
            <div className="image-break__label">Residential Security</div>
          </div>
          <div className="image-break__item">
            <img src={EXECUTIVE_IMG} alt="Executive Protection" />
            <div className="image-break__label">Executive Protection</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats__grid">
            {stats.map((s, i) => (
              <div className="stat" key={i}>
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta__inner">
          <p className="section-label">Get Started</p>
          <h2 className="section-title">Ready to Discuss Your Security Needs?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
            Every security need is different. Connect with our team today to discuss your situation and learn how Resilient Shield LLC can provide reliable protection and peace of mind.
          </p>
          <div className="cta__actions">
            <Link to="/book" className="btn btn-primary">Schedule a Consultation</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
