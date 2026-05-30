import { useState } from 'react';
import { brand } from '../../data/brand';
import Button from '../../components/Button/Button';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '2',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <span className="section-label">Get in Touch</span>
          <h1>Contact Us</h1>
          <p>
            Reserve your table, plan a private event, or simply say hello — we
            would love to hear from you.
          </p>
        </div>
      </header>

      <section className="section">
        <div className={`container ${styles.grid}`}>
          <div className={styles.info}>
            <div className={styles.infoBlock}>
              <h3>Phone</h3>
              <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a>
            </div>
            <div className={styles.infoBlock}>
              <h3>Email</h3>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </div>
            <div className={styles.infoBlock}>
              <h3>Address</h3>
              <p>{brand.address}</p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Working Hours</h3>
              <p>Mon – Thu: {brand.hours.weekdays}</p>
              <p>Fri – Sun: {brand.hours.weekend}</p>
            </div>
          </div>

          {submitted ? (
            <div className={styles.success}>
              <h2>Thank you</h2>
              <p>
                Your message has been received. Our team will contact you
                shortly to confirm your reservation.
              </p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>
              </div>
              <div className={styles.row}>
                <label>
                  <span>Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </label>
                <label>
                  <span>Preferred Date</span>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </label>
              </div>
              <label>
                <span>Guests</span>
                <select name="guests" value={form.guests} onChange={handleChange}>
                  {[2, 4, 6, 8, 10, 12].map((n) => (
                    <option key={n} value={n}>
                      {n} guests
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Special requests, dietary preferences..."
                />
              </label>
              <Button type="submit">Send Request</Button>
            </form>
          )}
        </div>
      </section>

      <section className={styles.mapSection} aria-label="Location map">
        <iframe
          title="The Butter Bowl location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.0!2d77.2090!3d28.6328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzU4LjEiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
