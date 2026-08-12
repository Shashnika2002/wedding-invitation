import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function AudioPlayer({ audioRef, shouldPlay }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (shouldPlay && audioRef.current) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => { });
    }
  }, [shouldPlay]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => { });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed top-5 right-5 z-50 flex items-center gap-2"
    >
      <audio ref={audioRef} loop preload="none">
        {/* Royalty-free romantic audio fallback using a gentle sine wave via Web Audio API */}
        <source src="./../../music.mp3" type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={togglePlay}
        className="audio-btn w-10 h-10 rounded-full flex items-center justify-center"
        whileTap={{ scale: 0.9 }}
        title={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? (
          <Pause size={15} style={{ color: '#C9A96E' }} />
        ) : (
          <Play size={15} style={{ color: '#C9A96E' }} />
        )}
      </motion.button>

      <motion.button
        onClick={toggleMute}
        className="audio-btn w-10 h-10 rounded-full flex items-center justify-center"
        whileTap={{ scale: 0.9 }}
        title={muted ? 'Unmute' : 'Mute'}
      >
        {muted ? (
          <VolumeX size={15} style={{ color: '#C9897A' }} />
        ) : (
          <Volume2 size={15} style={{ color: '#C9A96E' }} />
        )}
      </motion.button>

      {/* Animated sound wave when playing */}
      {playing && !muted && (
        <div className="flex items-center gap-0.5 ml-1">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-0.5 rounded-full"
              style={{ background: '#C9A96E' }}
              animate={{ height: [4, 12 + i * 3, 4] }}
              transition={{
                duration: 0.6 + i * 0.1,
                repeat: Infinity,
                delay: i * 0.12,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
