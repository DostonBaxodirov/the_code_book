"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { NAVAJO_BY_LETTER, navajoLetters } from "@/lib/navajo";

const PRESETS = ["PACIFIC", "GUADALCANAL", "IWO JIMA", "TOSHKENT", "SAMARQAND"];

/** Qiyin so‘zlarni navaxo kod alifbosi bilan harflab aytish. */
export function NavajoSpeller() {
  const [text, setText] = useState("PACIFIC");
  const letters = navajoLetters(text).slice(0, 18);

  return (
    <div>
      <label className="block text-sm text-slate-400">
        So‘z yoki joy nomi (lotin harflarida):
        <input
          value={text}
          maxLength={24}
          onChange={(e) => setText(e.target.value)}
          className="mt-1 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-[0.2em] text-neon uppercase outline-none focus:border-neon/60"
        />
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setText(p)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition ${text === p ? "border-neon bg-neon/15 text-neon" : "border-lab-3 text-slate-400 hover:text-white"}`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {letters.map((c, i) => {
            const l = NAVAJO_BY_LETTER[c];
            return (
              <motion.div
                key={`${i}-${c}`}
                layout
                initial={{ opacity: 0, y: 10, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-lg border border-lab-3 bg-lab-2 p-2.5"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-bold text-amber">{c}</span>
                  <span className="text-right text-[0.7rem] leading-tight text-slate-400">
                    {l.en}
                    <br />
                    <span className="text-slate-500">{l.uz}</span>
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-sm text-neon" title={l.code}>
                  {l.code}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-5 rounded-xl border border-dashed border-rose-400/40 bg-rose-500/5 p-4">
        <p className="text-xs tracking-wider text-rose-300 uppercase">Yapon radio razvedkasi eshitadi</p>
        <p className="mt-2 min-h-6 font-mono text-sm leading-relaxed break-words text-slate-200">
          {letters.length ? letters.map((c) => NAVAJO_BY_LETTER[c].code.toLowerCase()).join(" · ") : "…"}
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Tinglovchi lotin harflarini ham, inglizcha so‘zlarni ham eshitmaydi — faqat notanish tildagi tovushlarni. Ularni yozib olishning o‘zi bir muammo edi.
        </p>
      </div>
    </div>
  );
}
