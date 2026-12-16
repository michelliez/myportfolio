export default function Pill({ label, icon = '→', href, onClick, tone = 'light' }) {
  const content = (
    <>
      <span className="pill-label">{label}</span>
      <span className="pill-icon" aria-hidden="true">{icon}</span>
    </>
  );
  const className = `pill pill-${tone}`;

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        className={className}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
