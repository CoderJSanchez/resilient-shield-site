import { useState } from 'react';
import './Book.css';

const APPOINTMENTS_IMG = 'https://images.squarespace-cdn.com/content/v1/69ade9e8b39c675c1befb06d/3ec73d15-d382-4331-b07a-c8c91390d942/49E45AE8-8F5B-450E-BE54-1B4F2F7259DD.PNG';

const serviceOptions = [
  'Executive Protection',
  'Residential Security',
  'Security Consulting',
  'Protective Intelligence',
  'Threat & Vulnerability Assessment',
  'Secure Transportation',
  'Other',
];

export default function Book() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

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
          <p className="section-label">Appointments</p>
          <h1 className="section-title">Schedule Your Consultation</h1>
          <p className="section-subtitle">
            Every security need is different. Connect with our team today to discuss your situation and learn how Resilient Shield LLC can provide reliable protection and peace of mind.
          </p>
        </div>
      </section>

      <section className="section book-section">
        <div className="container">
          <div className="book__grid">
            <div className="book__image-col">
              <div className="book__image">
                <img src={APPOINTMENTS_IMG} alt="Schedule an appointment with Resilient Shield" />
              </div>
              <div className="book__info-card">
                <h3>What to Expect</h3>
                <ul>
                  <li>Initial consultation to understand your needs</li>
                  <li>Customized security assessment</li>
                  <li>Detailed proposal and recommendations</li>
                  <li>Flexible scheduling and availability</li>
                </ul>
              </div>
            </div>

            <form className="book-form" onSubmit={handleSubmit}>
              <h2 className="book-form__title">Request an Appointment</h2>
              <div className="form-group">
                <label htmlFor="book-name">Full Name</label>
                <input
                  type="text"
                  id="book-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="book-email">Email</label>
                  <input
                    type="email"
                    id="book-email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="book-phone">Phone</label>
                  <input
                    type="tel"
                    id="book-phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="book-service">Service Needed</label>
                <select
                  id="book-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="book-message">Additional Details</label>
                <textarea
                  id="book-message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your security needs, timeline, and any specific requirements..."
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Request Consultation
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
