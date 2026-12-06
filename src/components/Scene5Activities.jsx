import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ACTIVITIES, ActivityIllustration } from './ActivityIllustrations';
import { soundEngine } from '../utils/soundEngine';

export default function Scene5Activities({
  toName = 'Mia',
  selectedActivities,
  onToggleActivity,
  onNext,
}) {
  const ready = selectedActivities.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="relative flex h-full w-full flex-col items-center justify-between px-5 py-6 select-none"
    >
      {/* Header */}
      <div className="text-center pt-1">
        <h2 className="font-serif text-[21px] font-bold text-[#2c1821]">
          {toName}, what should we do?
        </h2>
        <p className="mt-0.5 font-serif text-[13px] italic text-[#7e5463]">
          Pick whatever you feel like doing.
        </p>
      </div>

      {/* 2x3 Activity Cards Grid */}
      <div className="my-3 grid w-full max-w-[334px] grid-cols-2 gap-3">
        {ACTIVITIES.map((act, idx) => {
          const isSelected = selectedActivities.includes(act.id);
          return (
            <motion.button
              key={act.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                soundEngine.playSoftClick();
                onToggleActivity(act.id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-3 py-3 transition-all ${
                isSelected
                  ? 'border-[#e44675] bg-[#fff5f8] shadow-[0_10px_20px_-8px_rgba(217,56,106,0.35)]'
                  : 'border-white/75 bg-[#fff8fa]/90 shadow-[0_8px_16px_-8px_rgba(140,42,74,0.16)] hover:border-[#f0b4c6]'
              }`}
            >
              {/* Checkmark badge */}
              {isSelected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#e44675] text-white shadow-sm"
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </motion.span>
              )}

              <ActivityIllustration id={act.id} />

              <span className="mt-1 text-[12px] font-semibold text-[#472934]">
                {act.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Next CTA */}
      <motion.button
        type="button"
        disabled={!ready}
        onClick={() => {
          if (!ready) return;
          soundEngine.playTicketPrint();
          onNext();
        }}
        whileHover={ready ? { scale: 1.02 } : {}}
        whileTap={ready ? { scale: 0.97 } : {}}
        className={`w-full max-w-[334px] rounded-full py-3.5 text-[15px] font-bold transition-all ${
          ready
            ? 'btn-shimmer relative overflow-hidden bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] text-white shadow-[0_12px_24px_-6px_rgba(212,45,94,0.5)] cursor-pointer'
            : 'bg-[#e6c4cf]/70 text-white/80 cursor-not-allowed'
        }`}
      >
        Next
      </motion.button>
    </motion.div>
  );
}
