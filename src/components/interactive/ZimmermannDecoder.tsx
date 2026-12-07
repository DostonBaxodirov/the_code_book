"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { mulberry32 } from "@/lib/cipher";

type Group = { w: string; opts?: string[]; hint?: string };

/** Telegramma mazmunining o‘zbekcha qisqa bayoni, kod guruhlariga bo‘lingan. */
const GROUPS: Group[] = [
  { w: "Biz" },
  { w: "AQShni" },
  { w: "betaraf", opts: ["dushman", "betaraf", "ittifoqchi"], hint: "Keyingi gap: «agar bu amalga oshmasa…» — demak, Germaniya Amerikani urushdan chetda saqlamoqchi." },
  { w: "saqlashga harakat qilamiz." },
  { w: "Agar bu amalga oshmasa," },
  { w: "Meksikaga", opts: ["Yaponiyaga", "Meksikaga", "Ispaniyaga"], hint: "Pastroqda yana «Meksika» so‘zi bor va yo‘qotilgan yerlar Amerika janubida." },
  { w: "ittifoq", opts: ["ittifoq", "savdo", "urush"], hint: "Keyin shartlar keladi: birga urushish, birga sulh tuzish — bu ittifoq." },
  { w: "taklif qilamiz:" },
  { w: "birga urushamiz," },
  { w: "birga sulh tuzamiz,", opts: ["birga sulh tuzamiz,", "birga savdo qilamiz,", "birga ko‘chamiz,"], hint: "Diplomatik matnlarda «birga urush» va «birga sulh» doim juft keladi." },
  { w: "saxiy moliyaviy yordam beramiz." },
  { w: "Meksika" },
  { w: "Texas,", opts: ["Kanada,", "Kuba,", "Texas,"], hint: "Ro‘yxatda Nyu-Meksiko va Arizona bor — bular AQShga o‘tib ketgan sobiq Meksika yerlari." },
  { w: "Nyu-Meksiko" },
  { w: "va Arizonadagi" },
  { w: "yo‘qotilgan yerlarini" },
  { w: "qaytarib oladi." },
  { w: "Tsimmerman" },
];

const rnd = mulberry32(1917);
/** Kod raqamlari shu sahifa uchun o‘ylab topilgan (asl telegrammadagi raqamlar emas). */
const CODES = GROUPS.map(() => String(10000 + Math.floor(rnd() * 89999)));

/** Tsimmerman telegrammasi: kod kitobining bir qismi ma’lum — qolganini kontekstdan topamiz. */
export function ZimmermannDecoder() {
  const [solved, setSolved] = useState<Record<number, boolean>>({});
  const [wrong, setWrong] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const unknown = GROUPS.map((g, i) => (g.opts ? i : -1)).filter((i) => i >= 0);
  const nSolved = unknown.filter((i) => solved[i]).length;
  const knownCount = GROUPS.length - unknown.length + nSolved;
  const done = nSolved === unknown.length;

  function choose(i: number, w: string) {
    if (w === GROUPS[i].w) {
      setSolved({ ...solved, [i]: true });
      setWrong(null);
      setActive(null);
    } else setWrong(i);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Ochilgan guruhlar: <b className="font-mono text-white">{knownCount}</b> / {GROUPS.length}
        </p>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-lab-3">
          <motion.div className="h-full bg-gradient-to-r from-amber to-neon" animate={{ width: `${(knownCount / GROUPS.length) * 100}%` }} />
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-[#c8b48a]/30 bg-[#f3ead3] p-4 text-ink shadow-inner">
        <p className="mb-3 text-center font-mono text-[0.65rem] tracking-[0.3em] text-ink-soft uppercase">Telegramma · Berlin → Vashington → Mexiko</p>
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((g, i) => {
            const isUnknown = !!g.opts && !solved[i];
            return (
              <button
                key={i}
                type="button"
                disabled={!isUnknown}
                onClick={() => setActive(active === i ? null : i)}
                className={`flex min-w-[4.5rem] flex-col items-center rounded-md border px-2 py-1 transition ${
                  isUnknown ? (active === i ? "border-crimson bg-crimson/10" : "border-crimson/40 bg-white/60 hover:border-crimson") : "border-ink/10 bg-white/40"
                }`}
              >
                <span className="font-mono text-[0.7rem] text-ink-soft">{CODES[i]}</span>
                <AnimatePresence mode="wait">
                  <motion.span key={isUnknown ? "q" : "w"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className={`font-serif text-sm ${isUnknown ? "font-bold text-crimson" : g.opts ? "font-semibold text-emerald-800" : "text-ink"}`}>
                    {isUnknown ? "?" : g.w}
                  </motion.span>
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {active !== null && (
          <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl bg-lab-2 p-4">
            <p className="text-sm text-slate-300">
              <b className="font-mono text-amber">{CODES[active]}</b> guruhi nimani anglatadi? Atrofdagi so‘zlarga qarang.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GROUPS[active].opts!.map((o) => (
                <button key={o} type="button" onClick={() => choose(active, o)} className="rounded-lg border border-lab-3 bg-lab px-3 py-1.5 text-sm text-slate-200 transition hover:border-neon">
                  {o}
                </button>
              ))}
            </div>
            {wrong === active && <p className="mt-3 text-sm text-rose-300">Mos kelmadi. Maslahat: {GROUPS[active].hint}</p>}
          </motion.div>
        )}
      </AnimatePresence>

      {!done && active === null && <p className="mt-3 text-xs text-slate-500">Qizil «?» belgili guruhlarni bosing. Qolganlari avvalgi telegrammalar tahlilidan allaqachon ma’lum.</p>}
      {done && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-xl border border-neon/40 bg-neon/10 p-4 text-sm leading-relaxed text-slate-200">
          Telegramma to‘liq ochildi! Montgomeri va de Grey ham xuddi shunday ishlagan: kod kitobining bir qismi avvalgi xabarlardan ma’lum edi, qolgan bo‘shliqlar esa
          kontekst va mantiq bilan to‘ldirildi. Bir necha soatda dastlabki parchalar, bir necha kunda esa butun reja aniq bo‘ldi.
        </motion.p>
      )}
    </div>
  );
}
