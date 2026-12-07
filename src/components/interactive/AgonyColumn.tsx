"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { caesar } from "@/lib/cipher";

const SHIFT = 7;

const ADS = [
  {
    day: "Dushanba",
    from: "Oksforddagi talaba",
    plain: "Ketringa: juma kuni tunda bog darvozasi oldida kut. Birga qochamiz. Hech kimga aytma. Charli",
    note: "Talaba sevgilisiga yashirincha qochib ketishni taklif qilyapti.",
  },
  {
    day: "Payshanba",
    from: "Charlz Uitston (imzosiz)",
    plain: "Charli va Ketringa: shoshilmanglar. Bu ish ikkalangizni baxtsiz qiladi. Avval ota-onangiz bilan gaplashing",
    note: "Shifrni ochgan Uitston xuddi o‘sha shifrda maslahat beryapti!",
  },
] as const;

/** Viktoriya davri gazetasidagi «iztirob ustuni»: Sezar shifridagi sevgi e’lonlari. */
export function AgonyColumn() {
  const [s, setS] = useState(0);
  const solved = s === SHIFT;

  return (
    <div>
      <label className="block text-sm text-slate-300">
        Siljishni tanlab, e’lonlarni oching: <b className="font-mono text-neon">{s}</b>
        <input type="range" min={0} max={25} value={s} onChange={(e) => setS(Number(e.target.value))} className="mt-3 w-full" />
      </label>

      <div className="mt-5 rounded-lg bg-paper p-5 text-ink shadow-inner sm:p-7">
        <div className="border-y-4 border-double border-ink/70 py-2 text-center">
          <p className="font-display text-2xl font-black tracking-wide sm:text-3xl">KUNDALIK XABARNOMA</p>
          <p className="font-sans text-[0.65rem] tracking-[0.3em] text-ink-soft uppercase">London · 1850-yillar · Shaxsiy e’lonlar</p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {ADS.map((ad, i) => (
            <div key={ad.day} className="border-r-0 border-ink/20 font-serif text-[0.95rem] leading-snug sm:border-r sm:pr-4">
              <p className="font-sans text-[0.65rem] tracking-widest text-ink-soft uppercase">{ad.day}</p>
              <p className={`mt-1 font-mono text-sm break-words ${solved ? "text-crimson" : ""}`}>
                {s === 0 ? caesar(ad.plain, SHIFT) : caesar(caesar(ad.plain, SHIFT), -s, false)}
              </p>
              <AnimatePresence>
                {solved && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ delay: 0.15 * i }}
                    className="mt-2 overflow-hidden font-sans text-xs text-ink-soft"
                  >
                    <b>{ad.from}.</b> {ad.note}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
          <div className="font-serif text-[0.95rem] leading-snug">
            <p className="font-sans text-[0.65rem] tracking-widest text-ink-soft uppercase">Shanba</p>
            <AnimatePresence mode="wait">
              {solved ? (
                <motion.div key="open" initial={{ opacity: 0, rotate: -2 }} animate={{ opacity: 1, rotate: 0 }} transition={{ delay: 0.4 }}>
                  <p className="mt-1 italic">«Aziz Charli, boshqa yozma. Shifrimiz fosh bo‘ldi.»</p>
                  <p className="mt-2 font-sans text-xs text-ink-soft">
                    <b>Qizning javobi</b> — endi shifrsiz, ochiq matnda.
                  </p>
                </motion.div>
              ) : (
                <motion.p key="wait" exit={{ opacity: 0 }} className="mt-1 text-ink-soft/60 italic">
                  (Bu e’lon keyinroq chiqadi…)
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        E’lonlar matni voqeani tasvirlash uchun o‘zimiz tuzgan namuna; tarixiy e’lonlarning asl matni boshqacha bo‘lgan.
      </p>
    </div>
  );
}
