import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Color swatches
const swatches = [
  { name: 'Blush Rose', hex: '#E8C4B8' },
  { name: 'Sage Green', hex: '#8FAF8F' },
  { name: 'Soft Cream', hex: '#FFFDF8' },
  { name: 'Muted Gold', hex: '#C9A96E' },
  { name: 'Dusty Blue', hex: '#A0B8CC' },
  { name: 'Pearl Grey', hex: '#C8C4BE' },
  { name: 'Ivory', hex: '#F5EFE0' },
  { name: 'Terracotta', hex: '#C9897A' },
];

const outfitSlides = [
  {
    title: 'Ladies — Blush Collection',
    image: '/ladies.png',
    caption: 'Pastel florals, silk midi dresses, and soft chiffon gowns',
    palette: ['#E8C4B8', '#C9897A', '#FAF7F2'],
  },
  {
    title: 'Gentlemen — Classic Elegance',
    image: '/gents.png',
    caption: 'Navy suits, ivory linen, and timeless tailored looks',
    palette: ['#A0B8CC', '#C8C4BE', '#3D3530'],
  },
];

export default function DressCode() {
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const prev = () => setSlide((s) => (s - 1 + outfitSlides.length) % outfitSlides.length);
  const next = () => setSlide((s) => (s + 1) % outfitSlides.length);

  return (
    <div className="space-y-12">
      {/* Dress code rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: 'Ladies',
            emoji: '👗',
            rules: [
              'Cocktail, midi, or maxi dress',
              'Pastel, neutral, or soft tones',
              'Avoid all white or ivory',
              'Heels, mules, or elegant flats',
            ],
          },
          {
            title: 'Gentlemen',
            emoji: '🤵',
            rules: [
              'Dark suit with pocket square',
              'Linen suit (ivory, beige, navy)',
              'Tie or bow tie recommended',
              'Polished shoes required',
            ],
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-2xl p-7"
            style={{
              background: 'linear-gradient(135deg, #FFFDF8, #FAF7F2)',
              border: '1px solid rgba(201,169,110,0.2)',
              boxShadow: '0 8px 32px rgba(201,169,110,0.08)',
            }}
          >
            <div className="text-3xl mb-3">{card.emoji}</div>
            <h3 className="font-serif text-2xl mb-4" style={{ color: '#3D3530' }}>{card.title}</h3>
            <ul className="space-y-2">
              {card.rules.map((r, j) => (
                <li key={j} className="flex items-start gap-2 font-sans text-sm" style={{ color: '#8B7D74' }}>
                  <span style={{ color: '#C9A96E', flexShrink: 0 }}>✦</span>
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Color swatches */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-4" style={{ color: '#8B7D74' }}>
          Suggested Colour Palette
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {swatches.map((sw, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                className="swatch w-12 h-12 rounded-full"
                style={{
                  background: sw.hex,
                  border: '3px solid white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                }}
                title={sw.name}
              />
              <span className="font-sans text-xs" style={{ color: '#8B7D74', fontSize: '0.65rem' }}>
                {sw.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Outfit Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-5 text-center" style={{ color: '#8B7D74' }}>
          Style Inspiration
        </p>

        <div className="relative rounded-2xl overflow-hidden" style={{ height: 360 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={slide}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 cursor-zoom-in"
              onClick={() => setLightbox(outfitSlides[slide])}
            >
              <img
                src={outfitSlides[slide].image}
                alt={outfitSlides[slide].title}
                className="carousel-img"
              />
              {/* Overlay */}
              <div className="absolute inset-0 rounded-2xl" style={{
                background: 'linear-gradient(to top, rgba(61,53,48,0.7) 0%, transparent 50%)',
              }} />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl">{outfitSlides[slide].title}</h3>
                <p className="font-sans text-sm mt-1 opacity-80">{outfitSlides[slide].caption}</p>
                <div className="flex gap-2 mt-3">
                  {outfitSlides[slide].palette.map((c, i) => (
                    <div key={i} className="w-5 h-5 rounded-full border-2 border-white/30" style={{ background: c }} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(250,247,242,0.85)', backdropFilter: 'blur(8px)' }}
          >
            <ChevronLeft size={18} style={{ color: '#3D3530' }} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(250,247,242,0.85)', backdropFilter: 'blur(8px)' }}
          >
            <ChevronRight size={18} style={{ color: '#3D3530' }} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 right-4 flex gap-1.5">
            {outfitSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className="rounded-full transition-all"
                style={{
                  width: i === slide ? 20 : 7,
                  height: 7,
                  background: i === slide ? '#C9A96E' : 'rgba(255,255,255,0.5)',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.image} alt={lightbox.title} className="w-full" style={{ borderRadius: 16 }} />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.5)', color: '#fff' }}
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
