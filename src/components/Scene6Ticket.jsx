import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import { ACTIVITIES } from './ActivityIllustrations';

function formatTicketDate(date) {
  if (!date) return 'WED, AUG 19';
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  return `${weekday}, ${month} ${day}`;
}

// Deterministic crisp barcode bars
const BAR_WIDTHS = [
  3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 1, 4, 2, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2,
];

export default function Scene6Ticket({
  toName = 'Mia',
  fromName = 'Alex',
  selectedDate,
  selectedTime,
  selectedActivities,
  onReplay,
}) {
  const [printed, setPrinted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPrinted(true);
      confetti({
        particleCount: 45,
        spread: 68,
        origin: { y: 0.72 },
        colors: ['#ff4d79', '#ff85a2', '#ffd6e0', '#ffffff'],
      });
    }, 1350);
    return () => clearTimeout(timer);
  }, []);

  const chosenActivities = ACTIVITIES.filter((a) => selectedActivities.includes(a.id));
  const serialCode = selectedDate
    ? `000${String(selectedDate.getDate()).padStart(2, '0')}${String(
        selectedDate.getMonth() + 1
      ).padStart(2, '0')} · ${selectedDate.getFullYear()}`
    : '00001908 · 082026';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative flex h-full w-full flex-col items-center justify-between px-5 py-6 select-none"
    >
      {/* Top Printer Slot + Extruding Ticket */}
      <div className="relative mt-2 flex w-full max-w-[338px] flex-col items-center">
        {/* Sleek dark printer slot */}
        <div className="relative z-20 h-3.5 w-[94%] rounded-full bg-gradient-to-b from-[#2f2328] via-[#171113] to-[#271d21] shadow-[0_4px_12px_rgba(40,15,24,0.45)]" />

        {/* Clipping viewport right below the slot */}
        <div className="relative z-10 -mt-1.5 w-[90%] overflow-hidden pt-1 pb-4">
          <motion.div
            initial={{ y: '-105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="paper-surface relative w-full rounded-b-2xl rounded-t-sm border border-[#eadbd0] px-5 pt-5 pb-5 shadow-[0_18px_36px_-10px_rgba(120,40,68,0.34)]"
          >
            {/* Ticket Top Meta Row */}
            <div className="flex items-center justify-between text-[8.5px] font-semibold tracking-[0.14em] text-[#9b7e86] uppercase">
              <span className="flex items-center gap-1">
                <span className="text-[#e2496d]">♥</span>
                {fromName.toUpperCase()} INVITES YOU
              </span>
              <span className="font-mono text-[8.5px]">NO. 041114</span>
            </div>

            <div className="my-2.5 h-[1px] w-full bg-[#e6d7cd]" />

            {/* Ticket Main Title */}
            <div className="text-center">
              <p className="text-[8px] font-semibold tracking-[0.22em] text-[#9f828a] uppercase">
                INVITATION · ONE EVENING
              </p>
              <h2 className="mt-1 font-serif text-[30px] leading-none text-[#2a171f]">
                <span className="italic font-medium">Date </span>
                <span className="font-bold">ticket</span>
              </h2>
              <p className="mt-1.5 text-[8px] font-semibold tracking-[0.22em] text-[#9f828a] uppercase">
                ADMIT TWO
              </p>
            </div>

            {/* Date & Time Row */}
            <div className="mt-4 grid grid-cols-2 border-y border-[#ebe0d7] py-2.5 text-center">
              <div className="border-r border-[#ebe0d7] pr-2">
                <div className="text-[7.5px] font-semibold tracking-[0.16em] text-[#a48890] uppercase">
                  DATE
                </div>
                <div className="mt-0.5 text-[12px] font-bold tracking-wide text-[#2a171f]">
                  {formatTicketDate(selectedDate)}
                </div>
              </div>
              <div className="pl-2">
                <div className="text-[7.5px] font-semibold tracking-[0.16em] text-[#a48890] uppercase">
                  TIME
                </div>
                <div className="mt-0.5 text-[12px] font-bold tracking-wide text-[#2a171f]">
                  {selectedTime || '8:00 PM'}
                </div>
              </div>
            </div>

            {/* Tonight's Plan Pills */}
            <div className="mt-3 text-center">
              <div className="text-[7.5px] font-semibold tracking-[0.16em] text-[#a48890] uppercase">
                TONIGHT&apos;S PLAN
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                {chosenActivities.map((act) => (
                  <span
                    key={act.id}
                    className="inline-flex items-center gap-1 rounded-full border border-[#eddce2] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#472934] shadow-[0_2px_6px_rgba(140,60,80,0.08)]"
                  >
                    <span className="text-[11px]">{act.emoji}</span>
                    {act.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Fine print */}
            <p className="mt-3.5 text-center text-[6.8px] font-medium tracking-[0.13em] text-[#b49aa2] uppercase">
              VALID FOR ONE EVENING · NON-TRANSFERABLE · EXPIRES NEVER
            </p>

            {/* Perforated Line + Semicircular Side Notches */}
            <div className="relative my-3.5 flex items-center">
              <span className=" -ml-8 h-5 w-5 rounded-full bg-[#efaec0] shadow-inner" />
              <div className="flex-1 border-t-2 border-dashed border-[#e1d0c6]" />
              <span className=" -mr-8 h-5 w-5 rounded-full bg-[#efaec0] shadow-inner" />
            </div>

            {/* Barcode + Pink Heart Stamp */}
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex h-8 flex-1 items-stretch justify-between gap-[1.5px]">
                {BAR_WIDTHS.map((w, i) => (
                  <div
                    key={i}
                    className="bg-[#342028] rounded-[0.5px]"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e44675] text-white shadow-sm">
                <span className="text-[12px]">♥</span>
              </div>
            </div>

            <div className="mt-1.5 flex items-center justify-between font-mono text-[7.5px] tracking-widest text-[#b298a0]">
              <span>{serialCode}</span>
              <span>LOVE-EXPRESS</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Official Confirmation Message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={printed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.45 }}
        className="text-center pb-2"
      >
        <h3 className="font-script text-[26px] font-bold leading-tight text-[#2c1821]">
          {toName}, it&apos;s official, we have a date!
        </h3>
        <p className="mt-0.5 font-serif text-[13px] italic text-[#7a4b5b]">
          Your ticket&apos;s right here, I&apos;ve got the rest
        </p>

        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1 rounded-full bg-white/55 px-3 py-1 text-[11px] font-semibold text-[#6e3a4c] backdrop-blur-sm transition hover:bg-white/80"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
          </button>
          <button
            type="button"
            onClick={() =>
              confetti({
                particleCount: 40,
                spread: 60,
                origin: { y: 0.7 },
                colors: ['#ff4d79', '#ff85a2', '#ffd6e0', '#ffffff'],
              })
            }
            className="inline-flex items-center gap-1 rounded-full bg-white/55 px-3 py-1 text-[11px] font-semibold text-[#6e3a4c] backdrop-blur-sm transition hover:bg-white/80"
          >
            <Sparkles className="h-3 w-3" />
            Celebrate
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
