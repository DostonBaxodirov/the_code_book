"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { onlyLetters, vigenereLetters } from "@/lib/cipher";
import { KASISKI_KEY, KASISKI_PLAIN } from "@/lib/ch2data";

export const KASISKI_CT = vigenereLetters(onlyLetters(KASISKI_PLAIN), KASISKI_KEY);

type Rep = { seq: string; a: number; b: number; d: number };

/** Chapga ham, o‘ngga ham kengaytirib bo‘lmaydigan takroriy juftliklar. */
function findRepeats(ct: string, min: number): Rep[] {
  const out: Rep[] = [];
  for (let a = 0; a < ct.length; a++) {
    for (let b = a + 1; b < ct.length; b++) {
      if (a > 0 && ct[a - 1] === ct[b - 1]) continue;
      let L = 0;
      while (b + L < ct.length && ct[a + L] === ct[b + L]) L++;
      if (L >= min) out.push({ seq: ct.slice(a, a + L), a, b, d: b - a });
    }
  }
  // bir ketma-ketlikning faqat qo‘shni uchrashuvlarini qoldiramiz
  return out
    .filter((r) => !out.some((o) => o.seq === r.seq && o.a === r.a && o.b < r.b))
    .sort((x, y) => x.a - y.a);
}

const ALL = { 3: findRepeats(KASISKI_CT, 3), 4: findRepeats(KASISKI_CT, 4), 5: findRepeats(KASISKI_CT, 5) };
const FACTORS = Array.from({ length: 11 }, (_, i) => i + 2);

/** Kasiski (Bebbij) testi: takrorlar orasidagi masofalar → kalit uzunligi. */
export function KasiskiExplorer() {
  const [min, setMin] = useState<3 | 4 | 5>(4);
  const [sel, setSel] = useState<number | null>(0);
  const [guess, setGuess] = useState<number | null>(null);

  const reps = ALL[min];
  const r = sel !== null ? reps[sel] : null;
  const totals = FACTORS.map((f) => reps.filter((x) => x.d % f === 0).length);
  const best = Math.max(...totals);

  const mark = (i: number) => {
    if (!r) return "";
    if (i >= r.a && i < r.a + r.seq.length) return "bg-neon text-lab";
    if (i >= r.b && i < r.b + r.seq.length) return "bg-amber text-lab";
    if (i > r.a && i < r.b) return "text-slate-300";
    return "";
  };

  const feedback = (g: number) => {
    const bad = reps.filter((x) => x.d % g !== 0).length;
    if (g === KASISKI_KEY.length)
      return { ok: true, t: `To‘g‘ri! Barcha ishonchli takrorlar ${g} ga bo‘linadi. ${g} — ularning eng katta umumiy bo‘luvchisi. Endi shifrmatnni ${g} ta ustunga ajratamiz.` };
    if (KASISKI_KEY.length % g === 0)
      return { ok: false, t: `Masofalar ${g} ga ham bo‘linadi, lekin ularning barchasi kattaroq songa ham bo‘linadi. ${g} harfli kalit bo‘lsa, ${g} ga bo‘linadigan, ammo kattaroq songa bo‘linmaydigan masofalar ham uchrardi.` };
    return { ok: false, t: `${bad} ta takrorning masofasi ${g} ga bo‘linmaydi — bu uzunlik to‘g‘ri kelmaydi.` };
  };
  const fb = guess !== null ? feedback(guess) : null;

  return (
    <div>
      <p className="text-xs tracking-wider text-slate-500 uppercase">Ushlab olingan shifrmatn ({KASISKI_CT.length} harf)</p>
      <div className="mt-2 max-h-56 overflow-y-auto rounded-xl bg-lab-2 p-3 font-mono text-[0.8rem] leading-6 tracking-wider break-all text-slate-500 sm:text-sm">
        {KASISKI_CT.split("").map((ch, i) => (
          <span key={i} className={`${mark(i)} ${i % 5 === 4 ? "mr-1.5" : ""} rounded-sm transition-colors`}>
            {ch}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-slate-400">Takror kamida:</span>
        {([3, 4, 5] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMin(m);
              setSel(0);
            }}
            className={`rounded-md px-3 py-1 font-mono transition ${min === m ? "bg-neon text-lab" : "bg-lab-2 text-slate-300 hover:text-white"}`}
          >
            {m} harf
          </button>
        ))}
        {min === 3 && <span className="text-xs text-amber">Qisqa takrorlar orasida tasodifiylari ham bor!</span>}
      </div>

      <div className="no-scrollbar mt-4 max-h-80 overflow-auto rounded-xl border border-lab-3">
        <table className="w-full min-w-[620px] border-collapse text-center font-mono text-xs">
          <thead className="sticky top-0 bg-lab-2 text-slate-400">
            <tr>
              <th className="px-2 py-2 text-left font-sans font-medium">Takror</th>
              <th className="px-2 py-2 font-sans font-medium">Masofa</th>
              {FACTORS.map((f) => (
                <th key={f} className={`w-8 py-2 ${guess === f ? "text-amber" : ""}`}>
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reps.map((x, i) => (
              <tr
                key={`${x.a}-${x.b}`}
                onClick={() => setSel(i)}
                className={`cursor-pointer border-t border-lab-3 transition ${sel === i ? "bg-neon/10" : "hover:bg-lab-2"}`}
              >
                <td className="px-2 py-1.5 text-left text-slate-200">{x.seq}</td>
                <td className="px-2 py-1.5 text-white">{x.d}</td>
                {FACTORS.map((f) => (
                  <td key={f} className={guess === f ? "bg-amber/5" : ""}>
                    {x.d % f === 0 ? <span className="text-neon">✓</span> : <span className="text-slate-700">·</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot className="sticky bottom-0 bg-lab-2">
            <tr className="border-t border-lab-3">
              <td colSpan={2} className="px-2 py-2 text-left font-sans text-slate-400">
                Jami ✓ ({reps.length} tadan)
              </td>
              {totals.map((t, i) => (
                <td key={i} className={`py-2 font-bold ${t === best ? "text-neon" : "text-slate-400"}`}>
                  {t}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      {r && (
        <p className="mt-2 text-xs text-slate-400">
          <span className="rounded bg-neon px-1 text-lab">{r.seq}</span> {r.a + 1}-o‘rinda va{" "}
          <span className="rounded bg-amber px-1 text-lab">{r.seq}</span> {r.b + 1}-o‘rinda: masofa {r.d} harf.
        </p>
      )}

      <p className="mt-5 text-sm text-slate-300">Sizningcha, kalit nechta harfdan iborat?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {FACTORS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setGuess(f)}
            className={`h-9 w-9 rounded-lg font-mono text-sm transition ${
              guess === f ? (feedback(f).ok ? "bg-neon text-lab" : "bg-rose-400 text-lab") : "bg-lab-2 text-slate-200 hover:bg-lab-3"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {fb && (
          <motion.p
            key={guess}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-3 text-sm ${fb.ok ? "text-neon" : "text-rose-300"}`}
          >
            {fb.t}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
