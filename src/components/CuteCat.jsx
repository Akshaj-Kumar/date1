import React from 'react';
import { motion } from 'framer-motion';

const HAPPY_HEARTS = [
  { x: 30, y: 80, size: 15, color: '#ef476f', delay: 0 },
  { x: 205, y: 66, size: 14, color: '#ff7597', delay: 0.35 },
  { x: 18, y: 145, size: 11, color: '#ff8fab', delay: 0.7 },
  { x: 218, y: 138, size: 12, color: '#e6395f', delay: 0.2 },
  { x: 54, y: 24, size: 12, color: '#ff7096', delay: 0.5 },
  { x: 182, y: 22, size: 11, color: '#ef476f', delay: 0.9 },
];

export default function CuteCat({ pose = 'envelope', className = '' }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 8 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <div className="animate-cat-bob relative">
        <svg
          viewBox="0 0 240 220"
          className="h-44 w-48 drop-shadow-[0_12px_18px_rgba(145,55,82,0.2)] sm:h-48 sm:w-52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Plush cream fur gradient */}
            <radialGradient id="catBodyGrad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fffbef" />
              <stop offset="55%" stopColor="#f9e9bd" />
              <stop offset="100%" stopColor="#ead094" />
            </radialGradient>

            <radialGradient id="catHeadGrad" cx="46%" cy="34%" r="64%">
              <stop offset="0%" stopColor="#fffdf4" />
              <stop offset="60%" stopColor="#faecc4" />
              <stop offset="100%" stopColor="#edd298" />
            </radialGradient>

            {/* Warm caramel tail tip */}
            <linearGradient id="tailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#eed297" />
              <stop offset="55%" stopColor="#f7e4b2" />
              <stop offset="78%" stopColor="#e59e62" />
              <stop offset="100%" stopColor="#d98345" />
            </linearGradient>

            {/* Soft pink inner ear */}
            <linearGradient id="innerEarGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#f9b5c5" />
              <stop offset="100%" stopColor="#f38fa8" />
            </linearGradient>

            {/* Airbrushed rosy cheek blush */}
            <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff7d99" stopOpacity="0.65" />
              <stop offset="65%" stopColor="#ff95ad" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ff95ad" stopOpacity="0" />
            </radialGradient>

            {/* Glossy 3D crimson heart */}
            <radialGradient id="redHeartGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ff6b85" />
              <stop offset="48%" stopColor="#e63557" />
              <stop offset="100%" stopColor="#b81b3b" />
            </radialGradient>

            {/* Envelope cream */}
            <linearGradient id="miniEnvGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fffcf7" />
              <stop offset="100%" stopColor="#efe4d7" />
            </linearGradient>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="120" cy="206" rx="56" ry="9" fill="rgba(160, 68, 96, 0.16)" />

          {/* Wagging tail */}
          <g className="animate-tail-wag">
            <path
              d="M164 176 C192 178, 212 158, 206 132 C202 117, 187 116, 184 128 C181 140, 186 156, 162 162 Z"
              fill="url(#tailGrad)"
              stroke="#dfbe83"
              strokeWidth="1.2"
            />
          </g>

          {/* Chubby torso */}
          <path
            d="M68 144 C64 178, 76 200, 120 200 C164 200, 176 178, 172 144 C169 124, 152 116, 120 116 C88 116, 71 124, 68 144 Z"
            fill="url(#catBodyGrad)"
          />

          {/* Little stubby feet */}
          <ellipse cx="89" cy="197" rx="16" ry="10" fill="#f7e5b4" />
          <ellipse cx="151" cy="197" rx="16" ry="10" fill="#f7e5b4" />
          <ellipse cx="89" cy="198" rx="10" ry="5" fill="#f2d699" opacity="0.5" />
          <ellipse cx="151" cy="198" rx="10" ry="5" fill="#f2d699" opacity="0.5" />

          {/* Left ear */}
          <path
            d="M61 68 C53 38, 63 22, 82 32 C94 38, 100 47, 102 53 Z"
            fill="url(#catHeadGrad)"
          />
          <path
            d="M66 61 C62 42, 68 33, 80 39 C87 43, 92 48, 94 52 Z"
            fill="url(#innerEarGrad)"
          />

          {/* Right ear */}
          <path
            d="M179 68 C187 38, 177 22, 158 32 C146 38, 140 47, 138 53 Z"
            fill="url(#catHeadGrad)"
          />
          <path
            d="M174 61 C178 42, 172 33, 160 39 C153 43, 148 48, 146 52 Z"
            fill="url(#innerEarGrad)"
          />

          {/* Fluffy chubby head */}
          <path
            d="M52 88 C52 54, 82 42, 120 42 C158 42, 188 54, 188 88 C191 114, 174 134, 120 134 C66 134, 49 114, 52 88 Z"
            fill="url(#catHeadGrad)"
          />

          {/* Subtle forehead warmth highlight */}
          <ellipse cx="120" cy="62" rx="34" ry="14" fill="#ffffff" opacity="0.35" />

          {/* Cheek blush */}
          <ellipse cx="74" cy="102" rx="15" ry="10" fill="url(#blushGrad)" />
          <ellipse cx="166" cy="102" rx="15" ry="10" fill="url(#blushGrad)" />

          {/* Eyes + Mouth per pose */}
          {pose === 'happy' ? (
            <>
              {/* Curved joyful ^ ^ eyes */}
              <path
                d="M78 90 C82 80, 95 80, 99 90"
                stroke="#331d22"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M141 90 C145 80, 158 80, 162 90"
                stroke="#331d22"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              {/* Tiny pink nose */}
              <ellipse cx="120" cy="96" rx="4" ry="2.8" fill="#e57c94" />
              {/* Happy open mouth */}
              <path
                d="M111 101 Q115.5 106 120 101 Q124.5 106 129 101"
                stroke="#3a2026"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M114 103 C114 113, 126 113, 126 103 Z"
                fill="#f26b8a"
              />
            </>
          ) : (
            <>
              {/* Glossy blinking round eyes */}
              <g className="animate-cat-blink">
                <ellipse cx="88" cy="87" rx="9.5" ry="11" fill="#2b171c" />
                <circle cx="84.5" cy="82.5" r="3.4" fill="#ffffff" />
                <circle cx="91.5" cy="90.5" r="1.5" fill="#ffffff" opacity="0.85" />

                <ellipse cx="152" cy="87" rx="9.5" ry="11" fill="#2b171c" />
                <circle cx="148.5" cy="82.5" r="3.4" fill="#ffffff" />
                <circle cx="155.5" cy="90.5" r="1.5" fill="#ffffff" opacity="0.85" />
              </g>
              {/* Cute tiny pink nose */}
              <ellipse cx="120" cy="95" rx="3.8" ry="2.6" fill="#e67e95" />
              {/* Cute :3 cat mouth */}
              <path
                d="M111 99.5 Q115.5 105 120 99.5 Q124.5 105 129 99.5"
                stroke="#3b2228"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
            </>
          )}

          {/* Pose-specific arms & props */}
          {pose === 'envelope' && (
            <g>
              {/* Envelope held in paws */}
              <rect
                x="82"
                y="129"
                width="76"
                height="50"
                rx="6"
                fill="url(#miniEnvGrad)"
                stroke="#e2d1bf"
                strokeWidth="1.5"
              />
              <path
                d="M83 131 L120 157 L157 131"
                stroke="#d8c3ae"
                strokeWidth="1.6"
                fill="#f8efe5"
              />
              {/* Red heart seal on mini envelope */}
              <path
                d="M120 161.5 C120 161.5, 112 155.5, 112 150.5 C112 147.8, 114.2 146, 116.5 146 C118.2 146, 119.4 147, 120 148.1 C120.6 147, 121.8 146, 123.5 146 C125.8 146, 128 147.8, 128 150.5 C128 155.5, 120 161.5, 120 161.5 Z"
                fill="#e23b59"
              />
              {/* Left & right little paws gripping the sides */}
              <ellipse
                cx="79"
                cy="153"
                rx="11"
                ry="8.5"
                transform="rotate(-14 79 153)"
                fill="#fff6da"
                stroke="#e8cc92"
                strokeWidth="1.2"
              />
              <ellipse
                cx="161"
                cy="153"
                rx="11"
                ry="8.5"
                transform="rotate(14 161 153)"
                fill="#fff6da"
                stroke="#e8cc92"
                strokeWidth="1.2"
              />
            </g>
          )}

          {pose === 'happy' && (
            <g>
              {/* Raised paws by cheeks */}
              <ellipse
                cx="76"
                cy="132"
                rx="11.5"
                ry="13"
                transform="rotate(-18 76 132)"
                fill="#fff7dd"
                stroke="#e6c88d"
                strokeWidth="1.2"
              />
              <ellipse
                cx="164"
                cy="132"
                rx="11.5"
                ry="13"
                transform="rotate(18 164 132)"
                fill="#fff7dd"
                stroke="#e6c88d"
                strokeWidth="1.2"
              />
              {/* Tiny paw pads */}
              <circle cx="75" cy="129" r="3" fill="#f7b3c4" opacity="0.7" />
              <circle cx="165" cy="129" r="3" fill="#f7b3c4" opacity="0.7" />
            </g>
          )}

          {pose === 'heart' && (
            <g>
              {/* Big glossy 3D red heart */}
              <path
                d="M120 186 C120 186, 78 160, 78 134 C78 119, 89 110, 102 110 C111 110, 117 115, 120 121 C123 115, 129 110, 138 110 C151 110, 162 119, 162 134 C162 160, 120 186, 120 186 Z"
                fill="url(#redHeartGrad)"
              />
              {/* Glossy heart highlight */}
              <ellipse
                cx="97"
                cy="126"
                rx="8"
                ry="4.5"
                transform="rotate(-30 97 126)"
                fill="#ffffff"
                opacity="0.4"
              />
              {/* Paws hugging heart */}
              <ellipse
                cx="81"
                cy="148"
                rx="11.5"
                ry="9"
                transform="rotate(20 81 148)"
                fill="#fff7dd"
                stroke="#e6c88d"
                strokeWidth="1.2"
              />
              <ellipse
                cx="159"
                cy="148"
                rx="11.5"
                ry="9"
                transform="rotate(-20 159 148)"
                fill="#fff7dd"
                stroke="#e6c88d"
                strokeWidth="1.2"
              />
            </g>
          )}
        </svg>

        {/* Animated floating hearts around cat in happy pose */}
        {pose === 'happy' &&
          HAPPY_HEARTS.map((h, i) => (
            <motion.svg
              key={i}
              width={h.size}
              height={h.size}
              viewBox="0 0 24 24"
              fill={h.color}
              className="pointer-events-none absolute"
              style={{ left: h.x, top: h.y }}
              initial={{ opacity: 0, scale: 0.4, y: 6 }}
              animate={{
                opacity: [0, 1, 0.9, 0],
                scale: [0.5, 1.15, 1, 0.8],
                y: [8, -14, -26],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: h.delay,
                ease: 'easeOut',
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </motion.svg>
          ))}
      </div>
    </motion.div>
  );
}
