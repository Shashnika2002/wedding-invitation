import { motion } from 'framer-motion';

const events = [
  { time: '16:30', title: 'Opening of the Doors', icon: '🚪', desc: 'Welcome guests, champagne reception' },
  { time: '17:00', title: 'Ceremony', icon: '💍', desc: 'Exchange of vows under the garden arch' },
  { time: '18:00', title: 'Cocktail & Dancing', icon: '🥂', desc: 'Garden cocktail hour with live music' },
  { time: '20:00', title: 'Dinner', icon: '🍽️', desc: 'Gourmet Italian dinner in the grand hall' },
  { time: '21:00', title: 'Party & Open Bar', icon: '🎉', desc: 'Dancing, revelry, and open bar' },
  { time: '23:00', title: 'Celebration End', icon: '🌙', desc: 'Farewell, safe travels dear guests' },
];

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Timeline() {
  return (
    <div className="relative max-w-lg mx-auto">
      {/* Vertical line */}
      <div
        className="timeline-line absolute left-8 top-0 bottom-0 w-px"
        style={{ marginLeft: '-0.5px' }}
      />

      <div className="space-y-6">
        {events.map((ev, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex items-start gap-6 pl-4"
          >
            {/* Dot */}
            <div className="relative z-10 mt-1 flex-shrink-0">
              <motion.div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{
                  background: 'linear-gradient(135deg, #C9A96E, #E8D5A3)',
                  boxShadow: '0 0 0 3px #FAF7F2, 0 0 0 5px rgba(201,169,110,0.4)',
                }}
                whileInView={{ scale: [0.6, 1.2, 1] }}
                transition={{ duration: 0.5, delay: i * 0.15 + 0.2 }}
                viewport={{ once: true }}
              >
                <span>{ev.icon}</span>
              </motion.div>
            </div>

            {/* Content */}
            <div
              className="flex-1 rounded-xl p-4"
              style={{
                background: 'linear-gradient(135deg, #FFFDF8, #FAF7F2)',
                border: '1px solid rgba(201,169,110,0.2)',
                boxShadow: '0 4px 20px rgba(201,169,110,0.08)',
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className="font-sans text-xs font-600 tracking-widest uppercase"
                  style={{ color: '#C9A96E' }}
                >
                  {ev.time}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-0.5" style={{ color: '#3D3530' }}>
                {ev.title}
              </h3>
              <p className="font-sans text-xs" style={{ color: '#8B7D74' }}>{ev.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
