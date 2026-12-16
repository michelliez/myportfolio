import { useEffect, useState } from 'react';
import Pill from './Pill';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'software', label: 'Software' },
  { id: 'academic', label: 'Research' },
  { id: 'creative', label: 'Creative' },
  { id: 'skills', label: 'Skills' }
];

export const CONTACT = {
  email: 'myz2110@columbia.edu',
  personalEmail: 'michellezhou7788@gmail.com',
  linkedin: 'https://www.linkedin.com/in/michelle-zhou-252119348/',
  github: 'https://github.com/michelliez',
  columbia: 'https://www.engineering.columbia.edu/academics/programs/undergraduate/egleston-scholars/class-2029/michelle-zhou'
};

export const SOCIALS = [
  { label: 'Columbia email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'Personal email', value: CONTACT.personalEmail, href: `mailto:${CONTACT.personalEmail}` },
  { label: 'LinkedIn', value: 'michelle-zhou', href: CONTACT.linkedin },
  { label: 'GitHub', value: 'michelliez', href: CONTACT.github },
  { label: 'Columbia Engineering', value: 'Egleston Scholar profile', href: CONTACT.columbia }
];

const externalProps = (href) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

function useNewYorkTime() {
  const format = () =>
    new Date().toLocaleTimeString('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    });
  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Navigation({ currentPage, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const time = useNewYorkTime();

  const go = (id) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <button type="button" className="nav-brand" onClick={() => go('home')}>
          Michelle Zhou
        </button>
        <span className="nav-meta">New York, NY</span>
      </div>

      <button
        type="button"
        className={`hamburger ${isMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
        aria-expanded={isMenuOpen}
      >
        <span></span>
        <span></span>
      </button>

      <ul className={`nav-list ${isMenuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => go(item.id)}
              className={`nav-button ${currentPage === item.id ? 'active' : ''}`}
            >
              {item.label}/
            </button>
          </li>
        ))}
        <li className="nav-list-contact">
          <button type="button" onClick={() => go('contact')} className="nav-button">
            Socials/
          </button>
        </li>
      </ul>

      <div className="nav-right">
        <span className="nav-meta nav-clock">{time}</span>
        <button
          type="button"
          className={`nav-button nav-cta ${currentPage === 'contact' ? 'active' : ''}`}
          onClick={() => go('contact')}
        >
          Socials
        </button>
      </div>
    </nav>
  );
}

export function PageHero({ title, kicker }) {
  return (
    <header className="page-hero">
      <span className="corner-mark corner-tl" aria-hidden="true">//</span>
      <span className="corner-mark corner-tr" aria-hidden="true">//</span>
      <h1 className="page-hero-title">{title}/</h1>
      {kicker && <p className="page-hero-kicker">{kicker}</p>}
    </header>
  );
}

export function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div className="footer-column">
          <p className="footer-label">Pages</p>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => onNavigate(item.id)}>{item.label}</button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => onNavigate('contact')}>Socials</button>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <p className="footer-label">Socials</p>
          <ul>
            {SOCIALS.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...externalProps(link.href)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <p className="footer-label">Currently</p>
          <ul>
            <li>Columbia SEAS</li>
            <li>Egleston Scholar</li>
            <li>Frank Lab, CUIMC</li>
          </ul>
        </div>
        <div className="footer-column footer-top">
          <Pill
            label="Back to top"
            icon="↑"
            tone="dark"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>
      </div>
      <p className="footer-wordmark" aria-hidden="true">Michelle Zhou</p>
    </footer>
  );
}
