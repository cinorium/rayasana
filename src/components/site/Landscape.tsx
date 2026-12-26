import React from "react";

/** Original paper-cut scene: sun, layered mountains, hills and pines. Decorative only. */
export function Landscape({ className = "" }: { className?: string }) {
  const pines = [40, 78, 250, 292, 326, 1110, 1150, 1186, 1330, 1380];
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="ray-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6B98B" />
          <stop offset="0.65" stopColor="#FBE3C4" />
          <stop offset="1" stopColor="#F8F1E4" />
        </linearGradient>
        <filter id="ray-paper" x="-5%" y="-20%" width="110%" height="140%">
          <feDropShadow dx="0" dy="-3" stdDeviation="5" floodColor="#5A3D2B" floodOpacity="0.18" />
        </filter>
      </defs>
      <rect width="1440" height="420" fill="url(#ray-sky)" />
      <circle cx="1040" cy="170" r="105" fill="#FFE3A3" filter="url(#ray-paper)" />
      <g fill="#FFF8EE" filter="url(#ray-paper)">
        <path d="M150 90c10-30 55-34 70-10 18-18 52-8 52 14h30v14H128c0-14 8-18 22-18z" />
        <path d="M1220 70c8-24 44-28 58-8 15-14 42-6 42 12h26v12h-148c0-11 8-16 22-16z" />
      </g>
      <g filter="url(#ray-paper)">
        <path fill="#A99AC0" d="M0 300 190 130l70 75 90-95 190 210z" />
        <path fill="#D99A9C" d="M720 320 930 150l60 55 110-90 190 170 150-80v135z" />
        <path fill="#EBB7A0" d="M380 320 610 185l80 60 70-45 170 130z" />
      </g>
      <path filter="url(#ray-paper)" fill="#B9C9B4" d="M0 285c180-55 330 40 520 15s300-85 500-30 300-20 420-25v175H0z" />
      <path filter="url(#ray-paper)" fill="#6F9C93" d="M0 340c200-60 380 35 600 5s340-60 520-15 230-5 320-35v125H0z" />
      <path filter="url(#ray-paper)" fill="#1F5358" d="M0 385c240-50 420 20 660 5s420-60 780-5v35H0z" />
      <g fill="#17424A">
        {pines.map((x, i) => (
          <path key={x} d={`M${x} ${250 + (i % 3) * 16}l22 46h-11l19 40h-60l19-40h-11z`} />
        ))}
      </g>
    </svg>
  );
}
