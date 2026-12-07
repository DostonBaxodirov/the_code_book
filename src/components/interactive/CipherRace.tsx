"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export type RaceEvent = { year: string; t: string; d: string; score: number; side: "c" | "b" };

/** score: −100 (buzuvchilar mutlaq ustun) … +100 (yaratuvchilar mutlaq ustun) */
const EVENTS: readonly RaceEvent[] = [
  { year: "mil. av. V asr", t: "Steganografiya va oddiy shifrlar", d: "Xabarni yashirish yoki harflarni almashtirish dushmanni chalg‘itish uchun yetarli.", score: 55, side: "c" },
  { year: "IX asr", t: "Al-Kindiy: chastotalar tahlili", d: "Monoalifboli shifr yengildi. Endi har qanday oddiy almashtirish ochiladi.", score: -60, side: "b" },
  { year: "1587", t: "Meri Styuartning qatli", d: "Nomenklator ham chastotalar tahliliga bas kela olmadi.", score: -75, side: "b" },
  { year: "XVII–XVIII asr", t: "Vijener shifri tarqaladi", d: "Alberti g‘oyasidan o‘sib chiqqan polialifboli shifr chastotalarni tekislaydi — buzuvchilar boshi berk ko‘chada.", score: 70, side: "c" },
  { year: "1840-yillar", t: "Telegraf davri", d: "Savdogarlar Vijener shifriga ishonadi: «le chiffre indéchiffrable».", score: 85, side: "c" },
  { year: "1854 / 1863", t: "Bebbij va Kasiski", d: "Takrorlar → kalit uzunligi → ustunlar → chastotalar. Ochilmas shifr ochildi.", score: -80, side: "b" },
  { year: "1885", t: "Beyl shifrlari", d: "Yagona kalit matnli kitob shifri hanuz bardosh bermoqda — lekin bu kundalik aloqa uchun yaramaydi.", score: -45, side: "b" },
];

/** Shifr yaratuvchilar va buzuvchilar o‘rtasidagi «arqon tortish». */
export function CipherRace({ events = EVENTS }: { events?: readonly RaceEvent[] }) {
  const [i, setI] = useState(events.length - 1);
  const e = events[i];
  const pos = 50 + e.score / 2; // 0…100 %

  return (
    <div>
      <div className="flex justify-between text-xs font-semibold tracking-wider uppercase">
        <span className="text-rose-300">◀ Shifr buzuvchilar</span>
        <span className="text-neon">Shifr yaratuvchilar ▶</span>
      </div>
      <div className="relative mt-3 h-14">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-gradient-to-r from-rose-400/70 via-slate-600 to-neon/70" />
        <div className="absolute top-1/2 left-1/2 h-8 w-px -translate-y-1/2 bg-slate-400" />
        <motion.div
          className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-lab text-lg shadow-lg"
          animate={{ left: `${pos}%` }}
          transition={{ type: "spring", stiffness: 90, damping: 14 }}
        >
          {e.side === "c" ? "🔒" : "🔓"}
        </motion.div>
      </div>

      <input type="range" min={0} max={events.length - 1} value={i} onChange={(ev) => setI(Number(ev.target.value))} className="mt-4 w-full" aria-label="Tarixiy voqea" />
      <div className="mt-1 flex justify-between font-mono text-[0.6rem] text-slate-500">
        {events.map((x, k) => (
          <button key={k} type="button" onClick={() => setI(k)} className={k === i ? "text-amber" : "hover:text-white"}>
            {k + 1}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-4 rounded-xl bg-lab-2 p-4">
          <p className="font-mono text-xs text-amber">{e.year}</p>
          <p className="mt-1 font-display text-xl font-bold text-white">{e.t}</p>
          <p className="mt-1 text-sm text-slate-300">{e.d}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
