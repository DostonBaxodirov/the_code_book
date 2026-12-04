"use client";

import { motion } from "motion/react";

const CENTER = { x: 300, y: 190 };
const SPOKES = [
  { label: "Fransiya", n: 12, x: 300, y: 330 },
  { label: "Germaniya", n: 9, x: 470, y: 120 },
  { label: "Italiya", n: 4, x: 470, y: 310 },
  { label: "Ispaniya", n: 4, x: 120, y: 320 },
  { label: "Konstantinopol", n: 1, x: 540, y: 220 },
  { label: "Jazoir", n: 1, x: 130, y: 70 },
  { label: "Tripoli", n: 1, x: 300, y: 40 },
];

/** Uolsingemning ayg‘oqchilar tarmog‘i: hisobotlar Londonga oqib keladi. */
export function SpyNetwork() {
  return (
    <svg viewBox="0 0 600 370" className="w-full" role="img" aria-label="Uolsingemning ayg‘oqchilar tarmog‘i">
      {SPOKES.map((s, i) => (
        <g key={s.label}>
          <line x1={CENTER.x} y1={CENTER.y} x2={s.x} y2={s.y} stroke="#3b4656" strokeWidth="1.5" strokeDasharray="3 5" />
          {Array.from({ length: Math.min(3, Math.ceil(s.n / 4)) }).map((_, k) => (
            <motion.circle
              key={k}
              r="4"
              fill="#fbbf24"
              initial={{ cx: s.x, cy: s.y, opacity: 0 }}
              animate={{ cx: [s.x, CENTER.x], cy: [s.y, CENTER.y], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.4 + k * 0.9, ease: "easeIn" }}
            />
          ))}
          <circle cx={s.x} cy={s.y} r={8 + s.n * 1.4} fill="rgba(94,234,212,0.12)" stroke="#5eead4" strokeWidth="1.5" />
          <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#5eead4" fontFamily="var(--font-jbmono)">
            {s.n > 1 ? s.n : "•"}
          </text>
          <text x={s.x} y={s.y - 14 - s.n * 1.4} textAnchor="middle" fontSize="12" fill="#cbd5e1" fontFamily="var(--font-inter)">
            {s.label}
          </text>
        </g>
      ))}
      <circle cx={CENTER.x} cy={CENTER.y} r="26" fill="#8d1c22" />
      <circle cx={CENTER.x} cy={CENTER.y} r="26" fill="none" stroke="#fb7185" className="animate-pulse-ring" style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }} />
      <text x={CENTER.x} y={CENTER.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="var(--font-inter)">
        London
      </text>
    </svg>
  );
}
