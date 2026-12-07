"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, shiftLetter } from "@/lib/cipher";
import { KASISKI_KEY, KASISKI_PLAIN } from "@/lib/ch2data";
import { UZ_FREQ } from "@/lib/frequencies";
import { KASISKI_CT } from "./KasiskiExplorer";

const L = KASISKI_KEY.length;
const TRUE_SHIFTS = KASISKI_KEY.split("").map((c) => ALPHABET.indexOf(c));

const COLS = Array.from({ length: L }, (_, c) => {
  const counts = new Array(26).fill(0);
  let n = 0;
  for (let i = c; i < KASISKI_CT.length; i += L) {
    counts[ALPHABET.indexOf(KASISKI_CT[i])]++;
    n++;
  }
  return { counts, n };
});

/** Siljishdan keyin ustun taqsimoti o‘zbekcha taqsimotga qanchalik mos? (0…1) */
function score(c: number, s: number) {
  const { counts, n } = COLS[c];
  let dot = 0;
  for (let k = 0; k < 26; k++) dot += (counts[(k + s) % 26] / n) * UZ_FREQ[ALPHABET[k]];
  return dot;
}
const MAX_SCORE = Math.max(...COLS.map((_, c) => Math.max(...Array.from({ length: 26 }, (_, s) => score(c, s)))));

/** Har bir ustunni alohida Sezar shifri sifatida ochamiz: taqsimotni o‘zbekcha andozaga moslab suramiz. */
export function ColumnAligner() {
  const [shifts, setShifts] = useState<number[]>(() => new Array(L).fill(0));
  const [col, setCol] = useState(0);
  // ustun ochib ko‘rilmaguncha uni «yechilgan» deb ko‘rsatmaymiz (L6 boshidanoq 0 siljishda turadi)
  const [seen, setSeen] = useState<boolean[]>(() => Array.from({ length: L }, (_, i) => i === 0));

  const s = shifts[col];
  const { counts, n } = COLS[col];
  const shifted = ALPHABET.split("").map((_, k) => counts[(k + s) % 26]);
  const maxBar = Math.max(...counts, ...ALPHABET.split("").map((ch) => (UZ_FREQ[ch] / 100) * n));
  const solved = shifts.map((v, i) => seen[i] && v === TRUE_SHIFTS[i]);
  const allSolved = solved.every(Boolean);
  const match = score(col, s) / MAX_SCORE;

  const setShift = (v: number) => setShifts((arr) => arr.map((x, i) => (i === col ? ((v % 26) + 26) % 26 : x)));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-slate-400">Ustun:</span>
        {shifts.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setCol(i);
              setSeen((arr) => arr.map((x, k) => x || k === i));
            }}
            className={`flex h-12 w-12 flex-col items-center justify-center rounded-lg border font-mono transition ${
              col === i ? "border-neon bg-neon/10" : "border-lab-3 bg-lab-2 hover:border-slate-500"
            }`}
          >
            <span className="text-[0.6rem] text-slate-500">L{i + 1}</span>
            <span className={`text-lg font-bold ${solved[i] ? "text-neon" : "text-amber"}`}>{ALPHABET[v]}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        L{col + 1} ustuni — shifrmatnning {col + 1}, {col + 1 + L}, {col + 1 + 2 * L}, … harflari ({n} ta). Ular bitta alifbo
        bilan shifrlangan, ya’ni oddiy Sezar shifri!
      </p>

      <div className="mt-4 flex h-52 items-end gap-[3px]">
        {ALPHABET.split("").map((ch, k) => {
          const exp = (UZ_FREQ[ch] / 100) * n;
          return (
            <div key={ch} className="relative flex h-full flex-1 flex-col items-center justify-end">
              <span
                className="absolute bottom-9 w-full rounded-t border border-dashed border-slate-500/80"
                style={{ height: `calc(${(exp / maxBar) * 100}% - 2.25rem)` }}
                aria-hidden
              />
              <motion.span
                className={`w-full rounded-t ${solved[col] ? "bg-neon/80" : "bg-amber/70"}`}
                animate={{ height: `calc(${(shifted[k] / maxBar) * 100}% - 2.25rem)` }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
              <span className="mt-1 h-4 font-mono text-[0.6rem] text-slate-300">{ch.toLowerCase()}</span>
              <span className="h-4 font-mono text-[0.55rem] text-slate-600">{shiftLetter(ch, s)}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-1 flex flex-wrap gap-4 text-[0.7rem] text-slate-500">
        <span>
          <span className="mr-1 inline-block h-2 w-3 rounded-sm bg-amber/70" />
          ustundagi harflar (siz tanlagan siljishdan keyin)
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-3 rounded-sm border border-dashed border-slate-500" />
          o‘zbek tilida kutiladigan chastota
        </span>
        <span>pastki qator — mos shifr harfi</span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShift(s - 1)} className="h-9 w-9 rounded-lg bg-lab-2 text-lg hover:bg-lab-3" aria-label="Chapga surish">
            ←
          </button>
          <span className="w-36 text-center text-sm text-slate-300">
            siljish <b className="font-mono text-white">{s}</b> · kalit harfi{" "}
            <b className={`font-mono ${solved[col] ? "text-neon" : "text-amber"}`}>{ALPHABET[s]}</b>
          </span>
          <button type="button" onClick={() => setShift(s + 1)} className="h-9 w-9 rounded-lg bg-lab-2 text-lg hover:bg-lab-3" aria-label="O‘ngga surish">
            →
          </button>
        </div>
        <input type="range" min={0} max={25} value={s} onChange={(e) => setShift(Number(e.target.value))} className="min-w-40 flex-1" />
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
        Moslik:
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-lab-3">
          <motion.div className={`h-full ${match > 0.95 ? "bg-neon" : "bg-amber"}`} animate={{ width: `${Math.max(4, match * 100)}%` }} />
        </div>
        {solved[col] && <span className="text-neon">✓ Cho‘qqilar mos tushdi: «a» va «i» o‘z joyida!</span>}
      </div>

      <p className="mt-6 text-xs tracking-wider text-slate-500 uppercase">Shu kalit bilan ochilgan matn</p>
      <div className="mt-2 max-h-40 overflow-y-auto rounded-xl bg-lab-2 p-3 font-mono text-sm leading-6 tracking-wide break-all">
        {KASISKI_CT.split("").map((ch, i) => {
          const c = i % L;
          return (
            <span key={i} className={solved[c] ? "text-neon" : c === col ? "text-amber" : "text-slate-600"}>
              {shiftLetter(ch, -shifts[c]).toLowerCase()}
            </span>
          );
        })}
      </div>

      <AnimatePresence>
        {allSolved && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl border border-neon/40 bg-neon/5 p-5"
          >
            <p className="font-display text-2xl font-bold text-neon">Kalit: {KASISKI_KEY}</p>
            <p className="mt-3 font-serif text-[1.02rem] leading-relaxed text-slate-200">
              {KASISKI_PLAIN}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
