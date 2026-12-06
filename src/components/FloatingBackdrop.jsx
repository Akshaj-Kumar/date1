import React from 'react';

const FLOATING_HEARTS = [
  { left: '8%', top: '78%', size: 12, dur: '7.5s', delay: '0s', opacity: 0.28 },
  { left: '19%', top: '34%', size: 9, dur: '8.8s', delay: '1.4s', opacity: 0.22 },
  { left: '84%', top: '24%', size: 11, dur: '6.8s', delay: '0.7s', opacity: 0.26 },
  { left: '89%', top: '74%', size: 14, dur: '9.2s', delay: '2.2s', opacity: 0.24 },
  { left: '28%', top: '86%', size: 10, dur: '7.9s', delay: '3.1s', opacity: 0.2 },
  { left: '72%', top: '88%', size: 9, dur: '8.4s', delay: '1.1s', opacity: 0.25 },
  { left: '12%', top: '16%', size: 10, dur: '9.5s', delay: '2.8s', opacity: 0.18 },
  { left: '62%', top: '14%', size: 8, dur: '7.2s', delay: '0.3s', opacity: 0.2 },
];

export default function FloatingBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {/* Soft top-center ambient glow */}
      <div
        className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ffeaf0 0%, rgba(255,234,240,0) 72%)' }}
      />
      {/* Subtle bottom vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(190, 88, 120, 0.22) 100%)',
        }}
      />
      {/* Floating tiny translucent hearts & sparkles */}
      {FLOATING_HEARTS.map((h, idx) => (
        <div
          key={idx}
          className="animate-float-heart absolute"
          style={{
            left: h.left,
            top: h.top,
            '--dur': h.dur,
            '--delay': h.delay,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="rgba(255, 255, 255, 0.72)"
            style={{ opacity: h.opacity }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
