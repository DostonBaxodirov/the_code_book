"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { UNIVERSE_AGE_YEARS, factorial, groupDigits, sci } from "@/lib/cipher";

/** p ta kabel bilan 26 harfdan p juftlik tanlash usullari: 26! / ((26−2p)! · p! · 2^p). */
function plugWays(p: number): bigint {
  return factorial(26) / (factorial(26 - 2 * p) * factorial(p) * BigInt(2) ** BigInt(p));
}

const PRESETS = [
  { label: "1930-yillar: 3 rotor, 6 kabel", five: false, cables: 6 },
  { label: "1939-yil: 5 tadan 3 rotor, 10 kabel", five: true, cables: 10 },
];

/** Enigma kalitlari sonini hisoblash. */
export function KeySpace() {
  const [five, setFive] = useState(false);
  const [cables, setCables] = useState(6);

  const orient = BigInt(26 ** 3);
  const arr = BigInt(five ? 60 : 6);
  const plug = plugWays(cables);
  const total = orient * arr * plug;
  const totalNum = Number(total);
  const years = totalNum / (60 * 24 * 365.25);

  const factors = [
    { label: "Rotorlar holati", formula: "26 × 26 × 26", value: orient, color: "bg-neon", text: "text-neon" },
    { label: "Rotorlar tartibi", formula: five ? "5 × 4 × 3" : "3 × 2 × 1", value: arr, color: "bg-sky-400", text: "text-sky-300" },
    { label: "Kommutatsiya platasi", formula: `${cables} juft kabel`, value: plug, color: "bg-amber", text: "text-amber" },
  ];
  const logTotal = Math.log10(totalNum);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFive(p.five);
              setCables(p.cables);
            }}
            className={`rounded-lg border px-3 py-1.5 text-sm transition ${five === p.five && cables === p.cables ? "border-neon bg-neon/15 text-neon" : "border-lab-3 bg-lab-2 text-slate-300 hover:text-white"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-slate-400">
          Plata kabellari: <b className="font-mono text-amber">{cables}</b>
          <input type="range" min={0} max={13} value={cables} onChange={(e) => setCables(Number(e.target.value))} className="mt-3 w-full" />
        </label>
        <div className="text-sm text-slate-400">
          Rotorlar to‘plami:
          <div className="mt-2 flex rounded-lg border border-lab-3 bg-lab-2 p-1">
            {[false, true].map((v) => (
              <button key={String(v)} type="button" onClick={() => setFive(v)} className={`flex-1 rounded-md px-3 py-1.5 transition ${five === v ? "bg-sky-400 text-lab" : "text-slate-300 hover:text-white"}`}>
                {v ? "5 tadan 3 tasi" : "3 ta rotor"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {factors.map((f, i) => (
          <div key={f.label} className="relative rounded-xl bg-lab-2 p-4">
            {i > 0 && <span className="absolute top-1/2 -left-3 hidden -translate-y-1/2 text-xl text-slate-500 sm:block">×</span>}
            <p className="text-xs tracking-wider text-slate-500 uppercase">{f.label}</p>
            <p className={`mt-1 font-mono text-lg font-bold break-all ${f.text}`}>{groupDigits(f.value)}</p>
            <p className="text-xs text-slate-500">{f.formula}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-lab-3 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Har bir omilning ulushi (o‘nlik darajalarda)</p>
        <div className="mt-3 flex h-6 overflow-hidden rounded-full bg-lab-3">
          {factors.map((f) => {
            const w = (Math.log10(Number(f.value)) / logTotal) * 100;
            return <motion.div key={f.label} className={`h-full ${f.color}`} animate={{ width: `${Math.max(w, 0)}%` }} transition={{ type: "spring", stiffness: 80, damping: 16 }} title={f.label} />;
          })}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Plata eng katta hissa qo‘shadi, lekin u yolg‘iz o‘zi oddiy monoalifboli almashtirish bo‘lib qolardi. Rotorlar esa shifr alifbosini har harfda o‘zgartiradi.
        </p>
      </div>

      <div className="mt-5 rounded-xl bg-gradient-to-br from-lab-2 to-lab-3 p-5 text-center">
        <p className="text-sm text-slate-400">Jami kalitlar soni</p>
        <p className="mt-1 font-mono text-2xl font-bold break-all text-white sm:text-3xl">{groupDigits(total)}</p>
        <p className="mt-1 font-mono text-sm text-amber">≈ {sci(totalNum)}</p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          Har daqiqada bitta kalitni tekshirsangiz: <b className="text-white">{years < 1 ? `${Math.round(totalNum / 1440)} kun` : `${sci(years)} yil`}</b>.
          {years > UNIVERSE_AGE_YEARS && (
            <>
              {" "}Bu koinot yoshidan <b className="text-amber">{sci(years / UNIVERSE_AGE_YEARS)}</b> marta ko‘p!
            </>
          )}
        </p>
        {cables === 11 && <p className="mt-2 text-xs text-neon">Qiziq: 11 ta kabel platadagi variantlarning eng ko‘p sonini beradi. Kabel ko‘paygan sari son yana kamaya boshlaydi.</p>}
      </div>
    </div>
  );
}
