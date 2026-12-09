"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { mulberry32 } from "@/lib/cipher";
import { ascii7 } from "@/lib/rsa";

const WORD = "HA";
const BITS = [...WORD].flatMap((c) => [...ascii7(c)].map(Number));
const SPB = 12; // har bir bit uchun nuqtalar soni
const LEN = BITS.length * SPB;

const SIGNAL = Array.from({ length: LEN }, (_, i) => (BITS[Math.floor(i / SPB)] ? 1 : -1));

// Alisaning shovqini: sekin to‘lqinlar + mayda shitirlash, o‘rtacha kvadrat qiymati 1 ga keltirilgan.
const BASE_NOISE = (() => {
  const rnd = mulberry32(1949);
  const waves = Array.from({ length: 6 }, () => ({ f: 0.15 + rnd() * 1.1, ph: rnd() * Math.PI * 2, a: 0.5 + rnd() }));
  const raw = Array.from({ length: LEN }, (_, i) => {
    const t = i / SPB;
    return waves.reduce((s, w) => s + w.a * Math.sin(2 * Math.PI * w.f * t + w.ph), 0) + (rnd() - 0.5) * 0.8;
  });
  const rms = Math.sqrt(raw.reduce((s, v) => s + v * v, 0) / LEN);
  return raw.map((v) => Math.round((v / rms) * 1000) / 1000);
})();

const W = 560;
const H = 56;

function path(vals: number[], scale: number) {
  return vals
    .map((v, i) => {
      const x = (i / (LEN - 1)) * W;
      const y = H / 2 - Math.max(-26, Math.min(26, v * scale));
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function decodeBits(vals: number[]) {
  return BITS.map((_, b) => {
    let s = 0;
    for (let k = 0; k < SPB; k++) s += vals[b * SPB + k];
    return s > 0 ? 1 : 0;
  });
}

function bitsToText(bits: number[]) {
  let out = "";
  for (let i = 0; i < bits.length; i += 7) {
    const code = parseInt(bits.slice(i, i + 7).join(""), 2);
    out += code >= 65 && code <= 90 ? String.fromCharCode(code) : "·";
  }
  return out;
}

function Plot({ title, vals, color, scale, note }: { title: string; vals: number[]; color: string; scale: number; note?: string }) {
  return (
    <div>
      <p className="mb-0.5 flex justify-between text-[11px] text-slate-400">
        <span>{title}</span>
        {note && <span className="text-slate-500">{note}</span>}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded bg-[#0b0e14]" preserveAspectRatio="none" aria-hidden>
        <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#1f2937" />
        {BITS.map((_, b) => (
          <line key={`g${b}`} x1={((b * SPB) / (LEN - 1)) * W} x2={((b * SPB) / (LEN - 1)) * W} y1={0} y2={H} stroke="#1f2937" strokeWidth={0.5} />
        ))}
        <motion.path d={path(vals, scale)} fill="none" stroke={color} strokeWidth={1.6} initial={false} animate={{ d: path(vals, scale) }} transition={{ duration: 0.35 }} />
      </svg>
    </div>
  );
}

/** Ellis ilhomlangan g‘oya: qabul qiluvchi liniyaga o‘zi biladigan shovqin qo‘shadi. */
export function NoiseChannel() {
  const [level, setLevel] = useState(2.5);
  const [sub, setSub] = useState(true);

  const noise = BASE_NOISE.map((v) => v * level);
  const line = SIGNAL.map((s, i) => s + noise[i]);
  const clean = line.map((v, i) => v - noise[i]);
  const eveBits = decodeBits(line);
  const errors = eveBits.filter((b, i) => b !== BITS[i]).length;
  const scale = 26 / Math.max(1.6, 1 + level * 1.8);

  return (
    <div>
      <label className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
        Alisa qo‘shgan shovqin kuchi:
        <input type="range" min={0} max={4} step={0.25} value={level} onChange={(e) => setLevel(+e.target.value)} className="min-w-40 flex-1 accent-amber" />
        <b className="w-16 font-mono text-amber">{level.toFixed(2).replace(".", ",")}×</b>
      </label>

      <div className="mt-4 space-y-2.5">
        <Plot title={`1. Bob yuboradigan signal: «${WORD}» = ${BITS.join("")}`} vals={SIGNAL} color="#7dd3fc" scale={scale} />
        <Plot title="2. Alisaning shovqini" note="uni faqat Alisa biladi" vals={noise} color="#fbbf24" scale={scale} />
        <Plot title="3. Liniyada: signal + shovqin" note="Eva shuni eshitadi" vals={line} color="#fb7185" scale={scale} />
        {sub && <Plot title="4. Alisa o‘z shovqinini ayiradi" vals={clean} color="#5eead4" scale={scale} />}
      </div>

      <label className="mt-3 flex items-center gap-2 text-xs text-slate-300">
        <input type="checkbox" checked={sub} onChange={(e) => setSub(e.target.checked)} className="accent-neon" />
        Alisaning ayirishini ko‘rsatish
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-rose-400/30 bg-rose-500/5 p-3">
          <p className="text-xs text-rose-300">🕵️‍♀️ Eva har bit oralig‘ini o‘rtachalab o‘qiydi</p>
          <p className="mt-1 font-mono text-sm tracking-wider">
            {eveBits.map((b, i) => (
              <span key={`e${i}`} className={b === BITS[i] ? "text-slate-300" : "text-rose-400 underline"}>
                {b}
              </span>
            ))}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Xato bitlar: <b className={errors ? "text-rose-300" : "text-neon"}>{errors}</b> / {BITS.length} → «{bitsToText(eveBits)}»
          </p>
        </div>
        <div className="rounded-lg border border-neon/30 bg-neon/5 p-3">
          <p className="text-xs text-neon">👩 Alisa shovqinni ayiradi</p>
          <p className="mt-1 font-mono text-sm tracking-wider text-slate-300">{BITS.join("")}</p>
          <p className="mt-1 text-xs text-slate-400">
            Xato bitlar: <b className="text-neon">0</b> → «{WORD}»
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        {level === 0
          ? "Shovqin yo‘q — Eva ham hamma narsani eshitadi."
          : errors === 0
            ? "Shovqin hali kuchsiz: Eva baribir signalni ajrata oladi. Kuchini oshiring."
            : "Kalit — shovqinning o‘zi. Uni liniyaga qo‘shgan Alisa bo‘lgani uchun hech kim hech kimga kalit yubormadi."}
      </p>
    </div>
  );
}
