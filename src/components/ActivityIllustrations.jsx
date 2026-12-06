import React from 'react';

export const ACTIVITIES = [
  { id: 'movie', label: 'Movie', emoji: '🍿' },
  { id: 'park', label: 'Park', emoji: '🌳' },
  { id: 'coffee', label: 'Coffee shop', emoji: '☕' },
  { id: 'restaurant', label: 'Restaurant', emoji: '🍽️' },
  { id: 'bowling', label: 'Bowling', emoji: '🎳' },
  { id: 'picnic', label: 'Picnic', emoji: '🧺' },
];

export function ActivityIllustration({ id }) {
  switch (id) {
    case 'movie':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(140,40,70,0.16)]">
          <defs>
            <radialGradient id="popGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fffbe6" />
              <stop offset="65%" stopColor="#ffe17d" />
              <stop offset="100%" stopColor="#f0b63e" />
            </radialGradient>
            <linearGradient id="bucketRed" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f2506d" />
              <stop offset="100%" stopColor="#c92948" />
            </linearGradient>
          </defs>
          {/* Popcorn puffs */}
          <circle cx="33" cy="34" r="10" fill="url(#popGrad)" />
          <circle cx="48" cy="27" r="12" fill="url(#popGrad)" />
          <circle cx="64" cy="33" r="10.5" fill="url(#popGrad)" />
          <circle cx="40" cy="40" r="10" fill="url(#popGrad)" />
          <circle cx="57" cy="40" r="10" fill="url(#popGrad)" />
          <circle cx="29" cy="43" r="7.5" fill="url(#popGrad)" />
          <circle cx="70" cy="43" r="7.5" fill="url(#popGrad)" />
          {/* Striped bucket */}
          <path d="M26 42 L74 42 L67 86 C66.5 89 64 91 61 91 L39 91 C36 91 33.5 89 33 86 Z" fill="#fffdf9" stroke="#e4d6d6" strokeWidth="1" />
          <path d="M26 42 L35 42 L39 91 L33 87 Z" fill="url(#bucketRed)" />
          <path d="M44 42 L56 42 L54.5 91 L45.5 91 Z" fill="url(#bucketRed)" />
          <path d="M65 42 L74 42 L67 87 L61 91 Z" fill="url(#bucketRed)" />
          {/* Cute face */}
          <circle cx="43" cy="64" r="2.6" fill="#2b171c" />
          <circle cx="57" cy="64" r="2.6" fill="#2b171c" />
          <circle cx="42" cy="63" r="0.9" fill="#ffffff" />
          <circle cx="56" cy="63" r="0.9" fill="#ffffff" />
          <ellipse cx="38" cy="68" rx="3" ry="1.8" fill="#ff9bb0" opacity="0.7" />
          <ellipse cx="62" cy="68" rx="3" ry="1.8" fill="#ff9bb0" opacity="0.7" />
          <path d="M46 68 Q50 72 54 68" stroke="#2b171c" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'park':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(100,90,60,0.16)]">
          <defs>
            <radialGradient id="leafGrad" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#94df5e" />
              <stop offset="60%" stopColor="#58b93a" />
              <stop offset="100%" stopColor="#328a24" />
            </radialGradient>
            <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a06238" />
              <stop offset="100%" stopColor="#72401f" />
            </linearGradient>
          </defs>
          {/* Grass patch */}
          <ellipse cx="50" cy="84" rx="38" ry="8" fill="#78c94b" opacity="0.45" />
          {/* Tree trunk */}
          <path d="M56 54 L65 54 L67 84 L54 84 Z" fill="url(#trunkGrad)" />
          {/* Lush round tree canopy */}
          <circle cx="45" cy="44" r="19" fill="url(#leafGrad)" />
          <circle cx="67" cy="46" r="17" fill="url(#leafGrad)" />
          <circle cx="57" cy="30" r="19" fill="url(#leafGrad)" />
          <circle cx="58" cy="46" r="18" fill="url(#leafGrad)" />
          <circle cx="51" cy="24" r="6" fill="#bdf08d" opacity="0.45" />
          {/* Cute wooden bench */}
          <rect x="20" y="66" width="28" height="4.5" rx="2" fill="#d9894c" />
          <rect x="20" y="72" width="28" height="4.5" rx="2" fill="#c9763a" />
          <rect x="18" y="77" width="32" height="4" rx="2" fill="#b3602a" />
          <rect x="22" y="81" width="3.5" height="6" rx="1" fill="#4f3628" />
          <rect x="42.5" y="81" width="3.5" height="6" rx="1" fill="#4f3628" />
          {/* Tiny flowers */}
          <circle cx="77" cy="82" r="2.3" fill="#ff7499" />
          <circle cx="83" cy="84" r="2" fill="#ffd166" />
        </svg>
      );

    case 'coffee':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(140,70,50,0.16)]">
          <defs>
            <linearGradient id="cupGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f3d2ac" />
              <stop offset="55%" stopColor="#e6bb8a" />
              <stop offset="100%" stopColor="#cfa06d" />
            </linearGradient>
            <linearGradient id="sleeveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b07246" />
              <stop offset="100%" stopColor="#854f2b" />
            </linearGradient>
          </defs>
          {/* Straw */}
          <path d="M58 14 L52 34" stroke="#e96a8b" strokeWidth="4.5" strokeLinecap="round" />
          {/* Cup body */}
          <path d="M30 40 L70 40 L63 87 C62.5 90 60 92 57 92 L43 92 C40 92 37.5 90 37 87 Z" fill="url(#cupGrad)" />
          {/* Sleeve */}
          <path d="M32 54 L68 54 L65.5 76 L34.5 76 Z" fill="url(#sleeveGrad)" />
          {/* Whipped lid */}
          <rect x="26" y="34" width="48" height="8" rx="4" fill="#fffdf9" stroke="#e6d9cc" strokeWidth="1" />
          <path d="M32 34 C34 21, 66 21, 68 34 Z" fill="#fffaf3" stroke="#e6d9cc" strokeWidth="1" />
          {/* Cute face */}
          <circle cx="43" cy="64" r="2.6" fill="#2b171c" />
          <circle cx="57" cy="64" r="2.6" fill="#2b171c" />
          <circle cx="42" cy="63" r="0.9" fill="#ffffff" />
          <circle cx="56" cy="63" r="0.9" fill="#ffffff" />
          <ellipse cx="38" cy="68" rx="3" ry="1.7" fill="#ff9bb0" opacity="0.7" />
          <ellipse cx="62" cy="68" rx="3" ry="1.7" fill="#ff9bb0" opacity="0.7" />
          <path d="M46 68 Q50 72 54 68" stroke="#2b171c" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'restaurant':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(110,90,110,0.18)]">
          <defs>
            <radialGradient id="clocheGrad" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#d8dce3" />
              <stop offset="100%" stopColor="#9aa2b0" />
            </radialGradient>
          </defs>
          {/* Plate */}
          <ellipse cx="50" cy="76" rx="37" ry="10" fill="#eef1f6" stroke="#cdd4df" strokeWidth="1.5" />
          <ellipse cx="50" cy="74" rx="28" ry="6" fill="#ffffff" />
          {/* Top knob */}
          <circle cx="50" cy="30" r="6" fill="url(#clocheGrad)" stroke="#9da5b3" strokeWidth="1" />
          {/* Silver dome */}
          <path d="M21 71 C21 44, 34 34, 50 34 C66 34, 79 44, 79 71 Z" fill="url(#clocheGrad)" />
          {/* Specular shine */}
          <path d="M31 58 C33 46, 40 41, 46 39" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.75" fill="none" />
          {/* Rim */}
          <rect x="19" y="69" width="62" height="5" rx="2.5" fill="#bcc3cf" />
          {/* Sparkles */}
          <path d="M77 28 L79 33 L84 35 L79 37 L77 42 L75 37 L70 35 L75 33 Z" fill="#ffd166" />
          <path d="M22 33 L23.5 36 L26.5 37.5 L23.5 39 L22 42 L20.5 39 L17.5 37.5 L20.5 36 Z" fill="#ffd166" opacity="0.8" />
        </svg>
      );

    case 'bowling':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(120,60,130,0.18)]">
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#c58df2" />
              <stop offset="55%" stopColor="#8e4ec6" />
              <stop offset="100%" stopColor="#5e2a91" />
            </radialGradient>
            <linearGradient id="pinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#f2edf5" />
              <stop offset="100%" stopColor="#dad0e0" />
            </linearGradient>
          </defs>
          {/* Bowling pin */}
          <path
            d="M62 20 C68 20, 71 25, 70 33 C69 40, 74 48, 77 58 C80 68, 76 86, 68 88 L56 88 C49 86, 46 68, 49 58 C51 48, 56 40, 55 33 C54 25, 57 20, 62 20 Z"
            fill="url(#pinGrad)"
            stroke="#dcd2e3"
            strokeWidth="1"
          />
          <path d="M54.5 37 Q62.5 39 70.5 37" stroke="#e84868" strokeWidth="3.5" fill="none" />
          <path d="M53.5 42 Q62.5 44 71.5 42" stroke="#e84868" strokeWidth="2.5" fill="none" />
          {/* Pin face */}
          <circle cx="59.5" cy="54" r="1.8" fill="#2b171c" />
          <circle cx="67" cy="54" r="1.8" fill="#2b171c" />
          <path d="M61 58 Q63.2 61 65.5 58" stroke="#2b171c" strokeWidth="1.5" strokeLinecap="round" fill="none" />

          {/* Bowling ball */}
          <circle cx="38" cy="64" r="23" fill="url(#ballGrad)" />
          <ellipse cx="30" cy="52" rx="6" ry="3.5" transform="rotate(-30 30 52)" fill="#ffffff" opacity="0.35" />
          {/* Finger holes */}
          <circle cx="35" cy="48" r="2.6" fill="#3a165e" />
          <circle cx="43" cy="49" r="2.6" fill="#3a165e" />
          <circle cx="39" cy="55" r="2.6" fill="#3a165e" />
          {/* Cute face on ball */}
          <circle cx="31" cy="65" r="2.4" fill="#230e38" />
          <circle cx="44" cy="65" r="2.4" fill="#230e38" />
          <circle cx="30.2" cy="64.2" r="0.8" fill="#ffffff" />
          <circle cx="43.2" cy="64.2" r="0.8" fill="#ffffff" />
          <path d="M35 69 Q37.5 72.5 40 69" stroke="#230e38" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'picnic':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 drop-shadow-[0_6px_10px_rgba(140,80,45,0.18)]">
          <defs>
            <linearGradient id="basketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d99757" />
              <stop offset="100%" stopColor="#a6642b" />
            </linearGradient>
          </defs>
          {/* Handle */}
          <path
            d="M32 45 C32 22, 68 22, 68 45"
            stroke="#9c5b25"
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M32 45 C32 22, 68 22, 68 45"
            stroke="#d48c4c"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Gingham cloth peeking out */}
          <path d="M23 48 Q50 40 77 48 L74 56 L26 56 Z" fill="#fff5f5" />
          <path d="M29 47 L37 47 L35 55 L28 55 Z" fill="#eb546c" />
          <path d="M46 45 L54 45 L54 55 L46 55 Z" fill="#eb546c" />
          <path d="M63 47 L71 47 L72 55 L65 55 Z" fill="#eb546c" />
          {/* Basket body */}
          <path d="M20 50 L80 50 L73 84 C72 87 69 89 65 89 L35 89 C31 89 28 87 27 84 Z" fill="url(#basketGrad)" />
          {/* Rim */}
          <rect x="17" y="47" width="66" height="8" rx="4" fill="#c77e3e" stroke="#995823" strokeWidth="1" />
          {/* Woven texture lines */}
          <line x1="25" y1="62" x2="75" y2="62" stroke="#8f511f" strokeWidth="2" opacity="0.45" />
          <line x1="27" y1="73" x2="73" y2="73" stroke="#8f511f" strokeWidth="2" opacity="0.45" />
          <line x1="36" y1="55" x2="38" y2="88" stroke="#8f511f" strokeWidth="2" opacity="0.35" />
          <line x1="50" y1="55" x2="50" y2="88" stroke="#8f511f" strokeWidth="2" opacity="0.35" />
          <line x1="64" y1="55" x2="62" y2="88" stroke="#8f511f" strokeWidth="2" opacity="0.35" />
        </svg>
      );

    default:
      return null;
  }
}
