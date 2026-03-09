import { Link } from 'react-router-dom';
import './Services.css';

const RESIDENTIAL_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/af4ab043-8365-449c-805b-57219cd09718/AA102926-C04D-414C-B3BA-EE9468372E62.PNG';
const EXECUTIVE_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/abd65ec5-86e3-4470-851f-612d5929735b/53658806-9D74-427C-ABBF-F7B45463B211.PNG';

const services = [
  {
    title: 'Executive Protection',
    image: EXECUTIVE_IMG,
    features: [
      'Close protection for UHNW individuals & executives',
      'Advance work and route planning',
      'Threat assessment and intelligence gathering',
      'Domestic and international assignments',
      'Low-profile and high-visibility options',
    ],
    desc: 'Our executive protection services are built on years of law enforcement and private sector experience. We provide discreet, professional close protection tailored to each client\'s unique risk profile and lifestyle.',
  },
  {
    title: 'Residential Security',
    image: RESIDENTIAL_IMG,
    features: [
      '24/7 property protection and monitoring',
      'Security system assessment and recommendations',
      'Access control and visitor management',
      'Emergency response planning',
      'Trained residential security officers',
    ],
    desc: 'Comprehensive residential security programs designed to protect your home, family, and property. From estate security to apartment complexes, we create customized solutions for every environment.',
  },
];

const additionalServices = [
  {
    title: 'Security Consulting',
    desc: 'Strategic security analysis and advisory services to help organizations identify vulnerabilities, develop policies, and implement effective security programs.',
  },
  {
    title: 'Protective Intelligence',
    desc: 'Proactive threat monitoring, open-source intelligence gathering, and risk analysis to stay ahead of emerging security concerns before they become incidents.',
  },
  {
    title: 'Threat & Vulnerability Assessments',
    desc: 'Thorough evaluations of facilities, travel routes, events, and operations to identify risks and develop comprehensive mitigation strategies.',
  },
  {
    title: 'Secure Transportation',
    desc: 'Safe, reliable ground transportation with trained protective drivers, advance route planning, counter-surveillance, and contingency protocols.',
  },
];

export default function Services() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="section-label">Our Services</p>
          <h1 className="section-title">Comprehensive Security Solutions</h1>
          <p className="section-subtitle">
            Tailored protection for individuals, families, and organizations — delivered with the highest level of professionalism.
          </p>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="section">
        <div className="container">
          {services.map((service, i) => (
            <div className={`featured-service ${i % 2 !== 0 ? 'featured-service--reverse' : ''}`} key={i}>
              <div className="featured-service__image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="featured-service__content">
                <h2 className="featured-service__title">{service.title}</h2>
                <p className="featured-service__desc">{service.desc}</p>
                <ul className="featured-service__features">
                  {service.features.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>
                <Link to="/book" className="btn btn-outline" style={{ marginTop: '24px' }}>
                  Request a Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="section additional-section">
        <div className="container">
          <p className="section-label">Also Available</p>
          <h2 className="section-title">Additional Services</h2>
          <div className="additional__grid">
            {additionalServices.map((s, i) => (
              <div className="additional-card" key={i}>
                <div className="additional-card__accent" />
                <h3 className="additional-card__title">{s.title}</h3>
                <p className="additional-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
