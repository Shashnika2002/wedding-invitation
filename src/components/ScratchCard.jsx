import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SCRATCH_RADIUS = 28;

export default function ScratchCard() {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Fill with metallic gold/silver gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#B8A68A');
    grad.addColorStop(0.2, '#D4C4A0');
    grad.addColorStop(0.4, '#C9A96E');
    grad.addColorStop(0.6, '#E8D5A3');
    grad.addColorStop(0.8, '#C9A96E');
    grad.addColorStop(1, '#A89060');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add shimmer texture
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const r = Math.random() * 2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
      ctx.fill();
    }

    // Instruction text on the overlay
    ctx.font = 'bold 13px Montserrat, sans-serif';
    ctx.fillStyle = 'rgba(61,53,48,0.7)';
    ctx.textAlign = 'center';
    ctx.fillText('✦ Scratch to Reveal ✦', canvas.width / 2, canvas.height / 2);
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const scratch = (e) => {
    if (!isScratching) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e, canvas);

    ctx.globalCompositeOperation = 'destination-out';
    const grad = ctx.createRadialGradient(x, y, 0, x, y, SCRATCH_RADIUS);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.8)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, SCRATCH_RADIUS, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // Check revealed percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) transparent++;
    }
    const pct = (transparent / (canvas.width * canvas.height)) * 100;
    setPercent(pct);
    if (pct > 60 && !revealed) {
      setRevealed(true);
      // Auto clear remaining
      setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }, 300);
    }
  };

  return (
    <div className="scratch-wrapper" style={{ width: '100%', maxWidth: 360 }}>
      {/* Hidden date underneath */}
      <div
        className="rounded-2xl text-center py-10 px-6"
        style={{
          background: 'linear-gradient(135deg, #FFFDF8, #F5DDD6)',
          border: '1px solid rgba(201,169,110,0.3)',
          boxShadow: '0 8px 40px rgba(201,169,110,0.15)',
        }}
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: '#8B7D74' }}>
          Save the Date
        </p>
        <p className="font-serif text-6xl md:text-7xl font-light" style={{ color: '#3D3530' }}>14</p>
        <p className="font-script text-3xl mt-1" style={{ color: '#C9A96E' }}>September</p>
        <p className="font-serif text-4xl font-light" style={{ color: '#3D3530' }}>2026</p>
        {revealed && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-xs mt-4 tracking-wider"
            style={{ color: '#C9897A' }}
          >
            ✦ Mark your calendar ✦
          </motion.p>
        )}
      </div>

      {/* Scratch canvas overlay */}
      {!revealed && (
        <canvas
          ref={canvasRef}
          width={360}
          height={220}
          className="absolute inset-0 rounded-2xl"
          style={{ width: '100%', height: '100%', touchAction: 'none' }}
          onMouseDown={() => setIsScratching(true)}
          onMouseUp={() => setIsScratching(false)}
          onMouseLeave={() => setIsScratching(false)}
          onMouseMove={scratch}
          onTouchStart={(e) => { e.preventDefault(); setIsScratching(true); }}
          onTouchEnd={() => setIsScratching(false)}
          onTouchMove={(e) => { e.preventDefault(); scratch(e); }}
        />
      )}

      {/* Progress hint */}
      {!revealed && percent > 0 && percent < 60 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center font-sans text-xs mt-2"
          style={{ color: '#8B7D74' }}
        >
          Keep scratching... {Math.round(percent)}% revealed
        </motion.p>
      )}
    </div>
  );
}
