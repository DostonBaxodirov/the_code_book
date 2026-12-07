"use client";

import { motion } from "motion/react";
import { useState } from "react";

const COVER =
  "Shahar bozorida bu hafta narxlar yana o‘zgardi. Olma va nok arzonlashgan bo‘lsa-da, jo‘xori va bug‘doy qimmatlashdi. Savdogarlar ob-havo sovuq kelganini sabab qilib ko‘rsatmoqda. Temir yo‘l stansiyasi yonida yangi mehmonxona ochildi; uning egasi mehmonlarga issiq choy va tezkor xizmat va’da qilmoqda. Kechqurun shahar bog‘ida orkestr kuy chaladi, kirish esa hamma uchun bepul. Yakshanba kuni katta ot poygasi bo‘lib o‘tadi.";
const HIDDEN = "onajon sogman tez kelaman";

/** Yashirin harflarni ketma-ket tanlaymiz (o‘quvchi chapdan o‘ngga o‘qiydi). */
const PICKS = (() => {
  const target = HIDDEN.replace(/[^a-z]/g, "");
  const out: number[] = [];
  let j = 0;
  for (let i = 0; i < COVER.length && j < target.length; i++) {
    if (COVER[i].toLowerCase() === target[j]) {
      out.push(i);
      j++;
    }
  }
  return out;
})();
const PICKED = new Set(PICKS);

/** Teshikli harflar, bo‘sh joylar HIDDEN bo‘yicha qaytarilgan. */
const REVEALED = (() => {
  const found = PICKS.map((i) => COVER[i].toLowerCase());
  let k = 0;
  return HIDDEN.split("").map((ch) => (ch === " " ? " " : found[k++]));
})();

/** Teshikchali shifr: gazetadagi harflar ostiga igna bilan teshik ochiladi. */
export function Pinpricks() {
  const [light, setLight] = useState(false);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setLight((l) => !l)}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
            light ? "bg-amber text-lab" : "bg-neon text-lab hover:bg-teal-200"
          }`}
        >
          💡 {light ? "Gazetani stolga qo‘yish" : "Gazetani chiroqqa tutib ko‘rish"}
        </button>
        <span className="text-xs text-slate-500">Oddiy ko‘z bilan teshikchalar deyarli ko‘rinmaydi.</span>
      </div>

      <motion.div
        animate={{ backgroundColor: light ? "#2a2117" : "#f6efe0" }}
        transition={{ duration: 0.6 }}
        className="relative mt-4 overflow-hidden rounded-lg p-5 sm:p-7"
      >
        {light && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(251,191,36,0.18),transparent_65%)]"
          />
        )}
        <p className="font-sans text-[0.65rem] tracking-[0.3em] uppercase" style={{ color: light ? "#7c6a55" : "#5e4c3b" }}>
          Mahalliy yangiliklar
        </p>
        <p
          className="relative mt-2 font-serif text-[1.02rem] leading-[2.1] transition-colors duration-500"
          style={{ color: light ? "#6b5a45" : "#2a2017" }}
        >
          {COVER.split("").map((ch, i) =>
            PICKED.has(i) ? (
              <span key={i} className="relative">
                <span className={light ? "font-bold text-amber" : ""}>{ch}</span>
                <motion.span
                  aria-hidden
                  className="absolute -bottom-1 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full"
                  animate={{
                    backgroundColor: light ? "#fde68a" : "#b8a88c",
                    boxShadow: light ? "0 0 8px 3px rgba(253,230,138,0.9)" : "0 0 0 0 rgba(0,0,0,0)",
                    opacity: light ? 1 : 0.35,
                  }}
                  transition={{ delay: light ? (PICKS.indexOf(i) * 0.04) : 0 }}
                />
              </span>
            ) : (
              <span key={i}>{ch}</span>
            ),
          )}
        </p>
      </motion.div>

      <div className="mt-4 rounded-lg bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Teshikli harflar ketma-ket o‘qilganda</p>
        <p className="mt-2 min-h-8 font-mono text-xl tracking-[0.2em] text-amber">
          {light
            ? REVEALED.map((ch, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
                  {ch}
                </motion.span>
              ))
            : "…"}
        </p>
      </div>
    </div>
  );
}
