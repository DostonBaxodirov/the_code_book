"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { caesar } from "@/lib/cipher";

const CODEBOOK: [string, string][] = [
  ["ertaga", "12"],
  ["kechasi", "88"],
  ["qal’aga", "▲"],
  ["hujum", "Ψ"],
  ["qirol", "♔"],
  ["elchi", "Ж"],
  ["darhol", "07"],
  ["chekinish", "Ω"],
];
const MESSAGE = ["ertaga", "kechasi", "qal’aga", "hujum"];
const DICT = Object.fromEntries(CODEBOOK);

/** Bir xil xabar: kod bilan (so‘zlar almashadi) va shifr bilan (harflar almashadi). */
export function CodeVsCipher() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setOn((x) => !x), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-sm font-semibold text-neon">Kod — so‘z darajasida</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {MESSAGE.map((w, i) => (
              <span key={w} className="relative h-10 min-w-16">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={on ? DICT[w] : w}
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.12 }}
                    className={`flex h-10 items-center justify-center rounded-lg border px-3 font-mono ${
                      on ? "border-neon/50 text-xl text-neon" : "border-slate-600 text-slate-200"
                    }`}
                  >
                    {on ? DICT[w] : w}
                  </motion.span>
                </AnimatePresence>
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-sm font-semibold text-amber">Shifr — harf darajasida (Sezar +3)</p>
          <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 font-mono">
            {MESSAGE.map((w, wi) => (
              <span key={w} className="flex">
                {w.split("").map((ch, i) => {
                  const enc = /[a-z]/.test(ch) ? caesar(ch, 3) : ch;
                  return (
                    <span key={i} className="relative inline-flex h-10 w-[0.9rem] justify-center">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={on ? enc : ch}
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 10, opacity: 0 }}
                          transition={{ duration: 0.25, delay: wi * 0.1 + i * 0.03 }}
                          className={`absolute inset-0 flex items-center justify-center ${on ? "font-bold text-amber" : "text-slate-200"}`}
                        >
                          {on ? enc : ch}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs tracking-wider text-slate-500 uppercase">Kodlar kitobidan parcha</p>
      <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {CODEBOOK.map(([w, c]) => (
          <div
            key={w}
            className={`flex items-center justify-between rounded-md border px-3 py-1.5 text-sm ${
              MESSAGE.includes(w) ? "border-neon/40 bg-neon/5" : "border-lab-3"
            }`}
          >
            <span className="text-slate-300">{w}</span>
            <span className="font-mono text-neon">{c}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Haqiqiy kodlar kitobida minglab so‘z bo‘lishi kerak — u lug‘atdek qalin bo‘ladi. Shifr uchun
        esa 26 harflik bitta qator kifoya.
      </p>
    </div>
  );
}
