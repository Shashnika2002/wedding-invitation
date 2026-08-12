import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EnvelopeOverlay({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  return (
    <AnimatePresence>
      {!opening ? (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'linear-gradient(145deg, #FAF7F2 0%, #F2EAD9 40%, #F5DDD6 100%)' }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          {/* Floating petals */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                background: `hsl(${10 + i * 8}, 50%, ${70 + i * 2}%)`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.35,
              }}
              animate={{
                y: [0, -18, 0],
                rotate: [0, 180, 360],
                opacity: [0.25, 0.5, 0.25],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative flex flex-col items-center gap-10 px-6">
            {/* Decorative top text */}
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-script text-4xl md:text-5xl"
              style={{ color: '#C9A96E' }}
            >
              You're Invited
            </motion.p>

            {/* Envelope */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: 'backOut' }}
              className="relative"
            >
              {/* Envelope body */}
              <div className="relative w-72 h-48 md:w-96 md:h-64 rounded-lg overflow-hidden shadow-2xl"
                style={{ background: 'linear-gradient(160deg, #FFFDF8 0%, #F5DDD6 100%)', border: '1px solid rgba(201,169,110,0.4)' }}>

                {/* Envelope flap (top triangle) */}
                <div className="absolute top-0 left-0 right-0 h-0 border-l-transparent border-r-transparent border-b-transparent"
                  style={{
                    borderLeftWidth: '192px',
                    borderRightWidth: '192px',
                    borderBottomWidth: '0px',
                    borderTopWidth: '96px',
                    borderTopColor: '#F2EAD9',
                  }}
                />
                {/* Envelope bottom fold lines */}
                <div className="absolute bottom-0 left-0 right-0 flex">
                  <div className="flex-1 h-1" style={{ background: 'rgba(201,169,110,0.2)' }} />
                </div>

                {/* Left diagonal fold */}
                <div className="absolute bottom-0 left-0" style={{
                  width: 0, height: 0,
                  borderStyle: 'solid',
                  borderWidth: '0 0 128px 192px',
                  borderColor: 'transparent transparent rgba(242,234,217,0.8) transparent',
                }} />
                {/* Right diagonal fold */}
                <div className="absolute bottom-0 right-0" style={{
                  width: 0, height: 0,
                  borderStyle: 'solid',
                  borderWidth: '0 192px 128px 0',
                  borderColor: 'transparent rgba(245,221,214,0.8) transparent transparent',
                }} />

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  {/* Wax seal */}
                  <motion.div
                    className="envelope-seal w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span className="font-script text-white text-xl md:text-2xl leading-none">A&R</span>
                  </motion.div>
                  <p className="font-serif text-xs tracking-widest uppercase" style={{ color: '#8B7D74' }}>
                    14 · IX · MMXXVI
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Names */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-center"
            >
              <h1 className="font-serif text-5xl md:text-7xl font-light" style={{ color: '#3D3530' }}>
                Alexa & Richard
              </h1>
              <p className="font-sans text-xs tracking-widest uppercase mt-2" style={{ color: '#8B7D74' }}>
                September 14th, 2026 · Villa Borghese · Rome
              </p>
            </motion.div>

            {/* CTA button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              onClick={handleOpen}
              className="btn-gold relative overflow-hidden"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              ✦ Click to Open ✦
            </motion.button>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
              className="section-divider w-48"
            />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="opening"
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'linear-gradient(145deg, #FAF7F2 0%, #F2EAD9 100%)' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0, rotateX: 20 }}
            transition={{ duration: 1, ease: 'easeIn' }}
            className="text-center"
          >
            <span className="font-script text-6xl" style={{ color: '#C9A96E' }}>Opening...</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
