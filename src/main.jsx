import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Camera, Check, ChevronDown,
  Clock3, Heart, MapPin, Menu, Music2, Pause, Play, Sparkles, Volume2, VolumeX, X
} from 'lucide-react';
import './style.css';

const WEDDING_DATE = new Date('2027-04-22T10:00:00+05:30');
const RSVP_EMAIL = 'YOUR-EMAIL@example.com'; // Replace before publishing.

function getCountdown() {
  const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
  };
}

function IntroExperience({ onComplete }) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [scene, setScene] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    document.body.classList.add('intro-lock');
    return () => document.body.classList.remove('intro-lock');
  }, []);

  useEffect(() => {
    if (videoFailed) {
      const sceneTimer = window.setInterval(() => setScene((s) => (s + 1) % 4), 3750);
      const finishTimer = window.setTimeout(finish, 15000);
      return () => { window.clearInterval(sceneTimer); window.clearTimeout(finishTimer); };
    }
  }, [videoFailed]);

  const finish = () => {
    if (transitioning) return;
    setTransitioning(true);
    window.setTimeout(onComplete, 1050);
  };

  const handleVideoReady = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setPlaying(true)).catch(() => setVideoFailed(true));
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
  };

  const sceneCopy = [
    ['A little journey…', 'Two hearts, one beautiful story.'],
    ['And then they met…', 'A moment that changed everything.'],
    ['One little question…', 'A promise made from the heart.'],
    ['A forever begins…', 'Shani & Anuradha · 22 April 2027'],
  ][scene];

  return (
    <div className={`intro-screen ${transitioning ? 'intro-leaving' : ''}`}>
      {!videoFailed && (
        <video
          ref={videoRef}
          className="intro-video"
          src="/proposal-video.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={handleVideoReady}
          onEnded={finish}
          onError={() => setVideoFailed(true)}
        />
      )}
      {videoFailed && (
        <div className={`storybook-fallback scene-${scene}`}>
          <div className="film-grain" />
          <div className="fallback-sky"><span className="sun-glow" /><span className="cloud cloud-one" /><span className="cloud cloud-two" /></div>
          <div className="fallback-garden garden-back" />
          <div className="fallback-garden garden-front" />
          <div className="fallback-copy" key={scene}>
            <span className="fallback-kicker">A PROMISE OF FOREVER</span>
            <h1>{sceneCopy[0]}</h1>
            <p>{sceneCopy[1]}</p>
          </div>
          <div className="storybook-car-wrap" aria-hidden="true">
            <svg className="storybook-car" viewBox="0 0 520 245">
              <ellipse cx="265" cy="211" rx="218" ry="18" fill="#49322f" opacity=".18" />
              <path d="M65 163 Q79 125 133 118 L179 74 Q193 61 223 61 L333 66 Q367 70 389 118 L450 133 Q478 142 486 172 L480 192 L49 192Z" fill="#f4e5ce" stroke="#825e4d" strokeWidth="7" />
              <path d="M191 76 Q203 70 225 70 L258 71 L258 121 L146 121Z" fill="#c4a88e" stroke="#825e4d" strokeWidth="5" />
              <path d="M270 72 L329 75 Q351 78 369 121 L270 121Z" fill="#c4a88e" stroke="#825e4d" strokeWidth="5" />
              <path d="M256 70 L264 190" stroke="#825e4d" strokeWidth="5" />
              <path d="M78 148 Q260 133 460 152 L478 179 L55 179Z" fill="#dec6a9" />
              <circle cx="145" cy="190" r="39" fill="#463531" /><circle cx="145" cy="190" r="21" fill="#d9c3a8" /><circle cx="145" cy="190" r="8" fill="#98745e" />
              <circle cx="400" cy="190" r="39" fill="#463531" /><circle cx="400" cy="190" r="21" fill="#d9c3a8" /><circle cx="400" cy="190" r="8" fill="#98745e" />
              <g className="cartoon-groom"><circle cx="214" cy="55" r="23" fill="#a96e52"/><path d="M191 52 Q192 24 217 25 Q241 29 238 52 Q225 39 212 42 Q203 46 191 52" fill="#47332d"/><path d="M190 81 Q215 66 241 83 L246 122 L186 122Z" fill="#f9f0e4"/></g>
              <g className="cartoon-bride"><circle cx="321" cy="57" r="23" fill="#c98e70"/><path d="M298 53 Q301 25 326 28 Q348 31 345 58 Q332 37 318 42 Q307 49 298 53" fill="#49342f"/><path d="M296 82 Q321 67 347 83 L352 122 L291 122Z" fill="#fff7ed"/><path d="M299 71 Q285 83 285 106 M343 71 Q359 84 360 107" stroke="#c98e70" strokeWidth="8" fill="none" strokeLinecap="round"/></g>
              <path d="M365 54 Q377 39 389 54 Q378 68 365 54" fill="#a77a60"/><path d="M375 45 Q379 31 391 37" stroke="#a77a60" strokeWidth="4" fill="none" />
            </svg>
          </div>
          {scene === 2 && <div className="ring-sparkle">✧</div>}
          {scene === 3 && <div className="falling-petals"><i>✿</i><i>✿</i><i>✿</i><i>✿</i><i>✿</i><i>✿</i></div>}
          <div className="fallback-progress"><span style={{ width: `${(scene + 1) * 25}%` }} /></div>
        </div>
      )}
      <div className="intro-vignette" />
      <div className="intro-topline"><span>SHANI <i>&</i> ANURADHA</span><span>APRIL 22, 2027</span></div>
      <div className="intro-controls">
        {!videoFailed && <button className="intro-icon" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Mute sound'}>{muted ? <VolumeX /> : <Volume2 />}</button>}
        <button className="skip-intro" onClick={finish}>Skip intro <ArrowRight size={15} /></button>
      </div>
      {videoFailed && <div className="intro-fallback-note">A little animated preview · Add your final proposal video to play it here</div>}
      <div className="intro-bottomline"><span>AN INVITATION TO FOREVER</span><span>{videoFailed ? '0:15' : 'A SHORT FILM'}</span></div>
    </div>
  );
}

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}

function App() {
  const [introDone, setIntroDone] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown());
  const [menuOpen, setMenuOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState('Joyfully accepts');
  const [guestCount, setGuestCount] = useState('2');
  const [message, setMessage] = useState('');
  const [lightbox, setLightbox] = useState(null);
  const [rsvpSent, setRsvpSent] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (introDone) {
      document.body.classList.remove('intro-lock');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [introDone]);

  const closeMenu = () => setMenuOpen(false);
  const submitRsvp = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent('Wedding RSVP — Shani & Anuradha');
    const body = encodeURIComponent(`Guest name: ${guestName}\nResponse: ${attendance}\nNumber of guests: ${guestCount}\nMessage: ${message || '—'}`);
    window.location.href = `mailto:${RSVP_EMAIL}?subject=${subject}&body=${body}`;
    setRsvpSent(true);
  };

  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Arangala+Forest+Lodge+Sri+Lanka';

  return (
    <>
      {!introDone && <IntroExperience onComplete={() => setIntroDone(true)} />}
      <div className={`website ${introDone ? 'website-visible' : 'website-hidden'}`}>
        <div className="announcement"><span>✦</span> THE BEGINNING OF OUR FOREVER <span>✦</span></div>
        <header className="main-header">
          <a href="#home" className="wordmark" onClick={closeMenu}>S<span>&</span>A<small>THE WEDDING OF</small></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
            {[['Our story','#story'],['The celebration','#details'],['Moments','#gallery'],['RSVP','#rsvp']].map(([label, href]) => <a href={href} key={label} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="header-date" href="#details">22 <span>·</span> 04 <span>·</span> 27</a>
        </header>

        <section className="home-hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-content">
            <div className="hero-overline"><span/> A DAY TO REMEMBER <span/></div>
            <p className="hero-script">Together with our families</p>
            <h1><span>Shani</span><em>&</em><span>Anuradha</span></h1>
            <p className="hero-subtitle">invite you to celebrate the beginning of their forever</p>
            <div className="hero-date-lockup"><span>THURSDAY</span><b>22</b><span>APRIL</span><i>2027</i></div>
            <a className="hero-cta" href="#details">Explore the invitation <ArrowDown size={16}/></a>
          </div>
          <div className="hero-bottom"><span>ARANGALA FOREST LODGE</span><span>SCROLL TO DISCOVER</span><span>THEIR FOREVER STARTS HERE</span></div>
          <div className="hero-flower flower-a">✿</div><div className="hero-flower flower-b">✾</div>
        </section>

        <section className="opening-note section-pad" id="story">
          <Reveal className="opening-note-inner">
            <span className="section-index">01 / THE STORY</span>
            <div className="tiny-flower">✧</div>
            <p className="eyebrow">A beautiful chapter begins</p>
            <h2 className="serif-display">Some stories are written<br/><i>in the stars.</i></h2>
            <p className="intro-copy">Two lives, two paths, one beautiful destination. With grateful hearts, Shani and Anuradha invite you to be part of the day their forever begins.</p>
            <div className="signature-line">S <span>&</span> A</div>
          </Reveal>
          <div className="story-visual">
            <div className="story-image story-image-main"><span className="photo-label">A MOMENT TO KEEP</span><div className="photo-placeholder-mark"><Camera/><span>Your favourite couple photo</span></div></div>
            <div className="story-image story-image-small"><span className="small-image-caption">THE TWO OF US</span></div>
            <div className="story-stamp">MADE<br/>FOR<br/><i>each other</i></div>
          </div>
        </section>

        <section className="countdown-band">
          <div className="countdown-text"><span className="eyebrow">COUNTING DOWN TO FOREVER</span><h2 className="serif-display">The day is getting closer.</h2></div>
          <div className="countdown-clock">
            {Object.entries(countdown).map(([unit, value]) => <div className="time-unit" key={unit}><strong>{String(value).padStart(2,'0')}</strong><span>{unit}</span></div>)}
          </div>
          <span className="countdown-spark">✦</span>
        </section>

        <section className="details-section section-pad" id="details">
          <Reveal className="section-heading">
            <span className="section-index">02 / THE CELEBRATION</span>
            <p className="eyebrow">Save the date</p>
            <h2 className="serif-display">Meet us <i>under the trees.</i></h2>
            <p className="heading-copy">A beautiful setting, a day filled with love, and the people who mean the most.</p>
          </Reveal>
          <div className="details-layout">
            <Reveal className="venue-card">
              <div className="venue-photo"><span className="venue-photo-tag">OUR WEDDING DAY</span><div className="venue-photo-bottom"><span>THE SETTING</span><b>01</b></div></div>
              <div className="venue-caption"><div><span className="eyebrow">THE LOCATION</span><h3>Arangala Forest Lodge</h3><p>Sri Lanka</p></div><a href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open map"><ArrowUpRight/></a></div>
            </Reveal>
            <Reveal className="event-details">
              <div className="event-detail"><span className="detail-icon"><CalendarDays/></span><div><span className="eyebrow">THE DATE</span><h3>Thursday, 22 April 2027</h3><p>One day, a lifetime of memories.</p></div></div>
              <div className="event-detail"><span className="detail-icon"><Clock3/></span><div><span className="eyebrow">THE TIME</span><h3>Time to be announced</h3><p>We will share the schedule soon.</p></div></div>
              <div className="event-detail"><span className="detail-icon"><MapPin/></span><div><span className="eyebrow">THE PLACE</span><h3>Arangala Forest Lodge</h3><p>Location details and directions.</p><a className="inline-link" href={mapUrl} target="_blank" rel="noreferrer">View directions <ArrowUpRight size={14}/></a></div></div>
              <a className="outline-cta" href={mapUrl} target="_blank" rel="noreferrer">Find your way <ArrowUpRight size={15}/></a>
            </Reveal>
          </div>
          <div className="timeline-wrap">
            <Reveal className="timeline-heading"><span className="eyebrow">THE WEDDING DAY</span><h3 className="serif-display">A day to <i>celebrate.</i></h3><p>More details will be added as plans are confirmed.</p></Reveal>
            <div className="timeline">
              {[['10:00','The ceremony','A beautiful beginning'],['12:00','Celebration & lunch','Good food, warm wishes'],['14:00','Moments together','Toasts, photographs & memories']].map(([time,title,desc],i)=><Reveal className="timeline-item" key={title}><span className="timeline-number">0{i+1}</span><span className="timeline-time">{time}<small>PM / AM · PLACEHOLDER</small></span><span className="timeline-dot"/><div><h4>{title}</h4><p>{desc}</p></div></Reveal>)}
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <Reveal className="section-heading gallery-heading"><span className="section-index">03 / THE MOMENTS</span><p className="eyebrow">A little gallery of love</p><h2 className="serif-display">Our favourite <i>memories.</i></h2><p className="heading-copy">A few frames from our journey. More photographs coming soon.</p></Reveal>
          <div className="gallery-grid">
            {[1,2,3,4].map((num) => <button className={`gallery-tile gallery-tile-${num}`} key={num} onClick={() => setLightbox(num)}><span className="gallery-plus">+</span><span className="gallery-tile-caption">MOMENT 0{num}</span><span className="gallery-tile-placeholder"><Camera/><small>Add photo</small></span></button>)}
          </div>
        </section>

        <section className="rsvp-section section-pad" id="rsvp">
          <div className="rsvp-decoration">✧</div>
          <Reveal className="rsvp-content">
            <span className="section-index">04 / BE OUR GUEST</span>
            <p className="eyebrow">Your presence is our present</p>
            <h2 className="serif-display">Will you <i>join us?</i></h2>
            <p className="rsvp-intro">We would be delighted to celebrate this special day with you. Kindly let us know if you can make it.</p>
            <form className="rsvp-form" onSubmit={submitRsvp}>
              <label>Your name<input required value={guestName} onChange={(e)=>setGuestName(e.target.value)} placeholder="Full name"/></label>
              <div className="form-row"><label>Your response<select value={attendance} onChange={(e)=>setAttendance(e.target.value)}><option>Joyfully accepts</option><option>Regretfully declines</option></select></label><label>Guests<select value={guestCount} onChange={(e)=>setGuestCount(e.target.value)}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option></select></label></div>
              <label>A note for the couple<textarea rows="3" value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Write a little message (optional)"/></label>
              <button className="solid-button" type="submit">Send your RSVP <ArrowRight size={16}/></button>
              {rsvpSent && <p className="rsvp-feedback">Your email app should open with your RSVP. Please replace the placeholder email before sharing the site.</p>}
            </form>
          </Reveal>
        </section>

        <footer className="site-footer">
          <div className="footer-ornament">✿</div>
          <p className="eyebrow">UNTIL WE MEET</p>
          <h2>Shani <i>&</i> Anuradha</h2>
          <p className="footer-date">22 APRIL 2027 <span>·</span> ARANGALA FOREST LODGE</p>
          <p className="footer-note">Made with love, for a day filled with love.</p>
          <a href="#home" className="back-top">BACK TO THE TOP <ArrowUpRight size={13}/></a>
        </footer>
      </div>
      {lightbox && <div className="lightbox" onClick={()=>setLightbox(null)}><button aria-label="Close gallery"><X/></button><div className="lightbox-content"><Camera/><span>Photo {String(lightbox).padStart(2,'0')}</span><small>Replace this placeholder with a favourite couple photograph.</small></div></div>}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
