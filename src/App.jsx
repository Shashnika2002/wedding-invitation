import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ChevronDown, Heart, Calendar, Star } from 'lucide-react';

import EnvelopeOverlay from './components/EnvelopeOverlay';
import AudioPlayer from './components/AudioPlayer';
import ScratchCard from './components/ScratchCard';
import Timeline from './components/Timeline';
import DressCode from './components/DressCode';
import RsvpModal from './components/RsvpModal';

/* ─── Section wrapper with scroll animation ─── */
const Section = ({ id, children, className = '', style = {} }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
    viewport={{ once: true, margin: '-80px' }}
    className={className}
    style={style}
  >
    {children}
  </motion.section>
);

/* ─── Decorative heading ─── */
const SectionHeading = ({ script, serif, sub }) => (
  <div className="text-center mb-12">
    {script && (
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-script text-3xl md:text-4xl mb-1"
        style={{ color: '#C9A96E' }}
      >
        {script}
      </motion.p>
    )}
    <h2 className="font-serif text-4xl md:text-5xl font-light" style={{ color: '#3D3530' }}>{serif}</h2>
    {sub && <p className="font-sans text-sm mt-3" style={{ color: '#8B7D74' }}>{sub}</p>}
    <div className="section-divider mt-5" />
  </div>
);

export default function App() {
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [playAudio, setPlayAudio] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setOverlayVisible(false);
    setPlayAudio(true);
    // Scroll to hero smoothly
    setTimeout(() => {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  // Countdown state
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    const target = new Date('2026-09-14T17:00:00');
    const tick = () => {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) return;
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative" style={{ background: '#FAF7F2' }}>
      {/* Confetti canvas */}
      <canvas id="confetti-canvas" />

      {/* Envelope overlay */}
      {overlayVisible && <EnvelopeOverlay onOpen={handleOpen} />}

      {/* Audio player */}
      <AudioPlayer audioRef={audioRef} shouldPlay={playAudio} />

      {/* ─── HERO ─── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #FAF7F2 0%, #F5DDD6 35%, #E8C4B8 65%, #F2EAD9 100%)',
        }}
      >
        {/* Decorative circles */}
        {[
          { size: 500, opacity: 0.08, top: '-10%', right: '-15%', color: '#C9A96E' },
          { size: 300, opacity: 0.06, bottom: '5%', left: '-8%', color: '#E8C4B8' },
          { size: 200, opacity: 0.1, top: '30%', left: '5%', color: '#C9A96E' },
        ].map((c, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: c.size, height: c.size,
              background: c.color,
              opacity: c.opacity,
              top: c.top, right: c.right,
              bottom: c.bottom, left: c.left,
            }}
            animate={{ scale: [1, 1.06, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i }}
          />
        ))}

        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto gap-6 md:gap-8 my-auto min-h-screen py-12">
          {/* Small pre-heading */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-sans text-xs tracking-widest uppercase mb-4"
            style={{ color: '#8B7D74' }}
          >
            ✦ A Celebration of Love ✦
          </motion.p>

          {/* Script names */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: 'easeOut' }}
            className="font-script leading-none mb-4"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 8rem)', color: '#3D3530' }}
          >
            Alexa & Richard
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-serif text-xl md:text-2xl font-light mb-2"
            style={{ color: '#3D3530' }}
          >
            are getting married!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex items-center justify-center gap-2 font-sans text-sm mb-10"
            style={{ color: '#8B7D74' }}
          >
            <MapPin size={13} style={{ color: '#C9A96E' }} />
            Villa Borghese, Rome · 14 September 2026
            <Clock size={13} style={{ color: '#C9A96E' }} />
            17:00
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="inline-flex items-center gap-6 rounded-2xl px-8 py-5 mb-10"
            style={{
              background: 'rgba(255,253,248,0.7)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(201,169,110,0.25)',
              boxShadow: '0 8px 32px rgba(201,169,110,0.1)',
            }}
          >
            {[
              { val: countdown.days, label: 'Days' },
              { val: countdown.hours, label: 'Hours' },
              { val: countdown.mins, label: 'Min' },
              { val: countdown.secs, label: 'Sec' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <motion.div
                  key={item.val}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="font-serif text-3xl md:text-4xl font-semibold"
                  style={{ color: '#3D3530', lineHeight: 1 }}
                >
                  {String(item.val).padStart(2, '0')}
                </motion.div>
                <div className="font-sans text-xs mt-1 tracking-wider uppercase" style={{ color: '#8B7D74', fontSize: '0.6rem' }}>
                  {item.label}
                </div>
                {i < 3 && (
                  <span className="absolute font-serif text-xl" style={{ color: '#C9A96E', marginTop: '-1.5rem', marginLeft: '0.25rem' }}>
                  </span>
                )}
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <button onClick={() => setRsvpOpen(true)} className="btn-gold mr-4">
              ✦ RSVP Now ✦
            </button>
            <a href="#welcome" className="btn-outline inline-block text-center" style={{ textDecoration: 'none' }}>
              Explore
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#welcome"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 bounce-down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          style={{ color: '#8B7D74', textDecoration: 'none' }}
        >
          <span className="font-sans text-xs tracking-widest uppercase" style={{ fontSize: '0.6rem' }}>Scroll</span>
          <ChevronDown size={16} />
        </motion.a>
      </section>

      {/* ─── SCRATCH DATE ─── */}
      <Section
        id="date"
        className="py-24 px-6 overflow-visible"
        style={{ background: 'linear-gradient(180deg, #FAF7F2, #F2EAD9)' }}
      >
        {/* Heading Container එකට pt-4 ලබා දී අකුරු කැපීම වැළැක්වීය */}
        <div className="pt-6 pb-2">
          <SectionHeading script="Save the Date" serif="A Moment in Time" />
        </div>

        {/* Scratch Card Center Container */}
        <div className="w-full max-w-sm mx-auto flex flex-col items-center justify-center gap-6 mt-4">
          <p className="font-sans text-sm text-center" style={{ color: '#8B7D74' }}>
            ✦ Scratch to reveal the date ✦
          </p>

          {/* Scratch Card wrapper for absolute centering */}
          <div className="flex justify-center w-full">
            <ScratchCard />
          </div>

          {/* Divider with Heart */}
          <div className="flex items-center gap-3 w-full mt-2">
            <div className="section-divider flex-1" />
            <Heart size={14} style={{ color: '#C9897A', flexShrink: 0 }} />
            <div className="section-divider flex-1" />
          </div>
        </div>
      </Section>

      {/* ─── WELCOME / PHOTO ─── */}
      <Section
        id="welcome"
        className="py-24 px-6"
        style={{ background: '#FFFDF8' }}
      >
        <SectionHeading script="With Love" serif="A Personal Note" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-20">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden" style={{ height: 480 }}>
              <img src="/couple.png" alt="Alexa & Richard" className="carousel-img" />
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(61,53,48,0.35) 0%, transparent 60%)',
              }} />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 rounded-xl px-5 py-4 text-center"
              style={{
                background: 'linear-gradient(135deg, #C9A96E, #E8D5A3)',
                boxShadow: '0 12px 40px rgba(201,169,110,0.4)',
                minWidth: 140,
              }}
            >
              <p className="font-script text-2xl" style={{ color: '#3D3530' }}>Est.</p>
              <p className="font-serif text-lg font-semibold" style={{ color: '#3D3530' }}>2026</p>
              <div className="flex items-center justify-center w-full mt-1">
                <Heart size={14} style={{ color: '#3D3530' }} />
              </div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <p className="font-script text-5xl" style={{ color: '#C9A96E', lineHeight: 1.2 }}>
                Together at last
              </p>
            </div>

            <div className="space-y-4 font-serif text-lg font-light" style={{ color: '#3D3530', lineHeight: 1.9 }}>
              <p>
                Dearest friends & family,
              </p>
              <p>
                With hearts full of joy and gratitude, we invite you to be part of the most beautiful chapter of our story.
                After years of laughter, adventures across continents, and quiet moments that meant everything — we are ready to say <em>"I do."</em>
              </p>
              <p>
                Your presence on this day means the world to us. Come celebrate, dance, and share in the love that has brought us here.
              </p>
              <p style={{ color: '#C9897A' }}>
                — Con tutto il nostro amore, Alexa & Richard
              </p>
            </div>

            <div
              className="rounded-xl p-5"
              style={{
                background: 'linear-gradient(135deg, rgba(232,196,184,0.2), rgba(201,169,110,0.1))',
                border: '1px solid rgba(201,169,110,0.2)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Calendar size={14} style={{ color: '#C9A96E' }} />
                <span className="font-sans text-xs tracking-widest uppercase" style={{ color: '#8B7D74' }}>
                  Event Details
                </span>
              </div>
              <div className="space-y-1 font-sans text-sm" style={{ color: '#3D3530' }}>
                <p><strong>Date:</strong> Monday, 14 September 2026</p>
                <p><strong>Time:</strong> Doors open at 16:30, Ceremony at 17:00</p>
                <p><strong>Venue:</strong> Villa Borghese, Rome, Italy</p>
                <p><strong>Dress Code:</strong> Cocktail — Elegant</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ─── TIMELINE ─── */}
      <Section
        id="schedule"
        className="py-24 px-6"
        style={{ background: 'linear-gradient(180deg, #F2EAD9, #FAF7F2)' }}
      >
        <SectionHeading
          script="The Day"
          serif="Event Schedule"
          sub="A day crafted with care — every moment designed to be unforgettable."
        />
        <Timeline />
      </Section>

      {/* ─── VENUE ─── */}
      <Section
        id="venue"
        className="py-24 px-6"
        style={{ background: '#FFFDF8' }}
      >
        <SectionHeading script="Our Venue" serif="Villa Borghese" sub="Rome, Italy" />

        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              boxShadow: '0 24px 80px rgba(61,53,48,0.12)',
              border: '1px solid rgba(201,169,110,0.2)',
            }}
          >
            {/* Venue image */}
            <div className="relative" style={{ height: 340 }}>
              <img src="/venue.png" alt="Villa Borghese" className="carousel-img" />
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(61,53,48,0.5) 0%, transparent 60%)',
              }} />
              {/* Badge */}
              <div
                className="absolute top-5 left-5 rounded-full px-4 py-1.5 font-sans text-xs tracking-widest uppercase"
                style={{
                  background: 'rgba(201,169,110,0.9)',
                  backdropFilter: 'blur(8px)',
                  color: '#3D3530',
                  fontWeight: 600,
                }}
              >
                ✦ Exclusive Venue
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-3xl text-white font-light">Villa Borghese</h3>
                  <p className="font-sans text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    Piazzale Scipione Borghese 5, Rome, Italy
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#C9A96E" style={{ color: '#C9A96E' }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Details */}
            <div
              className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6"
              style={{ background: 'linear-gradient(135deg, #FFFDF8, #FAF7F2)' }}
            >
              {[
                { icon: '🚗', title: 'Parking', desc: 'Free valet parking for all guests on arrival' },
                { icon: '✈️', title: 'From Airport', desc: 'Leonardo da Vinci Airport — 45 min by taxi' },
                { icon: '🏨', title: 'Accommodation', desc: 'Partner hotels available. Contact us for rates.' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="font-serif text-base font-semibold mb-1" style={{ color: '#3D3530' }}>{item.title}</p>
                  <p className="font-sans text-xs" style={{ color: '#8B7D74', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Get Directions button */}
            <div className="px-8 pb-8 text-center">
              <a
                href="https://www.google.com/maps/search/Villa+Borghese+Rome"
                target="_blank"
                rel="noreferrer"
                className="btn-gold inline-flex items-center gap-2"
                style={{ textDecoration: 'none' }}
              >
                <MapPin size={14} />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── DRESS CODE ─── */}
      <Section
        id="dresscode"
        className="py-24 px-6"
        style={{ background: 'linear-gradient(180deg, #F2EAD9, #FAF7F2)' }}
      >
        <SectionHeading
          script="What to Wear"
          serif="Dress Code"
          sub="Cocktail Elegante — We encourage pastel and neutral tones."
        />
        <div className="max-w-4xl mx-auto">
          <DressCode />
        </div>
      </Section>

      {/* ─── FOOTER ─── */}
      <footer
        className="py-16 px-6 text-center"
        style={{
          background: 'linear-gradient(160deg, #3D3530, #5C4A42)',
          color: '#FAF7F2',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto space-y-5"
        >
          <p className="font-script text-5xl" style={{ color: '#E8D5A3' }}>Alexa & Richard</p>
          <p className="font-sans text-xs tracking-widest uppercase" style={{ color: 'rgba(250,247,242,0.5)' }}>
            14 · IX · MMXXVI — Villa Borghese, Rome
          </p>
          <div className="section-divider opacity-30" />
          <p className="font-serif text-lg font-light italic" style={{ color: 'rgba(250,247,242,0.7)' }}>
            "To love and to be loved is to feel the sun from both sides."
          </p>
          <div className="section-divider opacity-30" />
          <p className="font-sans text-xs" style={{ color: 'rgba(250,247,242,0.35)' }}>
            Questions? Reach us at hello@alexaandrichard.com
          </p>
          <button onClick={() => setRsvpOpen(true)} className="btn-gold">
            ✦ RSVP Now ✦
          </button>
        </motion.div>
      </footer>

      {/* ─── Floating RSVP ─── */}
      {!rsvpOpen && (
        <motion.button
          className="rsvp-float btn-gold"
          onClick={() => setRsvpOpen(true)}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, type: 'spring', damping: 14 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          ✦ RSVP
        </motion.button>
      )}

      {/* ─── RSVP Modal ─── */}
      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </div>
  );
}
