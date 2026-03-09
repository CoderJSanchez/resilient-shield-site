import { Link } from 'react-router-dom';
import './About.css';

const FOUNDER_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/69bf8211-53fc-4913-90d0-289acf157180/C85EC214-666E-4EBF-BAEE-8887A89E67D7.PNG';

const values = [
  {
    title: 'Integrity',
    desc: 'We operate with the highest ethical standards, ensuring transparency and trust in every engagement.',
  },
  {
    title: 'Professionalism',
    desc: 'Our team brings elite-level training and discipline to every protective operation we undertake.',
  },
  {
    title: 'Commitment',
    desc: 'We treat every client like family — delivering the same dedication and discretion we would provide to our own.',
  },
];

export default function About() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="page-header">
        <div className="container">
          <p className="section-label">About Us</p>
          <h1 className="section-title">A Higher Standard of Protection</h1>
        </div>
      </section>

      {/* FOUNDER BIO */}
      <section className="section founder-section">
        <div className="container">
          <div className="founder__grid">
            <div className="founder__image">
              <img src={FOUNDER_IMG} alt="Mike Fusco, Founder of Resilient Shield LLC" />
            </div>
            <div className="founder__content">
              <p className="section-label">Founder &amp; Principal</p>
              <h2 className="section-title">Mike Fusco</h2>
              <div className="founder__bio">
                <p>
                  With over nine years of law enforcement experience from the Dallas-Fort Worth
                  metroplex, Mike served as a Police Officer and SWAT Team member, participating
                  in numerous high-risk operations including narcotics and weapons investigations,
                  crimes against persons, and hostage rescue missions.
                </p>
                <p>
                  As a member of the Gang Unit, he specialized in developing intelligence,
                  conducting surveillance, and targeting some of the region's most violent offenders.
                </p>
                <p>
                  Transitioning to the private sector, Mike focused on close protection for ultra
                  high-net-worth individuals and corporate executives, leading protective operations
                  throughout the Caribbean, Latin America, Asia, the Middle East, and Africa.
                </p>
                <p>
                  Resilient Shield LLC was founded to deliver a higher standard of protection built
                  on professionalism, trust, and personal commitment. In an industry where clients
                  are often treated as accounts rather than individuals, our mission is to provide
                  the same level of dedication, discretion, and professionalism we would provide
                  to our own family.
                </p>
              </div>
              <Link to="/book" className="btn btn-primary" style={{ marginTop: '32px' }}>
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section values-section">
        <div className="container">
          <div className="values__header">
            <p className="section-label">Our Foundation</p>
            <h2 className="section-title">What Drives Us</h2>
          </div>
          <div className="values__grid">
            {values.map((v, i) => (
              <div className="value-card" key={i}>
                <span className="value-card__number">0{i + 1}</span>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
