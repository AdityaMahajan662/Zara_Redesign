import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const springConfig = { damping: 22, stiffness: 260, mass: 0.4 };

const CursorFollower = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const move = ({ clientX, clientY }) => {
      cursorX.set(clientX);
      cursorY.set(clientY);
    };

    window.addEventListener('mousemove', move);

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block">
      <motion.div
        className="absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(240,213,180,0.35)_45%,rgba(12,12,18,0)_80%)] shadow-[0_0_35px_rgba(240,213,180,0.3)] mix-blend-screen"
        style={{ x: smoothX, y: smoothY }}
      />
      <motion.div
        className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-[radial-gradient(circle,rgba(253,246,236,0.9)_0%,rgba(77,68,58,0.35)_60%,rgba(12,12,18,0)_90%)] mix-blend-difference"
        style={{ x: smoothX, y: smoothY }}
      />
      <motion.div
        className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0d5b4] shadow-[0_0_18px_rgba(240,213,180,0.5)] mix-blend-difference"
        style={{ x: smoothX, y: smoothY }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default CursorFollower;

