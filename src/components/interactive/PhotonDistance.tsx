"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { humanDuration, mulberry32, sci } from "@/lib/cipher";

const LO = -3.6; // log10(km): ~25 sm
const HI = 4; // 10 000 km
const pos = (km: number) => ((Math.log10(km) - LO) / (HI - LO)) * 100;

const MILESTONES = [
  { km: 0.0003, year: "1988", t: "Bennet: ikki kompyuter orasida ~30 sm", book: true },
  { km: 23, year: "1995", t: "Jeneva — Nyon, ~23 km optik tola", book: true },
  { km: 1000, year: "2023", t: "Laboratoriyada ~1000 km optik tola", book: false },
  { km: 1200, year: "2017", t: "«Mitsius» sun’iy yo‘ldoshi → Yer, ~1200 km", book: false },
  { km: 7600, year: "2018", t: "Xitoy — Avstriya, yo‘ldosh orqali, ~7600 km", book: false },
];

const DOTS = 28;
const LOST = (() => {
  const r = mulberry32(1984);
  return Array.from({ length: DOTS }, () => 0.15 + r() * 0.7);
})();

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
/** 0,01 dan kichik ulushlar: 1,0 × 10⁻¹⁰ ko‘rinishida. */
function fmtSmall(x: number) {
  if (x <= 0) return "0";
  const exp = Math.floor(Math.log10(x));
  const mant = x / Math.pow(10, exp);
  return `${mant.toFixed(1).replace(".", ",")} × 10${String(exp)
    .split("")
    .map((c) => SUP[c] ?? c)
    .join("")}`;
}

const fmtKm = (km: number) =>
  km < 0.001 ? `${Math.round(km * 1e5)} sm` : km < 1 ? `${Math.round(km * 1000)} m` : km < 100 ? `${km.toFixed(km < 10 ? 1 : 0).replace(".", ",")} km` : `${sci(km)} km`;

/** Optik tolada fotonlar qancha masofaga yetib boradi (0,2 dB/km yo‘qotish). */
export function PhotonDistance() {
  const [lg, setLg] = useState(Math.log10(23));
  const km = Math.pow(10, lg);
  const T = Math.pow(10, -0.02 * km);
  const arrived = 1e9 * T;
  const waitSec = 1 / arrived;
  const survivors = Math.round(DOTS * T);

  return (
    <div>
      <label className="flex items-center gap-3 text-xs text-slate-400">
        Masofa: <b className="w-24 font-mono text-base text-white">{fmtKm(km)}</b>
        <input type="range" min={LO} max={HI} step={0.01} value={lg} onChange={(e) => setLg(+e.target.value)} className="flex-1 accent-neon" aria-label="Masofa" />
      </label>

      <div className="relative mt-4 h-24 overflow-hidden rounded-xl border border-lab-3 bg-[#0b0e14]">
        <div className="absolute top-1/2 right-10 left-10 h-1 -translate-y-1/2 rounded bg-sky-900/60" />
        <span className="absolute top-1/2 left-2 -translate-y-1/2 text-[10px] text-amber">Alisa</span>
        <span className="absolute top-1/2 right-2 -translate-y-1/2 text-[10px] text-neon">Bob</span>
        <div className="absolute inset-y-0 right-10 left-10">
          {LOST.map((lostAt, k) => {
            const ok = k < survivors;
            return (
              <motion.span
                key={`${k}-${ok}`}
                className={`absolute top-1/2 -mt-1 h-2 w-2 rounded-full ${ok ? "bg-amber shadow-[0_0_6px_#fbbf24]" : "bg-amber/80"}`}
                style={{ marginTop: `${((k % 5) - 2) * 5 - 4}px` }}
                initial={{ left: "0%", opacity: 0 }}
                animate={ok ? { left: ["0%", "100%"], opacity: [0, 1, 1, 0] } : { left: ["0%", `${lostAt * 100}%`], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: ok ? 2.6 : 2.6 * lostAt,
                  delay: k * 0.09,
                  repeat: Infinity,
                  repeatDelay: ok ? 0.3 : 0.3 + 2.6 * (1 - lostAt),
                  ease: "linear",
                  times: [0, 0.05, 0.92, 1],
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs text-slate-400">Yetib boradigan fotonlar ulushi</p>
          <p className="font-mono text-xl text-white">{T > 0.01 ? `${(T * 100).toFixed(T > 0.1 ? 0 : 1).replace(".", ",")}%` : fmtSmall(T)}</p>
        </div>
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs text-slate-400">Soniyasiga 1 mlrd foton yuborilsa, yetib keladi</p>
          <p className={`font-mono text-xl ${arrived >= 1 ? "text-neon" : "text-rose-300"}`}>{arrived >= 1 ? `${sci(arrived)} ta` : "1 tadan kam"}</p>
        </div>
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs text-slate-400">Bitta foton uchun kutish</p>
          <p className={`font-mono text-xl ${waitSec < 1 ? "text-neon" : waitSec < 86400 ? "text-amber" : "text-rose-300"}`}>{humanDuration(waitSec)}</p>
        </div>
      </div>

      <div className="relative mt-6 h-36">
        <div className="absolute top-4 right-0 left-0 h-1.5 rounded bg-gradient-to-r from-neon/60 via-amber/60 to-rose-500/60" />
        <motion.div className="absolute top-1 -translate-x-1/2" animate={{ left: `${pos(km)}%` }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
          <div className="h-5 w-5 rounded-full border-2 border-white bg-lab" />
        </motion.div>
        {MILESTONES.map((m, k) => (
          <button
            key={m.year + m.km}
            type="button"
            onClick={() => setLg(Math.log10(m.km))}
            className="group absolute -translate-x-1/2 text-center"
            style={{ left: `${pos(m.km)}%`, top: `${28 + (k % 3) * 34}px` }}
          >
            <span className={`mx-auto block h-2 w-2 rounded-full ${m.book ? "bg-amber" : "bg-sky-300"}`} />
            <span className="mt-0.5 block font-mono text-[10px] text-slate-300 group-hover:text-white">{m.year}</span>
          </button>
        ))}
      </div>
      <ul className="mt-1 grid gap-1 text-[11px] text-slate-400 sm:grid-cols-2">
        {MILESTONES.map((m) => (
          <li key={m.year + m.t} className="flex gap-2">
            <span className={`font-mono ${m.book ? "text-amber" : "text-sky-300"}`}>{m.year}</span>
            <span>
              {m.t}
              {!m.book && <span className="text-slate-600"> · kitobdan tashqari</span>}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Hisob: zamonaviy optik tola har kilometrda 0,2 dB yo‘qotadi, ya’ni har 50 km da fotonlarning 90 foizi yo‘qoladi. Oddiy internetda signal har necha o‘n
        kilometrda kuchaytiriladi, kvant aloqada esa buning iloji yo‘q: kuchaytirish — nusxa olish, nusxa olish esa fotonni o‘lchash demakdir.
      </p>
    </div>
  );
}
