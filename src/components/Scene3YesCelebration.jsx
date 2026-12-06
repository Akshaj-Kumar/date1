import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import CuteCat from './CuteCat';
import { soundEngine } from '../utils/soundEngine';

export default function Scene3YesCelebration({ toName = 'Mia', onContinue }) {
  useEffect(() => {
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.52 },
      colors: ['#ff4d79', '#ff85a2', '#ffd6e0', '#fff0f3', '#ffc2d1'],
    });
  }, []);

  const handleNext = () => {
    soundEngine.playSoftClick();
    onContinue();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative flex h-full w-full flex-col items-center justify-center px-6 py-8 select-none"
    >
      <CuteCat pose="happy" className="-mb-2 z-10" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="mt-2 w-full max-w-[330px] rounded-2xl border border-white/80 bg-[#fff8fa] px-6 py-6 text-center shadow-[0_14px_30px_-10px_rgba(140,42,74,0.22)]"
      >
        <h2 className="font-serif text-[21px] font-bold leading-snug text-[#2c1821]">
          {toName}, wait, did you actually just say yes?
        </h2>
        <p className="mt-2 font-serif text-[13.5px] italic text-[#8d6473]">
          I really thought you&apos;d say no
        </p>
      </motion.div>

      <motion.button
        type="button"
        onClick={handleNext}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="btn-shimmer relative mt-5 w-full max-w-[330px] overflow-hidden rounded-full bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] py-3.5 text-[15px] font-bold text-white shadow-[0_12px_24px_-6px_rgba(212,45,94,0.55)]"
      >
        Yes, yes, YES 🙌
      </motion.button>
    </motion.div>
  );
}
