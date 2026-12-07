"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const ROMAN = ["I", "II", "III", "IV", "V"];
const ALL: number[][] = [];
for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) for (let c = 0; c < 5; c++) if (a !== b && b !== c && a !== c) ALL.push([a, b, c]);
const isOld = (t: number[]) => t.every((x) => x < 3);

/** 1938-yil dekabri: uchta rotor o‘rniga beshtadan uchtasi — 6 tartib 60 taga aylandi. */
export function FiveRotors() {
  const [after, setAfter] = useState(true);
  const [pick, setPick] = useState<number[]>([1, 2, 0]);

  const pool = after ? 5 : 3;
  const list = after ? ALL : ALL.filter(isOld);

  function toggle(r: number) {
    if (r >= pool) return;
    if (pick.includes(r)) setPick(pick.filter((x) => x !== r));
    else if (pick.length < 3) setPick([...pick, r]);
    else setPick([...pick.slice(1), r]);
  }

  const key = pick.join("");

  return (
    <div>
      <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
        {[
          { v: false, l: "1938-yil noyabrigacha: 3 rotor" },
          { v: true, l: "1938-yil dekabridan: 5 rotor" },
        ].map((o) => (
          <button
            key={o.l}
            type="button"
            onClick={() => {
              setAfter(o.v);
              setPick([1, 2, 0]);
            }}
            className={`flex-1 rounded-md px-3 py-1.5 transition ${after === o.v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
          >
            {o.l}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
        <div className="flex gap-2">
          {ROMAN.map((r, i) => {
            const slot = pick.indexOf(i);
            return (
              <motion.button
                key={r}
                type="button"
                onClick={() => toggle(i)}
                animate={{ opacity: i < pool ? 1 : 0.15, y: slot >= 0 ? -8 : 0 }}
                className={`relative flex h-16 w-12 flex-col items-center justify-center rounded-lg border-2 font-mono font-bold transition ${
                  slot >= 0 ? "border-amber bg-amber/15 text-amber" : "border-slate-600 bg-lab-2 text-slate-300"
                } ${i >= 3 ? "ring-1 ring-fuchsia-400/40" : ""}`}
                disabled={i >= pool}
              >
                {r}
                {slot >= 0 && <span className="absolute -bottom-5 text-[0.6rem] text-slate-400">{["chap", "o‘rta", "o‘ng"][slot]}</span>}
              </motion.button>
            );
          })}
        </div>
        <p className="text-sm text-slate-400">
          Tanlangan tartib: <b className="font-mono text-amber">{pick.length === 3 ? pick.map((x) => ROMAN[x]).join("–") : "…"}</b>
        </p>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-1.5 sm:grid-cols-6 md:grid-cols-10">
        <AnimatePresence>
          {list.map((t) => {
            const k = t.join("");
            const sel = k === key;
            return (
              <motion.span
                key={k}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: sel ? 1.12 : 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className={`rounded px-1 py-1 text-center font-mono text-[0.7rem] ${
                  sel ? "bg-amber font-bold text-lab" : isOld(t) ? "bg-neon/15 text-neon" : "bg-fuchsia-400/10 text-fuchsia-200"
                }`}
              >
                {t.map((x) => ROMAN[x]).join("-")}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Tartiblar soni</p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">{list.length}</p>
          <p className="text-xs text-slate-400">{after ? "5 × 4 × 3 = 60 (6 eskisi + 54 yangisi)" : "3 × 2 × 1 = 6"}</p>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Kerakli bombalar</p>
          <div className="mt-2 flex flex-wrap gap-0.5">
            {list.map((t) => (
              <span key={t.join("")} className={`h-3 w-3 rounded-sm ${isOld(t) ? "bg-neon/70" : "bg-fuchsia-400/60"}`} />
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-400">{after ? "Har bir tartib uchun alohida bomba: o‘n barobar ko‘p mashina." : "Oltita bomba — har bir tartib uchun bittadan."}</p>
        </div>
      </div>
    </div>
  );
}
