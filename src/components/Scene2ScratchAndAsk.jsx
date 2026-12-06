import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import CuteCat from './CuteCat';
import { soundEngine } from '../utils/soundEngine';

const NO_STAGES = [
  { label: 'No', x: 0, y: 0, scale: 1 },
  { label: 'Really?', x: 26, y: -158, scale: 0.84 },
  { label: 'Think again?', x: -78, y: -148, scale: 0.78 },
  { label: 'Last chance', x: -58, y: -164, scale: 0.72 },
];

export default function Scene2ScratchAndAsk({ toName = 'Mia', onYes }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const moveCounterRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [scratchStarted, setScratchStarted] = useState(false);
  const [noStage, setNoStage] = useState(0);
  const [sparks, setSparks] = useState([]);

  // Paint the metallic pink scratch foil onto the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || revealed) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(115, Math.round(rect.height));

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Rich rose-pink metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f36d95');
    grad.addColorStop(0.45, '#e24675');
    grad.addColorStop(1, '#d43564');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft glossy diagonal sheen
    const sheen = ctx.createLinearGradient(0, 0, w * 0.7, h);
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.03)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.16)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Subtle scattered hearts and sparkles on foil
    ctx.fillStyle = 'rgba(255, 220, 232, 0.28)';
    const sparkles = [
      [34, 28, 3],
      [78, 86, 2.5],
      [w - 48, 30, 3],
      [w - 72, h - 28, 2.5],
      [w * 0.28, 22, 2],
      [w * 0.72, h - 22, 2],
      [52, h - 24, 2.2],
    ];
    sparkles.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cute soft hearts on bottom corners
    ctx.fillStyle = 'rgba(255, 190, 210, 0.25)';
    ctx.beginPath();
    ctx.arc(36, h - 18, 18, 0, Math.PI * 2);
    ctx.fill();

    // Handwritten "Scratch me" prompt
    ctx.fillStyle = 'rgba(255, 250, 252, 0.92)';
    ctx.font = '600 22px "Caveat", "Dancing Script", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch me', w / 2, h / 2 + 2);
  }, [revealed]);

  const checkScratchProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const { width, height } = canvas;
    const step = 12;
    const imgData = ctx.getImageData(0, 0, width, height).data;
    let total = 0;
    let cleared = 0;
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4 + 3;
        total++;
        if (imgData[idx] < 40) cleared++;
      }
    }
    if (total > 0 && cleared / total >= 0.43) {
      completeReveal();
    }
  };

  const completeReveal = () => {
    if (revealed) return;
    setRevealed(true);
    soundEngine.playRevealChime();
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.62 },
      colors: ['#ff4d79', '#ff85a2', '#ffd6e0', '#ffffff'],
      scalar: 0.75,
    });
  };

  const eraseAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    const dpr = canvas.width / rect.width;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x - 0.5, y - 0.5);
    }
    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPointRef.current = { x, y };
    soundEngine.playScratchTick();

    // Spawn tiny sparkle particle
    if (moveCounterRef.current % 3 === 0) {
      const id = `${Date.now()}-${Math.random()}`;
      setSparks((prev) => [...prev.slice(-8), { id, x, y }]);
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, 450);
    }

    moveCounterRef.current += 1;
    if (moveCounterRef.current % 6 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    setScratchStarted(true);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleNoClick = () => {
    soundEngine.playNoBoing();
    setNoStage((prev) => Math.min(prev + 1, 4));
  };

  const handleYesClick = () => {
    soundEngine.playYesCelebration();
    onYes();
  };

  const currentNo = NO_STAGES[noStage];
  const yesGrowClass =
    noStage === 0
      ? 'flex-1'
      : noStage === 1
      ? 'w-[74%]'
      : noStage === 2
      ? 'w-[86%]'
      : 'w-full';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="relative flex h-full w-full flex-col items-center justify-center px-6 py-7 select-none"
    >
      {/* Cute Cat */}
      <CuteCat pose="envelope" className="-mb-2 z-10" />

      {/* Question Card + Scratch Foil */}
      <div
        ref={containerRef}
        className="relative mt-2 w-full max-w-[330px] overflow-hidden rounded-2xl bg-[#fff8fa] px-6 py-6 text-center shadow-[0_14px_30px_-10px_rgba(140,42,74,0.22)] border border-white/80"
      >
        {/* Revealed question underneath */}
        <div className="relative z-0 flex flex-col items-center justify-center">
          <p className="font-serif text-[13px] italic text-[#8d6473]">
            There&apos;s something I want to ask...
          </p>
          <h2 className="mt-1.5 font-serif text-[21px] font-bold leading-snug text-[#2c1821]">
            {toName}, want to go on a date with me?
          </h2>
        </div>

        {/* Scratchable pink foil overlay */}
        <AnimatePresence>
          {!revealed && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 z-20 touch-none"
            >
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="h-full w-full cursor-grab active:cursor-grabbing rounded-2xl"
              />
              {/* Sparkle particles */}
              {sparks.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 1, scale: 0.6, x: s.x, y: s.y }}
                  animate={{
                    opacity: 0,
                    scale: 1.4,
                    x: s.x + (Math.random() - 0.5) * 24,
                    y: s.y - 16,
                  }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute top-0 left-0 text-xs text-white drop-shadow"
                >
                  ✦
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle tap-to-reveal fallback once user starts scratching */}
      {!revealed && scratchStarted && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          onClick={completeReveal}
          className="mt-3 text-[11px] font-medium text-[#7a4557] underline underline-offset-2 hover:opacity-100"
        >
          Tap to finish revealing
        </motion.button>
      )}

      {/* Yes / Playful No Buttons */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.35 }}
            className="relative mt-5 flex w-full max-w-[330px] items-center justify-center gap-3"
          >
            <motion.button
              type="button"
              layout
              onClick={handleYesClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className={`btn-shimmer relative overflow-hidden rounded-full bg-gradient-to-b from-[#ea4f7d] to-[#d42d5e] py-3.5 text-[15px] font-bold text-white shadow-[0_10px_22px_-6px_rgba(212,45,94,0.55)] ${yesGrowClass}`}
            >
              Yes
            </motion.button>

            {noStage < 4 && (
              <motion.button
                type="button"
                onClick={handleNoClick}
                animate={{
                  x: currentNo.x,
                  y: currentNo.y,
                  scale: currentNo.scale,
                }}
                whileHover={{ scale: currentNo.scale * 1.05 }}
                whileTap={{ scale: currentNo.scale * 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className={`${
                  noStage === 0 ? 'flex-1 py-3.5 text-[15px]' : 'absolute z-30 px-4 py-2 text-[13px]'
                } rounded-full bg-[#e9d7dd]/95 font-semibold text-[#5a3b47] shadow-[0_6px_14px_rgba(120,55,75,0.18)] backdrop-blur-sm border border-white/60 whitespace-nowrap`}
              >
                {currentNo.label}
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
