import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Users, Utensils, CheckCircle } from 'lucide-react';

/* ─── Confetti ─── */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#C9A96E', '#E8C4B8', '#8FAF8F', '#C9897A', '#E8D5A3', '#F2EAD9'];
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 3,
    d: Math.random() * 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 10,
    tiltAngle: Math.random() * Math.PI,
    tiltAngleDelta: (Math.random() * 0.07) + 0.05,
    opacity: 1,
    vx: Math.random() * 2 - 1,
    vy: Math.random() * 3 + 2,
  }));

  let frame;
  let elapsed = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    elapsed++;
    particles.forEach((p) => {
      p.tiltAngle += p.tiltAngleDelta;
      p.y += p.vy;
      p.x += p.vx;
      p.tilt = Math.sin(p.tiltAngle) * 12;
      p.opacity = Math.max(0, 1 - elapsed / 220);

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = `${p.color}${Math.floor(p.opacity * 255).toString(16).padStart(2, '0')}`;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });

    if (elapsed < 260) {
      frame = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  draw();
}

export default function RsvpModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    attendance: 'attending',
    guests: '1',
    dietary: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      launchConfetti();
    }, 1200);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', attendance: 'attending', guests: '1', dietary: '' });
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 40 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #FFFDF8 0%, #FAF7F2 100%)',
              border: '1px solid rgba(201,169,110,0.3)',
              boxShadow: '0 32px 80px rgba(61,53,48,0.25)',
            }}
          >
            {/* Header */}
            <div
              className="px-8 pt-8 pb-5 text-center relative"
              style={{ borderBottom: '1px solid rgba(201,169,110,0.15)' }}
            >
              <div className="section-divider mb-5" />
              <p className="font-script text-2xl" style={{ color: '#C9A96E' }}>Kindly Reply</p>
              <h2 className="font-serif text-3xl font-light mt-1" style={{ color: '#3D3530' }}>
                RSVP
              </h2>
              <p className="font-sans text-xs tracking-wider mt-1" style={{ color: '#8B7D74' }}>
                Please respond by August 14th, 2026
              </p>

              <button
                onClick={handleClose}
                className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-all"
                style={{ background: 'rgba(201,169,110,0.1)', color: '#8B7D74' }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="px-8 py-6">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Full Name */}
                    <div>
                      <label className="form-label">Full Name</label>
                      <input
                        className="form-input"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>

                    {/* Attendance */}
                    <div>
                      <label className="form-label">Attendance</label>
                      <div className="flex gap-3">
                        {['attending', 'declining'].map((opt) => (
                          <label
                            key={opt}
                            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl cursor-pointer transition-all"
                            style={{
                              border: form.attendance === opt
                                ? '1px solid #C9A96E'
                                : '1px solid rgba(201,169,110,0.25)',
                              background: form.attendance === opt
                                ? 'rgba(201,169,110,0.1)'
                                : 'transparent',
                            }}
                          >
                            <input
                              type="radio"
                              name="attendance"
                              value={opt}
                              checked={form.attendance === opt}
                              onChange={handleChange}
                              className="hidden"
                            />
                            <span className="font-sans text-xs font-500 capitalize" style={{ color: '#3D3530' }}>
                              {opt === 'attending' ? '✓ Attending' : '✗ Regretfully Declining'}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Number of Guests */}
                    {form.attendance === 'attending' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <label className="form-label flex items-center gap-1.5">
                          <Users size={11} /> Number of Guests
                        </label>
                        <select
                          className="form-input"
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                        >
                          {['1', '2', '3', '4', '5'].map((n) => (
                            <option key={n} value={n}>{n} guest{n !== '1' ? 's' : ''}</option>
                          ))}
                        </select>
                      </motion.div>
                    )}

                    {/* Dietary */}
                    <div>
                      <label className="form-label flex items-center gap-1.5">
                        <Utensils size={11} /> Dietary Requirements / Notes
                      </label>
                      <textarea
                        className="form-input resize-none"
                        name="dietary"
                        value={form.dietary}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Any allergies, dietary requirements or special notes..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gold w-full flex items-center justify-center gap-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <motion.div
                          className="w-4 h-4 rounded-full border-2 border-t-transparent"
                          style={{ borderColor: 'rgba(61,53,48,0.3)', borderTopColor: '#3D3530' }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        />
                      ) : (
                        '✦ Confirm RSVP ✦'
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 18 }}
                    className="text-center py-8 space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 14, delay: 0.1 }}
                      className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #C9A96E, #E8D5A3)' }}
                    >
                      <CheckCircle size={36} style={{ color: '#3D3530' }} />
                    </motion.div>

                    <div>
                      <p className="font-script text-3xl" style={{ color: '#C9A96E' }}>Grazie!</p>
                      <h3 className="font-serif text-2xl mt-1" style={{ color: '#3D3530' }}>
                        {form.attendance === 'attending' ? 'See you on the day!' : 'We\'ll miss you!'}
                      </h3>
                    </div>

                    <p className="font-sans text-sm" style={{ color: '#8B7D74', lineHeight: 1.7 }}>
                      {form.attendance === 'attending'
                        ? `Thank you, ${form.name.split(' ')[0]}! We can't wait to celebrate with you on September 14th at Villa Borghese.`
                        : `Thank you, ${form.name.split(' ')[0]}. We'll think of you as we celebrate this special day.`}
                    </p>

                    <div className="section-divider" />

                    <button onClick={handleClose} className="btn-outline">
                      Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
