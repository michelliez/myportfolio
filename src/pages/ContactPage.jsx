import { SOCIALS } from '../components/Chrome';

export default function ContactPage() {
  return (
    <div className="page">
      <section className="contact">
        <div className="dial" aria-hidden="true" />
        <h1 className="contact-title">Socials/</h1>
        <p className="contact-text">Please feel free to reach out through these channels!</p>
        <div className="contact-links">
          {SOCIALS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="contact-link"
            >
              <span className="contact-link-label">
                {link.label}/<span className="contact-link-arrow" aria-hidden="true">↗</span>
              </span>
              <span className="contact-link-value">{link.value}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
