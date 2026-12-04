"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { factorial, groupDigits, humanDuration, sci, UNIVERSE_AGE_YEARS } from "@/lib/cipher";

const PERMS = ["OTA", "OAT", "TOA", "TAO", "AOT", "ATO"];

/** Uch harfning 6 xil joylashuvi va harflar soni oshganda variantlar "portlashi". */
export function Permutations() {
  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState<number>(1);
  const [n, setN] = useState(10);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % PERMS.length);
      setSeen((s) => Math.min(PERMS.length, s + 1));
    }, 1300);
    return () => clearInterval(t);
  }, []);

  const word = PERMS[idx];
  const big = useMemo(() => factorial(n), [n]);
  const asNum = Number(big);
  const seconds = asNum / 8e9; // butun insoniyat, har kim soniyasiga bitta variant
  const years = seconds / (365.25 * 24 * 3600);
  const ratio = years / UNIVERSE_AGE_YEARS;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="mb-3 text-sm text-slate-400">3 ta harf — atigi 6 xil joylashuv:</p>
        <div className="flex h-24 items-center justify-center gap-3 rounded-xl bg-lab-2">
          {word.split("").map((ch) => (
            <motion.span
              layout
              key={ch}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="flex h-14 w-14 items-center justify-center rounded-lg border border-neon/40 bg-lab font-mono text-2xl font-bold text-neon"
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-sm">
          {PERMS.map((p, i) => (
            <span
              key={p}
              className={`rounded-md px-2 py-1 text-center transition ${
                i === idx
                  ? "bg-neon text-lab"
                  : i < seen
                    ? "bg-lab-3 text-slate-300"
                    : "bg-lab-2 text-slate-600"
              }`}
            >
              {p}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Faqat 6 ta variant — dushman ularning hammasini bir daqiqada tekshirib chiqadi.
        </p>
      </div>

      <div>
        <label className="block text-sm text-slate-400">
          Harflar soni: <b className="font-mono text-lg text-neon">{n}</b>
          <input
            type="range"
            min={3}
            max={40}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </label>
        <p className="mt-4 text-xs tracking-wider text-slate-500 uppercase">Joylashuvlar soni ({n}!)</p>
        <motion.p
          key={n}
          initial={{ opacity: 0.4, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-mono text-lg break-all text-amber"
        >
          {groupDigits(big)}
        </motion.p>
        <div className="mt-4 rounded-xl border border-lab-3 bg-lab-2 p-4 text-sm leading-relaxed text-slate-300">
          Agar Yer yuzidagi <b>8 milliard</b> odamning har biri kechayu kunduz soniyasiga bitta
          variantni tekshirsa, hammasini ko‘rib chiqish uchun{" "}
          <b className="text-neon">{humanDuration(seconds)}</b> kerak bo‘ladi.
          {ratio >= 1 && (
            <>
              {" "}
              Bu koinot yoshidan <b className="text-amber">{sci(ratio)}</b> marta ko‘p!
            </>
          )}
        </div>
      </div>
    </div>
  );
}
