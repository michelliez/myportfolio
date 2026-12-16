import { useCallback, useRef, useState } from 'react';
import parisPortrait from '../assets/me-portrait.jpg';
import carnegiePortrait from '../assets/carnegie-portrait.jpg';
import bostonPortrait from '../assets/boston-portrait.jpg';
import Pill from '../components/Pill';
import { CONTACT } from '../components/Chrome';
import { useReveal, useScrollProgress } from '../motion';

const INTRO =
  'Hi! I’m a Computer Science student at Columbia SEAS, minoring in Operations Research and focused on systems, machine learning, and AI for healthcare.';

const SWIPE_MS = 900; // matches the .photo-card transition in App.css

const PHOTOS = [
  { src: bostonPortrait, label: 'Boston' },
  { src: parisPortrait, label: 'Paris' },
  { src: carnegiePortrait, label: 'Carnegie Hall' }
];

// Position of photo `index` relative to the active one, wrapped around the ring:
// 0 is in front, -1 sits to the left, +1 to the right.
const ringOffset = (index, active) => {
  const n = PHOTOS.length;
  const d = (((index - active) % n) + n) % n;
  return d > n / 2 ? d - n : d;
};

const EXTRACURRICULARS = [
  {
    title: 'Egleston Scholar',
    description: 'Top 1% of Columbia Engineering.',
    link: CONTACT.columbia
  },
  {
    title: 'Research',
    description: 'Cryo-EM in the Joachim Frank Lab.'
  },
  {
    title: 'JADE',
    description: 'Visited NYC tech & VC firms and developed a personal website using React/JavaScript.'
  },
  {
    title: 'Columbia Quant Group Member',
    description: 'Official Member of the Members Program.'
  },
  {
    title: 'Arts',
    description: '10+ years of painting. Violinist who has performed at Carnegie Hall.'
  }
];

// Stacked photos: the active one sits in front; the others sit behind it on either side, offset and faded.
// Hovering (or tapping) a photo behind swipes it to the front.
function PhotoStack({ active, onSelect }) {
  return (
    <span className="photo-stack">
      {PHOTOS.map((photo, index) => {
        const offset = ringOffset(index, active);
        const isFront = offset === 0;
        return (
          <button
            key={photo.label}
            type="button"
            className={`photo-card ${isFront ? 'is-front' : 'is-back'}`}
            style={{ '--offset': offset }}
            onPointerMove={(event) => {
              // Only a pointer that actually moved counts; a photo sliding under a resting cursor does not.
              if (!isFront && (event.movementX || event.movementY)) onSelect(index, { fromHover: true });
            }}
            onFocus={() => onSelect(index)}
            onClick={() => onSelect(isFront ? (index + 1) % PHOTOS.length : index)}
            aria-label={`Show photo: ${photo.label}`}
            aria-pressed={isFront}
          >
            <img src={photo.src} alt="" />
          </button>
        );
      })}
    </span>
  );
}

function ExtracurricularCard({ title, description, link }) {
  const body = (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
  return link ? (
    <a href={link} target="_blank" rel="noopener noreferrer" className="card-link" data-reveal>
      {body}
    </a>
  ) : (
    <div data-reveal>{body}</div>
  );
}

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function HomeAboutPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  // While a swipe plays, photos slide under a resting cursor and fire hover events of their own;
  // ignoring hovers until the swipe ends keeps the stack from swapping back and forth by itself.
  const swipeEndsAt = useRef(0);
  const selectPhoto = useCallback((index, { fromHover = false } = {}) => {
    if (fromHover && Date.now() < swipeEndsAt.current) return;
    setActivePhoto((current) => {
      if (current !== index) swipeEndsAt.current = Date.now() + SWIPE_MS;
      return index;
    });
  }, []);
  useReveal(pageRef);
  useScrollProgress(heroRef);

  return (
    <div className="page" ref={pageRef}>
      <section className="home-hero" ref={heroRef}>
        <span className="corner-mark corner-tl" aria-hidden="true">//</span>
        <span className="corner-mark corner-tr" aria-hidden="true">//</span>
        <span className="corner-mark corner-bl" aria-hidden="true">//</span>
        <span className="corner-mark corner-br" aria-hidden="true">//</span>

        <div className="dial" aria-hidden="true" />
        <h1 className="sr-only">Michelle Zhou</h1>
        <div className="home-hero-name">
          <span className="hero-word hero-word-left" aria-hidden="true">Michelle</span>
          <PhotoStack active={activePhoto} onSelect={selectPhoto} />
          <span className="hero-word hero-word-right" aria-hidden="true">Zhou</span>
        </div>

        <div className="home-hero-foot">
          <div>
            <p>Computer Science @ Columbia SEAS</p>
            <p>Egleston Scholar</p>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <p className="home-hero-count" aria-live="polite">
            <span>{String(activePhoto + 1).padStart(2, '0')}/</span>
            <span className="home-hero-count-total">{String(PHOTOS.length).padStart(2, '0')}</span>
            <span className="home-hero-count-label">{PHOTOS[activePhoto].label}</span>
          </p>
          <div className="home-hero-foot-right">
            <p>
              <span className="home-hero-muted">Previously/</span> Northwell Health
            </p>
            <button type="button" className="home-hero-scroll" onClick={() => scrollTo('intro')}>
              Scroll down <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </section>

      <section id="intro" className="intro">
        <div className="dial dial-light" aria-hidden="true" />
        <p className="intro-statement" data-reveal aria-label={INTRO}>
          {INTRO.split(' ').map((word, index) => (
            <span className="word" style={{ '--i': index }} key={index} aria-hidden="true">
              {word}
            </span>
          ))}
        </p>
        <div data-reveal className="reveal-late">
          <Pill label="See extracurriculars" icon="↓" tone="light" onClick={() => scrollTo('extracurriculars')} />
        </div>
      </section>

      <section id="extracurriculars" className="section">
        <div className="section-head" data-reveal>
          <h2 className="section-title">Extracurriculars</h2>
        </div>
        <div className="grid grid-extras">
          {EXTRACURRICULARS.map((item) => (
            <ExtracurricularCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}
