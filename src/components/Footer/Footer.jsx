import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';
import { brand, navLinks } from '../../data/brand';
import styles from './Footer.module.css';

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={styles.socialLink}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Logo />
          <p className={styles.tagline}>{brand.tagline}</p>
          <p className={styles.cuisine}>{brand.cuisine}</p>
          <div className={styles.social}>
            <SocialIcon href={brand.social.instagram} label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>
            <SocialIcon href={brand.social.facebook} label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </SocialIcon>
            <SocialIcon href={brand.social.twitter} label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </SocialIcon>
          </div>
        </div>

        <div>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link to={path}>{label}</Link>
              </li>
            ))}
            <li>
              <Link to="/order">Order Online</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={styles.colTitle}>Opening Hours</h3>
          <ul className={styles.hoursList}>
            <li>
              <span>Mon – Thu</span>
              <span>{brand.hours.weekdays}</span>
            </li>
            <li>
              <span>Fri – Sun</span>
              <span>{brand.hours.weekend}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={styles.colTitle}>Contact</h3>
          <address className={styles.contact}>
            <p>{brand.address}</p>
            <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {year} {brand.displayName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
