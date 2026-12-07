"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ALPHABET } from "@/lib/cipher";

const SH = { x: 20, y: 22 };
const HIP = { x: 20, y: 40 };
const ARM = 13;
const ARM_DEG = { right: [60, 0, -60], left: [120, 180, 240] };
const LEGS = [
  [
    [18, 57],
    [22, 57],
  ],
  [
    [11, 56],
    [29, 56],
  ],
  [
    [19, 57],
    [32, 45],
  ],
];

const pose = (i: number) => ({ la: i % 3, ra: Math.floor(i / 3) % 3, lg: Math.floor(i / 9) % 3 });
// server va brauzer bir xil satr chiqarishi uchun yaxlitlaymiz
const r2 = (v: number) => Math.round(v * 100) / 100;
const tip = (deg: number) => ({
  x: r2(SH.x + Math.cos((deg * Math.PI) / 180) * ARM),
  y: r2(SH.y + Math.sin((deg * Math.PI) / 180) * ARM),
});

function Figure({ letter, end, delay = 0, small = false }: { letter: string; end: boolean; delay?: number; small?: boolean }) {
  const p = pose(ALPHABET.indexOf(letter));
  const L = tip(ARM_DEG.left[p.la]);
  const R = tip(ARM_DEG.right[p.ra]);
  const [l1, l2] = LEGS[p.lg];
  const t = { type: "spring" as const, stiffness: 220, damping: 16, delay };
  return (
    <svg viewBox="0 -6 40 68" className={small ? "h-12 w-8" : "h-16 w-10 sm:h-20 sm:w-12"} aria-label={letter}>
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <circle cx="20" cy="11" r="6" />
        <line x1="20" y1="17" x2={HIP.x} y2={HIP.y} />
        <motion.line x1={SH.x} y1={SH.y} initial={false} animate={{ x2: L.x, y2: L.y }} transition={t} />
        <motion.line x1={SH.x} y1={SH.y} initial={false} animate={{ x2: R.x, y2: R.y }} transition={t} />
        <motion.line x1={HIP.x} y1={HIP.y} initial={false} animate={{ x2: l1[0], y2: l1[1] }} transition={t} />
        <motion.line x1={HIP.x} y1={HIP.y} initial={false} animate={{ x2: l2[0], y2: l2[1] }} transition={t} />
      </g>
      {end && (
        <motion.g initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: delay + 0.2 }}>
          <rect x="13" y="1" width="14" height="4" rx="1" fill="currentColor" />
          <rect x="16" y="-4" width="8" height="6" rx="1" fill="currentColor" />
        </motion.g>
      )}
    </svg>
  );
}

/** O‘zimiz o‘ylab topgan «odamchalar» shifri: har bir harf — alohida qo‘l-oyoq holati. */
export function StickFigureCipher() {
  const [text, setText] = useState("Xazina shu yerda");
  const [showKey, setShowKey] = useState(false);
  const words = text
    .toUpperCase()
    .replace(/[^A-Z ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6);

  return (
    <div>
      <label className="block text-sm text-slate-400">
        Xabar:
        <input
          value={text}
          maxLength={32}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
        />
      </label>

      <div className="mt-5 flex min-h-28 flex-wrap items-end gap-x-1 gap-y-4 rounded-xl bg-paper p-4 text-ink">
        {words.map((w, wi) =>
          w.split("").map((ch, ci) => (
            <Figure key={`${wi}-${ci}`} letter={ch} end={ci === w.length - 1} delay={ci * 0.04} />
          )),
        )}
      </div>
      <p className="mt-2 text-xs text-slate-500">Shlyapa kiygan odamcha — so‘zning oxirgi harfi.</p>

      <button type="button" onClick={() => setShowKey((v) => !v)} className="mt-4 text-sm text-neon underline underline-offset-4">
        {showKey ? "Kalit jadvalini yashirish" : "Kalit jadvalini ko‘rsatish"}
      </button>
      {showKey && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 grid grid-cols-7 gap-2 rounded-xl bg-lab-2 p-3 text-slate-200 sm:grid-cols-13">
          {ALPHABET.split("").map((ch) => (
            <div key={ch} className="flex flex-col items-center">
              <Figure letter={ch} end={false} small />
              <span className="font-mono text-xs text-amber">{ch}</span>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
