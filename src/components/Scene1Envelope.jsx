import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { soundEngine } from '../utils/soundEngine';

export default function Scene1Envelope({ toName = 'Mia', onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    soundEngine.playSealPop();
    setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -12 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative flex h-full w-full flex-col items-center justify-between px-6 py-9 select-none"
    >
      {/* Top subtle caption */}
      <motion.p
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 0.55, y: 0 }}
        transition={{ delay: 0.15 }}
        className="text-[10px] font-semibold tracking-[0.26em] text-[#7a4557] uppercase"
      >
        A LETTER FOR YOU
      </motion.p>

      {/* Center Envelope */}
      <div className="relative flex w-full max-w-[330px] flex-col items-center">
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={!opening ? { scale: 1.02, y: -3 } : {}}
          whileTap={!opening ? { scale: 0.985 } : {}}
          className="group relative w-full cursor-pointer focus:outline-none"
          style={{ perspective: '1100px' }}
          aria-label="Tap to open envelope"
        >
          {/* Envelope outer shadow */}
          <div className="relative h-[218px] w-full rounded-xl shadow-[0_22px_42px_-12px_rgba(116,42,66,0.34)]">
            {/* Back / interior of envelope */}
            <div className="absolute inset-0 rounded-xl bg-[#efe5d8] border border-[#e3d4c3]" />

            {/* Rising lined letter card with hearts (visible as flap opens) */}
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={
                opening
                  ? { y: -62, opacity: 1 }
                  : { y: 16, opacity: 0 }
              }
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-2 bottom-4 z-10 overflow-hidden rounded-lg border border-[#ead9cc] bg-[#fffdf9] px-5 py-4 shadow-md"
            >
              {/* Lined letter lines */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#e25577]">♥</span>
                  <div className="h-[1px] flex-1 mx-2 bg-[#eadcd5]" />
                  <span className="text-[10px] text-[#e25577]/70">♥</span>
                </div>
                <div className="h-[1px] w-full bg-[#eadcd5]" />
                <div className="flex items-center gap-2">
                  <div className="h-[1px] flex-1 bg-[#eadcd5]" />
                  <span className="text-[11px] text-[#ec6c8a]">♥</span>
                  <div className="h-[1px] w-12 bg-[#eadcd5]" />
                </div>
                <div className="h-[1px] w-full bg-[#eadcd5]" />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#e25577]/70">♥</span>
                  <div className="h-[1px] flex-1 mx-2 bg-[#eadcd5]" />
                </div>
                <div className="h-[1px] w-full bg-[#eadcd5]" />
              </div>
            </motion.div>

            {/* Front pocket of envelope */}
            <div className="paper-surface absolute inset-0 z-20 overflow-hidden rounded-xl border border-[#e7d9ca]">
              {/* Diagonal pocket fold shading */}
              <svg
                viewBox="0 0 330 218"
                className="absolute inset-0 h-full w-full pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 0 L165 112 L330 0 L330 218 L0 218 Z"
                  fill="#fbf6f0"
                />
                <path
                  d="M0 218 L128 118 L202 118 L330 218 Z"
                  fill="#f5ede3"
                  opacity="0.7"
                />
                <path
                  d="M0 0 L165 112 L330 0"
                  stroke="#e3d2c1"
                  strokeWidth="1.2"
                  fill="none"
                />
                <path
                  d="M0 218 L135 114 M330 218 L195 114"
                  stroke="#eadccf"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>

              {/* Top tiny label */}
              <div className="relative z-10 pt-3 text-center">
                <span className="text-[8.5px] font-semibold tracking-[0.26em] text-[#9b8085] uppercase">
                  BY HAND ONLY
                </span>
              </div>

              {/* Bottom-left recipient */}
              <div className="absolute bottom-4 left-5 z-10 text-left">
                <div className="text-[8.5px] font-semibold tracking-[0.2em] text-[#9e7d83] uppercase">
                  TO
                </div>
                <div className="font-script text-[30px] leading-none font-bold text-[#3d232b] -mt-0.5">
                  {toName}
                </div>
              </div>

              {/* Bottom-right postage stamp & postmark */}
              <div className="absolute right-4 bottom-3.5 z-10 flex items-center">
                {/* Wavy cancellation lines */}
                <svg
                  width="54"
                  height="38"
                  viewBox="0 0 54 38"
                  className="-mr-4 opacity-55"
                  fill="none"
                >
                  <path
                    d="M2 10 Q10 6 18 10 T34 10 T50 10"
                    stroke="#8b6e76"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M4 18 Q12 14 20 18 T36 18 T52 18"
                    stroke="#8b6e76"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M2 26 Q10 22 18 26 T34 26 T50 26"
                    stroke="#8b6e76"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="40"
                    cy="19"
                    r="13"
                    stroke="#8b6e76"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                </svg>

                {/* Scalloped cute stamp */}
                <div className="relative flex h-12 w-10 items-center justify-center rounded-[3px] border border-dashed border-[#dcc4be] bg-[#fffaf4] p-1 shadow-sm">
                  <div className="flex h-full w-full items-center justify-center rounded-[2px] bg-[#fdebf0]">
                    {/* Cute yellow chick/duckling stamp */}
                    <svg viewBox="0 0 32 32" className="h-7 w-7">
                      <circle cx="16" cy="18" r="8.5" fill="#ffd966" />
                      <circle cx="16" cy="12" r="6.5" fill="#ffe17d" />
                      <circle cx="13.5" cy="11.5" r="1.1" fill="#3a2326" />
                      <circle cx="18.5" cy="11.5" r="1.1" fill="#3a2326" />
                      <polygon points="15,13 17,13 16,15" fill="#f28c38" />
                      <path
                        d="M23 8 C23 8, 20.5 6.3, 20.5 4.8 C20.5 3.9, 21.2 3.3, 22 3.3 C22.5 3.3, 22.8 3.6, 23 4 C23.2 3.6, 23.5 3.3, 24 3.3 C24.8 3.3, 25.5 3.9, 25.5 4.8 C25.5 6.3, 23 8, 23 8 Z"
                        fill="#e84a6f"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Triangular Top Flap (flips open!) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={opening ? { rotateX: 175, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[126px]"
            >
              <svg viewBox="0 0 330 126" className="h-full w-full drop-shadow-[0_4px_8px_rgba(120,55,75,0.12)]" preserveAspectRatio="none">
                <path
                  d="M2 1 L328 1 L165 118 Z"
                  fill="#fcf7f1"
                  stroke="#e3d3c2"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Red Heart Wax Seal */}
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={
                opening
                  ? { scale: 1.35, opacity: 0, y: -16 }
                  : { scale: [1, 1.06, 1], opacity: 1 }
              }
              transition={
                opening
                  ? { duration: 0.3 }
                  : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute left-1/2 top-[112px] z-40 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f24c68] via-[#d92647] to-[#a61430] shadow-[0_6px_14px_rgba(165,24,52,0.45),inset_0_2px_4px_rgba(255,200,210,0.5)]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff9eb0]/40 bg-[#cf2243]/60">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#ffccd6] drop-shadow-sm">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.button>
      </div>

      {/* Bottom tap hint */}
      <motion.p
        animate={{ opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="font-serif text-sm italic text-[#7a4557]"
      >
        Tap to open
      </motion.p>
    </motion.div>
  );
}
