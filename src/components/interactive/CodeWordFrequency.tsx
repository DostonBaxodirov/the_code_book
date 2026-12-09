"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { mulberry32 } from "@/lib/cipher";
import { NAVAJO_BY_LETTER, navajoLetters } from "@/lib/navajo";

const TEXT =
  "ENEMY TROOPS RETREATING TOWARD THE NORTHERN RIDGE SEND REINFORCEMENTS AND AMMUNITION TO THE EASTERN BEACH BEFORE SUNSET ARTILLERY SUPPORT REQUESTED AT THE RIVER CROSSING THREE TANKS DESTROYED NEAR THE AIRFIELD WATER AND MEDICINE NEEDED AT THE SECOND POSITION";
const FREQUENT = ["E", "T", "A", "O", "I", "N", "R", "S"];
const MARK = ["①", "②", "③"];

function count(homophones: boolean) {
  const rnd = mulberry32(1943);
  const seen = new Map<string, number>();
  const m = new Map<string, { label: string; letter: string; n: number }>();
  for (const c of navajoLetters(TEXT)) {
    const base = NAVAJO_BY_LETTER[c].code;
    // navbatma-navbat, lekin tasodifiy siljish bilan: dushman tartibni topa olmasin
    const k = seen.get(c) ?? Math.floor(rnd() * 3);
    seen.set(c, k + 1);
    const v = homophones && FREQUENT.includes(c) ? k % 3 : -1;
    const label = v >= 0 ? `${base} ${MARK[v]}` : base;
    const cur = m.get(label) ?? { label, letter: c, n: 0 };
    cur.n++;
    m.set(label, cur);
  }
  return [...m.values()].sort((a, b) => b.n - a.n).slice(0, 12);
}
const PLAIN = count(false);
const HOMO = count(true);

/** Dushman navaxo so‘zlarini yozib olsa ham: chastotalar tahlili va qo‘shimcha so‘zlar. */
export function CodeWordFrequency() {
  const [homo, setHomo] = useState(false);
  const [reveal, setReveal] = useState(false);
  const rows = homo ? HOMO : PLAIN;
  const max = Math.max(...PLAIN.map((r) => r.n));

  return (
    <div>
      <p className="text-sm text-slate-400">
        Tasavvur qiling: yaponlar qandaydir yo‘l bilan uzun bir xabarni so‘zma-so‘z yozib olishdi. Agar xabar asosan harflab aytilgan bo‘lsa, ular 1-bobdagi
        al-Kindiy usulini qo‘llashi mumkin: eng ko‘p takrorlangan so‘z — ehtimol, ingliz tilidagi eng ko‘p uchraydigan harf.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setHomo(false)} className={`rounded-full border px-3 py-1 text-xs transition ${!homo ? "border-amber bg-amber/15 text-amber" : "border-lab-3 text-slate-400 hover:text-white"}`}>
          Bitta harf — bitta so‘z
        </button>
        <button type="button" onClick={() => setHomo(true)} className={`rounded-full border px-3 py-1 text-xs transition ${homo ? "border-neon bg-neon/15 text-neon" : "border-lab-3 text-slate-400 hover:text-white"}`}>
          Ko‘p uchraydigan harflarga 3 tadan so‘z
        </button>
        <label className="ml-auto flex items-center gap-2 text-xs text-slate-400">
          <input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} /> Harflarni ko‘rsatish
        </label>
      </div>

      <div className="mt-4 space-y-1.5">
        {rows.map((r, i) => (
          <motion.div key={r.label} layout className="grid grid-cols-[9.5rem_1fr_2rem] items-center gap-2 text-xs sm:grid-cols-[11rem_1fr_2rem]">
            <span className="truncate font-mono text-slate-300">
              {r.label}
              {reveal && <span className="ml-1 text-amber">= {r.letter}</span>}
            </span>
            <div className="h-4 overflow-hidden rounded bg-lab-3">
              <motion.div className={`h-full ${i === 0 ? "bg-rose-400" : homo ? "bg-neon/70" : "bg-amber/70"}`} initial={false} animate={{ width: `${(r.n / max) * 100}%` }} />
            </div>
            <span className="text-right font-mono text-slate-400">{r.n}</span>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 rounded-lg bg-lab-2 p-3 text-xs leading-relaxed text-slate-400">
        {homo
          ? "Endi eng ko‘p uchraydigan sakkizta harf — E, T, A, O, I, N, R va S — uchtadan so‘z bilan aytiladi (bu yerda ①②③ bilan belgilangan). Ustunlar tekislanib qoldi: eng ko‘p uchraydigan so‘z endi hech narsani oshkor qilmaydi. Bu 2-bobdagi g‘oyaning o‘zi — chastotalarni yashirish."
          : `«${PLAIN[0].label}» boshqalardan ancha ko‘p — tajribali kriptoanalitik bu E harfi ekanini darrov sezadi. Bitta harfga bitta so‘z — aslida oddiy monoalifboli almashtirish.`}
      </p>
    </div>
  );
}
