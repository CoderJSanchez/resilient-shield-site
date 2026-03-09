import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">
            If you have questions about our services, please contact us using the form below or by email. We strive to respond to all inquiries within 24 hours.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact__grid">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your security needs..."
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>

            <div className="contact-info">
              <div className="contact-info__card">
                <h3 className="contact-info__heading">Contact Information</h3>
                <div className="contact-info__item">
                  <span className="contact-info__label">Email</span>
                  <a href="mailto:info@resilientshieldllc.com">info@resilientshieldllc.com</a>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__label">Phone</span>
                  <a href="tel:+14696089306">(469) 608-9306</a>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__label">Location</span>
                  <span>Texas, USA</span>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__label">Response Time</span>
                  <span>Within 24 hours</span>
                </div>
              </div>

              <div className="contact-info__card contact-info__card--accent">
                <h3 className="contact-info__heading">Need Immediate Assistance?</h3>
                <p className="contact-info__text">
                  For urgent security matters, please call us directly. Our team is available to discuss your needs and provide immediate guidance.
                </p>
                <a href="tel:+14696089306" className="btn btn-outline" style={{ marginTop: '16px' }}>
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
