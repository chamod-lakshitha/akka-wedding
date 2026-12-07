import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { AnimatePresence, LazyMotion, domAnimation, useReducedMotion } from 'motion/react';
import { article as mArticle, button as mButton, div as mDiv } from 'motion/react-m';
import Lenis from 'lenis';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Clock3, MapPin, Menu, Play, Volume2, VolumeX, X } from 'lucide-react';
import './style.css';

const WEDDING_DATE = new Date('2027-04-22T10:00:00+05:30');
const RSVP_SHEET_URL = import.meta.env.VITE_RSVP_SHEET_URL || '';
const RSVP_ATTENDANCE = 'Regretfully declines';
const VIDEO_SRC = '/wedding-film.mp4';
const MOBILE_VIDEO_SRC = '/mobile_9x16_silent.mp4';
const MUSIC_SRC = '/wedding-music.mp3';
const AGENDA = [
  ['Guest arrival', 'Welcome & refreshments'],
  ['Poruwa ceremony', 'A beautiful beginning'],
  ['Celebration & lunch', 'Gather, dine and celebrate'],
  ['Going away', 'Wishing the couple well'],
];
const GALLERY_IMAGES = [
  { src: '/sage-ceremony-arch.jpeg', alt: 'Sage green ceremony arch with ivory flowers' },
  { src: '/sage-wedding-welcome-sign.jpg', alt: 'Welcome sign framed by ivory flowers and sage draping' },
  { src: '/sage-reception-tablescape.jpeg', alt: 'Ivory reception table with eucalyptus and candlelight' },
  { src: '/sage-wedding-reception-centrepiece.jpg', alt: 'Ivory floral centerpiece with candlelight and sage table linens' },
];

function getCountdown() {
  const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return { days: Math.floor(distance / 86400000), hours: Math.floor((distance % 86400000) / 3600000), minutes: Math.floor((distance % 3600000) / 60000), seconds: Math.floor((distance % 60000) / 1000) };
}

function CountdownUnits() {
  const [countdown, setCountdown] = useState(getCountdown);
  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <div className="countdown-units">{Object.entries(countdown).map(([unit, value]) => <div key={unit}><strong>{String(value).padStart(2, '0')}</strong><span>{unit}</span></div>)}</div>;
}

function useMobileViewport() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 650px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 650px)');
    const update = () => setIsMobile(query.matches);
    if (query.addEventListener) query.addEventListener('change', update);
    else query.addListener(update);
    return () => {
      if (query.removeEventListener) query.removeEventListener('change', update);
      else query.removeListener(update);
    };
  }, []);
  return isMobile;
}

function getInviteeName() {
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('guest') ?? params.get('name') ?? '';
  const name = rawName
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b(Mr|Mrs|Ms|Dr)\s+and\s+(Mr|Mrs|Ms|Dr)\b/gi, '$1 & $2');
  return name.slice(0, 60);
}

function useSmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({ duration: reducedMotion ? 0 : 1.35, smoothWheel: !reducedMotion, wheelMultiplier: 0.85, touchMultiplier: 1.2, anchors: false });
    let frame;
    const tick = (time) => { lenis.raf(time); frame = requestAnimationFrame(tick); };
    const scrollToAnchor = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 82;
      lenis.scrollTo(target, { offset: -(headerHeight + 12), duration: reducedMotion ? 0 : 1.4 });
    };
    frame = requestAnimationFrame(tick);
    document.addEventListener('click', scrollToAnchor);
    return () => { document.removeEventListener('click', scrollToAnchor); cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return <mDiv className={className} initial={reduced ? false : { opacity: 0, y: 38, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduced ? 0 : 0.85, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</mDiv>;
}

function MandalaMark({ className = '' }) {
  return <svg className={`mandala-mark ${className}`} viewBox="0 0 200 200" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1">
      {[...Array(12)].map((_, i) => <g key={i} transform={`rotate(${i * 30} 100 100)`}><path d="M100 99C83 82 84 52 100 27C116 52 117 82 100 99Z"/><path d="M100 38V91"/><circle cx="100" cy="28" r="2" fill="currentColor"/></g>)}
      <circle cx="100" cy="100" r="34"/><circle cx="100" cy="100" r="22"/><circle cx="100" cy="100" r="7" fill="currentColor"/>
      <circle cx="100" cy="100" r="70" strokeDasharray="1 5"/><circle cx="100" cy="100" r="84"/>
    </g>
    <path className="mandala-glint" d="M100 5 103 10 108 13 103 16 100 21 97 16 92 13 97 10Z" />
  </svg>;
}

function WaterLily({ className = '' }) {
  return <svg className={`water-lily ${className}`} viewBox="0 0 120 90" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><g className="water-lily-petals"><path d="M60 68C35 68 25 50 36 39c9-9 19 1 24 17 5-16 15-26 24-17 11 11 1 29-24 29Z"/><path d="M60 66C45 51 46 32 57 27c10-5 14 8 3 39 11-31 20-41 28-33 9 9-2 25-28 33Z"/></g><path d="M26 72c20-8 48-8 68 0M35 78c17-5 33-5 50 0"/><circle cx="60" cy="61" r="3" fill="currentColor"/></g></svg>;
}

function PosterButterfly() {
  return <svg className="poster-butterfly" viewBox="0 0 120 82" fill="none" aria-hidden="true">
    <g className="poster-butterfly-wing poster-butterfly-wing-left"><path d="M59 40C46 34 30 8 17 12 2 18 16 43 54 45 30 46 20 66 31 71c10 4 23-14 29-27Z" fill="#e4eadb" stroke="#748468" strokeWidth="1.4"/><path d="M53 41 22 17M51 46 19 35M55 49 34 67" stroke="#b99a60" strokeWidth=".9"/></g>
    <g className="poster-butterfly-wing poster-butterfly-wing-right"><path d="M61 40C74 34 90 8 103 12c15 6 1 31-37 33 24 1 34 21 23 26-10 4-23-14-29-27Z" fill="#e4eadb" stroke="#748468" strokeWidth="1.4"/><path d="m67 41 31-24m-29 29 32-11m-36 14 21 18" stroke="#b99a60" strokeWidth=".9"/></g>
    <path d="M60 37c-3 10-3 20 0 29 3-9 3-19 0-29Z" fill="#738267"/><path d="M58 37c-5-7-6-10-4-13m8 13c5-7 6-10 4-13" stroke="#738267" strokeWidth="1.2" strokeLinecap="round"/><circle cx="60" cy="36" r="2.7" fill="#c5a66a"/>
  </svg>;
}

function InvitationMotion() {
  const progressRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const petals = useMemo(() => Array.from({ length: 11 }, (_, i) => ({ left: `${(i * 41 + 7) % 100}%`, delay: `${(i % 7) * -2.1}s`, duration: `${17 + (i % 8)}s`, size: `${5 + (i % 4)}px` })), []);
  const fireflies = useMemo(() => Array.from({ length: 17 }, (_, i) => ({ left: `${(i * 53 + 13) % 100}%`, top: `${(i * 31 + 9) % 100}%`, delay: `${(i % 8) * -1.1}s`, duration: `${5 + (i % 5)}s` })), []);
  return <>
    <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    <div className="ambient-petals" aria-hidden="true">{petals.map((petal, i) => <i key={i} style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.duration, width: petal.size, height: `calc(${petal.size} * 1.45)` }} />)}</div>
    <div className="fairy-ambience" aria-hidden="true">
      {fireflies.map((fly, i) => <i className="fairy-glow" key={`glow-${i}`} style={{ left: fly.left, top: fly.top, animationDelay: fly.delay, animationDuration: fly.duration }} />)}
      <span className="fae-orbit orbit-one">✧</span><span className="fae-orbit orbit-two">✦</span><span className="fae-orbit orbit-three">·</span>
    </div>
  </>;
}

function EnchantedTrail() {
  return <div className="enchanted-trail" aria-hidden="true">
    <span className="trail-ribbon"/><span className="trail-orb"><i>✧</i></span>
    <i className="trail-spark spark-one">✦</i><i className="trail-spark spark-two">✧</i><i className="trail-spark spark-three">·</i>
  </div>;
}

const FAIRY_SPARKS = Array.from({ length: 24 }, (_, index) => ({
  dx: `${Math.cos((index / 24) * Math.PI * 2) * (100 + (index % 4) * 34)}px`,
  dy: `${Math.sin((index / 24) * Math.PI * 2) * (80 + (index % 5) * 27)}px`,
  delay: `${(index % 8) * 24}ms`,
  size: `${3 + (index % 3) * 1.5}px`,
}));
const FAIRY_PETALS = Array.from({ length: 9 }, (_, index) => ({
  dx: `${Math.cos((index / 9) * Math.PI * 2) * (45 + (index % 3) * 18)}px`,
  dy: `${Math.sin((index / 9) * Math.PI * 2) * (42 + (index % 4) * 14)}px`,
  delay: `${(index % 5) * 55}ms`,
}));

function MagicalButterfly() {
  return <div className="fairy-traveler" aria-hidden="true"><span className="fairy-flight-halo" />
  <div className="fairy-sparkle-field">{FAIRY_SPARKS.map((spark, index) => <i key={index} style={{ '--spark-dx': spark.dx, '--spark-dy': spark.dy, '--spark-delay': spark.delay, '--spark-size': spark.size }} />)}</div>
  <div className="fairy-petal-field">{FAIRY_PETALS.map((petal, index) => <i key={index} style={{ '--petal-dx': petal.dx, '--petal-dy': petal.dy, '--petal-delay': petal.delay }} />)}</div>
  <svg className="fairy-winged" viewBox="0 0 220 180" fill="none">
    <defs>
      <linearGradient id="butterfly-wing" x1="30" y1="12" x2="112" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#fffdf2" stopOpacity=".9"/><stop offset=".52" stopColor="#dfe7d2" stopOpacity=".76"/><stop offset="1" stopColor="#aab899" stopOpacity=".56"/></linearGradient>
      <linearGradient id="butterfly-gold" x1="80" y1="20" x2="164" y2="120" gradientUnits="userSpaceOnUse"><stop stopColor="#f8e6b2"/><stop offset="1" stopColor="#b89150"/></linearGradient>
      <radialGradient id="butterfly-aura"><stop stopColor="#fffdf2" stopOpacity=".82"/><stop offset="1" stopColor="#dfe7d2" stopOpacity="0"/></radialGradient>
    </defs>
    <circle cx="110" cy="88" r="79" fill="url(#butterfly-aura)" />
    <path className="butterfly-flight-trail" d="M10 142c27-15 45 1 53 4 9 3 18-3 14-10-4-8-20-5-21-15-1-13 24-29 53-27 15 1 25 7 35 8" stroke="url(#butterfly-gold)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 6" opacity=".75"/>
    <g className="butterfly-wings" stroke="#718064" strokeWidth="2.2" strokeLinejoin="round">
      <g className="butterfly-wing butterfly-wing-left"><path d="M108 88C83 72 42 10 20 25-6 44 31 100 99 99 57 111 34 151 55 162c18 9 46-30 55-66" fill="url(#butterfly-wing)"/><path d="M103 91C77 70 40 37 22 31M100 99C67 95 41 83 25 66M105 103C76 117 64 137 59 155" stroke="#b99b63" strokeWidth="1.25" opacity=".76"/><circle cx="46" cy="47" r="2" fill="#fff6d5" stroke="none"/><circle cx="64" cy="119" r="2" fill="#fff6d5" stroke="none"/></g>
      <g className="butterfly-wing butterfly-wing-right"><path d="M112 88C137 72 178 10 200 25c26 19-11 75-79 74 42 12 65 52 44 63-18 9-46-30-55-66" fill="url(#butterfly-wing)"/><path d="M117 91c26-21 63-54 81-60M120 99c33-4 59-16 75-33M115 103c29 14 41 34 46 52" stroke="#b99b63" strokeWidth="1.25" opacity=".76"/><circle cx="174" cy="47" r="2" fill="#fff6d5" stroke="none"/><circle cx="156" cy="119" r="2" fill="#fff6d5" stroke="none"/></g>
    </g>
    <path d="M110 81c-5 18-6 35 0 52 6-17 5-34 0-52Z" fill="#78876b" stroke="#56634d" strokeWidth="1.5"/>
    <circle cx="110" cy="77" r="5.5" fill="#d8bd7b" stroke="#78876b" strokeWidth="1.5"/>
    <path d="M107 74c-9-12-11-17-8-22m14 22c9-12 11-17 8-22" stroke="#78876b" strokeWidth="1.7" strokeLinecap="round"/>
    <path d="M114 90 153 54" stroke="url(#butterfly-gold)" strokeWidth="2" strokeLinecap="round"/>
    <path d="m157 44 2.6 6.3 6.4 2.7-6.4 2.6-2.6 6.4-2.7-6.4-6.3-2.6 6.3-2.7L157 44Z" fill="#fff6cf" stroke="#c5a25e" strokeWidth="1.2" className="butterfly-wand-star"/>
  </svg></div>;
}

function OpeningFilm({ onEnter, onReveal, music, onToggleMusic, onStartMusic, inviteeName }) {
  const isMobile = useMobileViewport();
  const [filmReady, setFilmReady] = useState(true);
  const [opening, setOpening] = useState(false);
  const [fairyTransition, setFairyTransition] = useState(false);
  const openingStarted = useRef(false);
  const openingFinished = useRef(false);
  const transitionStarted = useRef(false);
  const onEnterRef = useRef(onEnter);
  const onRevealRef = useRef(onReveal);
  const reducedMotion = useReducedMotion();
  const video = useRef(null);
  const responsiveVideoSrc = isMobile ? MOBILE_VIDEO_SRC : VIDEO_SRC;
  const petals = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ left: `${(i * 43) % 100}%`, delay: `${(i % 9) * -1.3}s`, duration: `${9 + (i % 8)}s` })), []);
  useEffect(() => { onEnterRef.current = onEnter; onRevealRef.current = onReveal; }, [onEnter, onReveal]);
  const startFairyTransition = () => {
    if (transitionStarted.current) return;
    transitionStarted.current = true;
    setFairyTransition(true);
  };
  const beginOpening = () => {
    if (openingStarted.current) return;
    openingStarted.current = true;
    onStartMusic();
    setOpening(true);
    if (!filmReady || !video.current) {
      startFairyTransition();
      return;
    }
    try {
      video.current.src = responsiveVideoSrc;
      video.current.load();
      const playback = video.current.play();
      playback?.catch(startFairyTransition);
    } catch {
      startFairyTransition();
    }
  };
  const skipOpeningFilm = () => {
    video.current?.pause();
    startFairyTransition();
  };
  const finishOpening = () => {
    if (openingFinished.current) return;
    openingFinished.current = true;
    onEnterRef.current();
  };
  useEffect(() => {
    if (!opening || fairyTransition) return undefined;
    const playbackTimeout = window.setTimeout(() => {
      video.current?.pause();
      startFairyTransition();
    }, 15000);
    return () => window.clearTimeout(playbackTimeout);
  }, [opening, fairyTransition]);
  useEffect(() => {
    if (!fairyTransition) return undefined;
    if (reducedMotion) {
      onRevealRef.current();
      finishOpening();
      return undefined;
    }
    const revealTimeout = window.setTimeout(() => onRevealRef.current(), 2600);
    const finishTimeout = window.setTimeout(finishOpening, 4000);
    return () => { window.clearTimeout(revealTimeout); window.clearTimeout(finishTimeout); };
  }, [fairyTransition, reducedMotion]);
  return <mDiv className={`opening-film ${filmReady ? 'film-has-video' : ''} ${opening ? 'opening-started' : ''} ${fairyTransition ? 'fairy-transition-active' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.04 } }} transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}>
    {filmReady && <video ref={video} className="film-video" muted playsInline preload="none" poster="/couple-blessing-illustration.jpeg" onEnded={startFairyTransition} onError={() => { setFilmReady(false); if (openingStarted.current) startFairyTransition(); }} />}
    <div className="film-backdrop" />
    <div className="film-petals" aria-hidden="true">{petals.map((p, i) => <i key={i} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }} />)}</div>
    <div className="film-side-art" aria-hidden="true">
      <img className="side-art-blessing" src="/couple-blessing-illustration.jpeg" alt="" loading="lazy" decoding="async" />
      <img className="side-art-rings" src="/couple-ring-illustration.jpeg" alt="" loading="lazy" decoding="async" />
    </div>
    <div className="film-top"><span>AN INVITATION TO FOREVER</span><span>22 · 04 · 2027</span></div>
    <div className="film-center">
      <div className="film-mobile-hero" aria-hidden="true"><img src="/couple-blessing-illustration.jpeg" alt="" loading="lazy" decoding="async" /></div>
      <span className="film-kicker">TOGETHER WITH OUR FAMILIES</span>
      <WaterLily className="film-water-lily" />
      <h1>Shani <i>&</i><br/>Anuradha</h1>
      <p>invite you to celebrate the beginning<br/>of their forever<br/><b>22 April 2027 · Grand City Matale</b></p>
      {inviteeName && <p className="invitee-greeting">A warm welcome to <strong>{inviteeName}</strong></p>}
      <mButton className="open-invitation" onClick={beginOpening} whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} disabled={opening}>Open invitation <ArrowDown size={16}/></mButton>
      <div className="film-bottom-ornament" aria-hidden="true"><MandalaMark className="film-small-mandala" /></div>
    </div>
    <div className="film-controls">
      <button className="sound-toggle" onClick={onToggleMusic} aria-label={music ? 'Mute wedding music' : 'Unmute wedding music'} title={music ? 'Mute music' : 'Unmute music'}>{music ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button>
      <button className="enter-text" onClick={beginOpening} disabled={opening}>ENTER SITE <ArrowRight size={14}/></button>
    </div>
    {opening && !fairyTransition && <button type="button" className="skip-opening-film" onClick={skipOpeningFilm} aria-label="Skip the opening video">SKIP VIDEO <ArrowRight size={14}/></button>}
    {fairyTransition && <div className="fairy-transition-layer" aria-hidden="true">
      <div className="fairy-magic-wash" />
      <MagicalButterfly />
    </div>}
  </mDiv>;
}

function App() {
  useSmoothScroll();
  const isMobileViewport = useMobileViewport();
  const [intro, setIntro] = useState(true);
  const [openingFilmVisible, setOpeningFilmVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [music, setMusic] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(true);
  const [inviteeName] = useState(getInviteeName);
  const [guestName, setGuestName] = useState(inviteeName);
  const [message, setMessage] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState('idle');
  const [lightbox, setLightbox] = useState(null);
  const [invitationFilmStarted, setInvitationFilmStarted] = useState(false);
  const [invitationFilmUnavailable, setInvitationFilmUnavailable] = useState(false);
  const audioRef = useRef(null);
  const invitationFilmRef = useRef(null);
  const menuToggleRef = useRef(null);
  const lightboxCloseRef = useRef(null);
  const musicRequested = useRef(false);
  const resumeMusicOnReturn = useRef(false);
  const pageIsActive = () => document.visibilityState === 'visible' && document.hasFocus();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.2;
  }, []);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const pauseWhileAway = () => {
      if (musicRequested.current) resumeMusicOnReturn.current = true;
      audio.pause();
    };
    const resumeWhenBack = () => {
      if (!pageIsActive() || !resumeMusicOnReturn.current || !musicRequested.current) return;
      resumeMusicOnReturn.current = false;
      audio.play().then(() => setMusic(true)).catch(() => {
        musicRequested.current = false;
        setMusic(false);
      });
    };
    const handleVisibility = () => {
      if (pageIsActive()) resumeWhenBack();
      else pauseWhileAway();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('webkitvisibilitychange', handleVisibility);
    document.addEventListener('freeze', pauseWhileAway);
    document.addEventListener('resume', handleVisibility);
    window.addEventListener('blur', pauseWhileAway);
    window.addEventListener('focus', handleVisibility);
    window.addEventListener('pagehide', pauseWhileAway);
    window.addEventListener('pageshow', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('webkitvisibilitychange', handleVisibility);
      document.removeEventListener('freeze', pauseWhileAway);
      document.removeEventListener('resume', handleVisibility);
      window.removeEventListener('blur', pauseWhileAway);
      window.removeEventListener('focus', handleVisibility);
      window.removeEventListener('pagehide', pauseWhileAway);
      window.removeEventListener('pageshow', handleVisibility);
    };
  }, []);
  useEffect(() => { document.body.classList.toggle('intro-lock', intro); return () => document.body.classList.remove('intro-lock'); }, [intro]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  useEffect(() => {
    if (!lightbox) return undefined;
    const previouslyFocused = document.activeElement;
    document.body.classList.add('lightbox-open');
    lightboxCloseRef.current?.focus();
    const handleLightboxKeys = (event) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowRight') setLightbox((current) => current ? (current % GALLERY_IMAGES.length) + 1 : current);
      if (event.key === 'ArrowLeft') setLightbox((current) => current ? ((current + GALLERY_IMAGES.length - 2) % GALLERY_IMAGES.length) + 1 : current);
      if (event.key === 'Tab') {
        const controls = [lightboxCloseRef.current, ...document.querySelectorAll('.lightbox-nav')].filter(Boolean);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleLightboxKeys);
    return () => {
      document.body.classList.remove('lightbox-open');
      document.removeEventListener('keydown', handleLightboxKeys);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [lightbox]);

  const submitRsvp = (event) => {
    event.preventDefault();
    if (!guestName.trim()) {
      setRsvpStatus('missing-name');
      return;
    }
    if (!RSVP_SHEET_URL) {
      setRsvpStatus('not-configured');
      return;
    }

    setRsvpStatus('sending');
    const token = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const target = `rsvp-sheet-${token}`;
    const frame = document.createElement('iframe');
    frame.name = target;
    frame.title = 'RSVP submission';
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:fixed;left:-10000px;bottom:0;width:1px;height:1px;border:0;visibility:hidden';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = RSVP_SHEET_URL;
    form.target = target;
    form.style.display = 'none';
    const values = {
      name: guestName.trim(),
      attendance: RSVP_ATTENDANCE,
      // Older deployed Apps Script versions still validate this field; it remains hidden from guests.
      guestCount: '1',
      message: message.trim(),
      inviteeName,
      website: event.currentTarget.elements.namedItem('website')?.value || '',
      token,
    };
    Object.entries(values).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    let timeout;
    const cleanup = () => {
      window.removeEventListener('message', handleResult);
      window.clearTimeout(timeout);
      form.remove();
      frame.remove();
    };
    const handleResult = (resultEvent) => {
      // Apps Script can deliver its confirmation from a sandboxed frame with an opaque origin.
      // The per-submit random token ensures this reply belongs to this RSVP request.
      if (resultEvent.data?.token !== token) return;
      cleanup();
      setRsvpStatus(resultEvent.data.ok ? 'success' : 'error');
    };
    window.addEventListener('message', handleResult);
    document.body.append(frame, form);
    timeout = window.setTimeout(() => {
      cleanup();
      setRsvpStatus('error');
    }, 25000);
    form.submit();
  };
  const playInvitationFilm = () => {
    const video = invitationFilmRef.current;
    if (!video) return;
    video.src = isMobileViewport ? MOBILE_VIDEO_SRC : VIDEO_SRC;
    video.load();
    video.play().catch(() => setInvitationFilmUnavailable(true));
  };
  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio || !musicAvailable) return;
    musicRequested.current = true;
    if (!pageIsActive()) {
      resumeMusicOnReturn.current = true;
      audio.pause();
      return;
    }
    audio.play().then(() => {
      if (!musicRequested.current) {
        audio.pause();
        return;
      }
      setMusic(true);
      if (!pageIsActive()) {
        resumeMusicOnReturn.current = true;
        audio.pause();
      }
    }).catch(() => {
      musicRequested.current = false;
      resumeMusicOnReturn.current = false;
      setMusic(false);
    });
  };
  const toggleMusic = () => {
    const audio = audioRef.current;
    if (musicRequested.current) {
      musicRequested.current = false;
      resumeMusicOnReturn.current = false;
      audio?.pause();
      setMusic(false);
      return;
    }
    startMusic();
  };
  const mapUrl = 'https://share.google/zkFpnLhGdyeSh2tI3';
  const navLinks = [['Our story', '#story'], ['The day', '#details'], ['Gallery', '#gallery'], ['RSVP', '#rsvp']];
  const changeLightbox = (direction) => setLightbox((current) => current ? ((current - 1 + direction + GALLERY_IMAGES.length) % GALLERY_IMAGES.length) + 1 : current);

  return <>
    <a className="skip-link" href="#main-content" onClick={(event) => { if (intro) { event.preventDefault(); setIntro(false); setOpeningFilmVisible(false); } }}>Skip to content</a>
    <audio ref={audioRef} src={MUSIC_SRC} loop preload="none" onError={() => { musicRequested.current = false; resumeMusicOnReturn.current = false; setMusic(false); setMusicAvailable(false); }} />
    <InvitationMotion/>
    <AnimatePresence>{openingFilmVisible && <OpeningFilm key="opening" onReveal={() => setIntro(false)} onEnter={() => setOpeningFilmVisible(false)} music={music} onToggleMusic={toggleMusic} onStartMusic={startMusic} inviteeName={inviteeName}/>}</AnimatePresence>
    {!intro && <EnchantedTrail/>}

    <div className={`site-shell ${intro ? '' : 'invitation-opened'}`}>
      <div className="topline"><span>SHANI MAPALAGAMA <b>×</b> ANURADHA CHANAKA</span><span>THURSDAY, 22 APRIL 2027</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Shani and Anuradha home">S<span>&</span>A<small>THE WEDDING</small></a>
        <button ref={menuToggleRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav id="primary-navigation" className={menuOpen ? 'site-nav nav-open' : 'site-nav'} aria-label="Main navigation">{navLinks.map(([name, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>
        <a className="header-rsvp" href="#rsvp">RSVP <ArrowUpRight size={14}/></a>
      </header>

      <main id="main-content" tabIndex="-1">
        <section className="hero" id="home">
          <div className="hero-photo"/><div className="hero-film"/>
          <WaterLily className="hero-lily" />
          <MandalaMark className="hero-mandala"/>
          <div className="hero-mobile-art" aria-hidden="true"><img src="/couple-ring-illustration.jpeg" alt="" /></div>
          <mDiv className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={!intro ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }} transition={{ duration: 1, delay: .2 }}>
          <span className="eyebrow light">WITH THE BLESSINGS OF OUR FAMILIES</span>
            {inviteeName && <p className="invitee-greeting">A warm welcome to <strong>{inviteeName}</strong></p>}
            <h1>Shani <em>&</em><br/>Anuradha</h1>
            <p>Together with their families, invite you to<br className="desktop-break"/> share a day filled with love and joy.</p>
            <a className="hero-link" href="#story">DISCOVER THE INVITATION <ArrowDown size={15}/></a>
          </mDiv>
          <div className="hero-side-note">GRAND CITY MATALE <span>·</span> SRI LANKA</div>
          <div className="hero-date"><strong>22</strong><span>APRIL<br/>2027</span></div>
          <div className="hero-scroll">SCROLL TO EXPLORE <span/></div>
        </section>

        <section className="invitation-film-section">
          <Reveal className="invitation-film-intro">
            <span className="eyebrow">A LITTLE FILM, A FOREVER MEMORY</span>
            <h2>Our invitation,<br/><i>in motion.</i></h2>
            <p>Press play and share this little moment with us.</p>
          </Reveal>
          <div className="invitation-film-frame">
            <video
              ref={invitationFilmRef}
              className="invitation-film-video"
              controls
              playsInline
              preload="none"
              poster="/couple-blessing-illustration.jpeg"
              onPlay={() => setInvitationFilmStarted(true)}
              onError={() => setInvitationFilmUnavailable(true)}
            />
            {!invitationFilmStarted && <button type="button" className="invitation-film-poster" onClick={playInvitationFilm} aria-label="Play Shani and Anuradha’s wedding invitation film">
              <span className="poster-side-photo poster-side-photo-left" aria-hidden="true"><img src="/couple-blessing-illustration.jpeg" alt="" decoding="async" /></span>
              <span className="poster-side-photo poster-side-photo-right" aria-hidden="true"><img src="/couple-ring-illustration.jpeg" alt="" decoding="async" /></span>
              <PosterButterfly />
              <span className="poster-copy"><span className="poster-kicker">A LITTLE FILM, A FOREVER MEMORY</span><strong>Shani <i>&</i><br/>Anuradha</strong><span className="poster-love">A lifetime of love</span><span className="poster-date">22 APRIL 2027 <b>·</b> GRAND CITY MATALE</span></span>
              <MandalaMark className="poster-mandala" />
              <WaterLily className="poster-lily" />
              <i className="poster-glint poster-glint-one" aria-hidden="true" />
              <i className="poster-glint poster-glint-two" aria-hidden="true" />
              <i className="poster-glint poster-glint-three" aria-hidden="true" />
              <span className="poster-play"><Play size={18} fill="currentColor"/></span>
              {invitationFilmUnavailable && <span className="poster-unavailable">The wedding film is not available right now.</span>}
            </button>}
          </div>
        </section>

        <section className="welcome section-wrap" id="story">
          <WaterLily className="story-lily" />
          <Reveal className="welcome-copy"><span className="eyebrow">A NOTE FROM THE TWO OF US</span><h2>One beautiful day.<br/><i>A lifetime of love.</i></h2><p>With grateful hearts and our families by our side, we invite you to join us as we begin our forever. Your presence will make this celebration complete.</p><span className="signature">Shani <i>&</i> Anuradha</span></Reveal>
          <Reveal className="welcome-image" delay={.12}><picture><img src="/sage-ceremony-arch.jpeg" alt="Sage green ceremony arch with ivory flowers" loading="lazy" decoding="async" width="1077" height="1461"/></picture><span>OUR STORY · 01</span></Reveal>
          <MandalaMark className="welcome-asterisk" />
        </section>

        <section className="countdown">
          <WaterLily className="countdown-lily" />
          <div className="countdown-title"><span className="eyebrow light">UNTIL WE SAY “I DO”</span><h2>The celebration<br/><i>is almost here.</i></h2></div>
          <CountdownUnits />
          <MandalaMark className="countdown-flower" />
        </section>

        <section className="details section-wrap" id="details">
          <WaterLily className="details-lily" />
          <Reveal className="section-title"><span className="eyebrow">THE CELEBRATION</span><h2>Meet us where<br/><i>the palms meet the sky.</i></h2><p>A joyful gathering beneath the trees at Grand City Matale.</p></Reveal>
          <div className="detail-grid">
          <Reveal className="venue-photo"><img src="/grand-city-matale.jpg" alt="Wedding hall interior at Grand City Matale" loading="lazy" decoding="async" width="1448" height="1086"/><span>GRAND CITY MATALE · SRI LANKA</span><a href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open venue map"><ArrowUpRight/></a></Reveal>
            <Reveal className="event-card" delay={.12}>
              <span className="eyebrow">SAVE THE DATE</span><h3>Thursday, 22 April<br/>2027</h3>
              <div className="event-row"><span><Clock3/></span><div><small>THE TIME</small><b>To be announced</b></div></div>
              <div className="event-row"><span><MapPin/></span><div><small>THE PLACE</small><b>Grand City Matale</b><p>Sri Lanka</p></div></div>
              <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">FIND THE VENUE <ArrowUpRight size={14}/></a>
            </Reveal>
          </div>
          <section className="agenda" aria-labelledby="agenda-title">
            <Reveal className="agenda-heading"><span className="eyebrow">THURSDAY · 22 APRIL 2027</span><h3 id="agenda-title">The day’s agenda</h3><p>We look forward to celebrating these moments with you.</p></Reveal>
            <div className="agenda-list">{AGENDA.map(([title, description], index) => <mArticle className="agenda-item" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .65, delay: index * .08 }}><span className="agenda-number">0{index + 1}</span><span className="agenda-time">Time to be announced</span><span className="agenda-marker"/><div className="agenda-copy"><h4>{title}</h4><p>{description}</p></div></mArticle>)}</div>
          </section>
        </section>

        <section className="gallery section-wrap" id="gallery">
          <WaterLily className="gallery-lily" />
          <Reveal className="section-title gallery-title"><span className="eyebrow">LITTLE MOMENTS, BIG MEMORIES</span><h2>Scenes from<br/><i>our story.</i></h2><p>A little wedding inspiration while we get our personal photographs ready to share.</p></Reveal>
          <div className="gallery-grid">{GALLERY_IMAGES.map((photo, index) => { const num = index + 1; return <button key={photo.src} className={`gallery-card gallery-card-${num}`} onClick={() => setLightbox(num)} aria-label={`Open wedding inspiration photo ${num}`}><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width={num === 1 ? 1077 : 763} height={num === 1 ? 1461 : num === 3 ? 1104 : 1024}/><span>INSPIRATION · 0{num} <ArrowUpRight size={15}/></span></button>; })}</div>
        </section>

        <section className="rsvp section-wrap" id="rsvp">
          <WaterLily className="rsvp-lily" />
          <MandalaMark className="rsvp-decoration"/><Reveal className="rsvp-inner"><span className="eyebrow light">A NOTE FOR THE COUPLE</span><h2>Unable to<br/><i>celebrate with us?</i></h2><p>If you’re unable to join us, kindly send your regrets.</p>
            <form className="rsvp-form" onSubmit={submitRsvp}>
              <div className="rsvp-fields">
                <label>Your name<input required maxLength="120" value={guestName} onChange={(e) => setGuestName(e.target.value)} readOnly={Boolean(inviteeName)} aria-readonly={Boolean(inviteeName)} placeholder={inviteeName ? 'Name from your invitation link' : 'Enter your full name'}/></label>
                <label>Your response<input value={RSVP_ATTENDANCE} readOnly aria-readonly="true"/></label>
              </div>
              <label>A note for the couple<textarea rows="3" maxLength="1000" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Leave a little message (optional)"/></label>
              <label className="rsvp-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label>
              <button className="submit-rsvp" type="submit" disabled={rsvpStatus === 'sending'}>{rsvpStatus === 'sending' ? 'SENDING RSVP…' : 'SEND YOUR RSVP'} <ArrowRight size={16}/></button>
              {rsvpStatus !== 'idle' && <p className={`form-note ${rsvpStatus === 'error' || rsvpStatus === 'not-configured' || rsvpStatus === 'missing-name' ? 'form-note-error' : ''}`} role={rsvpStatus === 'error' || rsvpStatus === 'missing-name' ? 'alert' : 'status'} aria-live="polite">{{ sending: 'Sending your RSVP…', success: 'Thank you — your RSVP has been saved.', error: 'We could not save your RSVP. Please try again or contact the couple.', 'not-configured': 'Online RSVPs are not connected yet. Please contact the couple directly.', 'missing-name': 'Please enter your name.' }[rsvpStatus]}</p>}
            </form>
          </Reveal>
        </section>
      </main>

      <footer className="footer"><span className="eyebrow">WITH LOVE, ALWAYS</span><h2>Shani <i>&</i> Anuradha</h2><p>22 APRIL 2027 <span>·</span> GRAND CITY MATALE</p><a href="#home">BACK TO THE TOP <ChevronDown size={15}/></a></footer>
      <button className={`music-float ${music ? 'music-on' : ''}`} onClick={toggleMusic} aria-label={music ? 'Mute wedding music' : 'Unmute wedding music'} title={music ? 'Mute music' : 'Unmute music'}>{music ? <Volume2/> : <VolumeX/>}</button>
      {!musicAvailable && <span className="music-unavailable" aria-live="polite">Add public/wedding-music.mp3 to enable music</span>}
    </div>
    {createPortal(<AnimatePresence>{lightbox && <mDiv className="lightbox" role="dialog" aria-modal="true" aria-label={`Gallery image ${lightbox} of ${GALLERY_IMAGES.length}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}><button ref={lightboxCloseRef} className="lightbox-close" aria-label="Close gallery"><X/></button><button className="lightbox-nav lightbox-previous" onClick={(event) => { event.stopPropagation(); changeLightbox(-1); }} aria-label="Previous image"><ChevronLeft/></button><mDiv className="lightbox-card" initial={{ scale: .92, y: 22 }} animate={{ scale: 1, y: 0 }} onClick={(event) => event.stopPropagation()}><img src={GALLERY_IMAGES[lightbox - 1].src} alt={GALLERY_IMAGES[lightbox - 1].alt}/><span>INSPIRATION · 0{lightbox} <small>{lightbox} OF {GALLERY_IMAGES.length}</small></span></mDiv><button className="lightbox-nav lightbox-next" onClick={(event) => { event.stopPropagation(); changeLightbox(1); }} aria-label="Next image"><ChevronRight/></button></mDiv>}</AnimatePresence>, document.body)}
  </>;
}

createRoot(document.getElementById('root')).render(<LazyMotion features={domAnimation}><App/></LazyMotion>);
