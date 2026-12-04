"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, keywordAlphabet, substitute } from "@/lib/cipher";

/** Kalit so‘zdan shifr alifbosini yasash bosqichlari. */
export function KeywordCipher() {
  const [kw, setKw] = useState("Samarqand");
  const [msg, setMsg] = useState("registon maydonida uchrashamiz");

  const raw = kw.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 20).split("");
  const seen = new Set<string>();
  const flags = raw.map((ch) => {
    const dup = seen.has(ch);
    seen.add(ch);
    return dup;
  });
  const cipherAlpha = keywordAlphabet(raw.join(""));
  const uniqueLen = flags.filter((d) => !d).length;

  return (
    <div>
      <label className="block text-sm text-slate-400">
        Kalit so‘z yoki ibora:
        <input
          value={kw}
          maxLength={24}
          onChange={(e) => setKw(e.target.value)}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 uppercase outline-none focus:border-neon/60"
        />
      </label>

      <p className="mt-5 text-xs tracking-wider text-slate-500 uppercase">1. Takrorlanuvchi harflarni o‘chiramiz</p>
      <div className="mt-2 flex flex-wrap gap-1">
        <AnimatePresence initial={false}>
          {raw.map((ch, i) => (
            <motion.span
              key={`${i}-${ch}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: flags[i] ? 0.35 : 1, y: 0 }}
              className={`relative flex h-9 w-8 items-center justify-center rounded font-mono font-bold ${
                flags[i] ? "bg-rose-500/10 text-rose-300" : "bg-amber/15 text-amber"
              }`}
            >
              {ch}
              {flags[i] && (
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute h-0.5 w-7 origin-left bg-rose-400"
                />
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <p className="mt-5 text-xs tracking-wider text-slate-500 uppercase">
        2. Qolgan harflarni alifbo tartibida qo‘shamiz → shifr alifbosi
      </p>
      <div className="no-scrollbar mt-2 overflow-x-auto">
        <div className="grid w-max grid-cols-[repeat(26,1.6rem)] gap-0.5 font-mono text-sm">
          {ALPHABET.split("").map((ch) => (
            <span key={`p-${ch}`} className="text-center text-slate-500">
              {ch.toLowerCase()}
            </span>
          ))}
          {cipherAlpha.split("").map((ch, i) => (
            <motion.span
              key={`c-${i}-${ch}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.025 }}
              className={`rounded py-1 text-center font-bold ${
                i < uniqueLen ? "bg-amber text-lab" : "bg-lab-3 text-slate-200"
              }`}
            >
              {ch}
            </motion.span>
          ))}
        </div>
      </div>

      <label className="mt-6 block text-sm text-slate-400">
        Endi xabar yozing:
        <input
          value={msg}
          maxLength={60}
          onChange={(e) => setMsg(e.target.value)}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
        />
      </label>
      <p className="mt-3 font-mono text-xl tracking-wider break-all text-amber">{substitute(msg, cipherAlpha)}</p>
      <p className="mt-3 text-xs text-slate-500">
        Kalit — bitta so‘z. Uni yodda saqlash oson, qog‘ozga yozish shart emas, demak dushman uni
        cho‘ntakdan topib ololmaydi.
      </p>
    </div>
  );
}
