"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const MSG = "ERTAGA SOAT 6 DA HUJUM";
const GIBBERISH = "QXVRT LMOAP ZEKWN";

const RECEIVERS = [
  { id: "ship", x: 480, y: 52, label: "O‘z kemamiz", own: true, wire: false },
  { id: "unit", x: 470, y: 230, label: "O‘z bo‘linmamiz", own: true, wire: true },
  { id: "enemy", x: 260, y: 232, label: "Dushman tinglash posti", own: false, wire: false },
];

/** Sim bo‘ylab yuguradigan signal uchun Bezye egri chizig‘idagi nuqtalar. */
const WIRE_PTS = (() => {
  const P = [
    [110, 165],
    [250, 165],
    [300, 230],
    [450, 230],
  ];
  const x: number[] = [];
  const y: number[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3;
    x.push(Math.round(a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0]));
    y.push(Math.round(a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]));
  }
  return { x, y };
})();

/** Telegraf simi va radio: radio hammaga yetib boradi — dushmanga ham. */
export function RadioWaves() {
  const [mode, setMode] = useState<"wire" | "radio">("radio");
  const [enc, setEnc] = useState(false);
  const [n, setN] = useState(0);

  const gets = (r: (typeof RECEIVERS)[number]) => (mode === "radio" ? true : r.wire);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {[
            { v: "wire" as const, l: "Telegraf (sim orqali)" },
            { v: "radio" as const, l: "Radio (simsiz)" },
          ].map((o) => (
            <button key={o.v} type="button" onClick={() => { setMode(o.v); setN((x) => x + 1); }} className={`rounded-md px-3 py-1.5 transition ${mode === o.v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
              {o.l}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setEnc((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-sm transition ${enc ? "border-amber bg-amber/15 text-amber" : "border-lab-3 bg-lab-2 text-slate-300 hover:text-white"}`}
        >
          Shifrlash: {enc ? "yoqilgan" : "o‘chirilgan"}
        </button>
        <button type="button" onClick={() => setN((x) => x + 1)} className="rounded-lg border border-lab-3 bg-lab-2 px-3 py-1.5 text-sm text-slate-300 hover:text-white">
          ↻ Qayta yuborish
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 600 300" className="mx-auto w-full max-w-2xl min-w-[460px] rounded-xl bg-[#0b0f16]" role="img" aria-label="Radio to‘lqinlari va qabul qiluvchilar">
          {/* dengiz va quruqlik */}
          <path d="M340 0 L600 0 L600 150 Q 520 170 440 135 Q 370 100 340 0 Z" className="fill-sky-900/40" />
          <text x={548} y={130} className="fill-sky-300/50 text-[11px]">dengiz</text>

          {/* sim */}
          {mode === "wire" && (
            <>
              <path d="M110 165 C 250 165 300 230 450 230" fill="none" className="stroke-slate-500" strokeWidth={2} strokeDasharray="5 4" />
              <motion.circle key={`p${n}`} r={5} className="fill-amber" initial={{ cx: WIRE_PTS.x[0], cy: WIRE_PTS.y[0] }} animate={{ cx: WIRE_PTS.x, cy: WIRE_PTS.y }} transition={{ duration: 1.6, ease: "linear" }} />
            </>
          )}

          {/* to‘lqinlar */}
          {mode === "radio" &&
            [0, 1, 2].map((i) => (
              <motion.circle
                key={`${n}-${i}`}
                cx={100}
                cy={140}
                fill="none"
                className="stroke-neon"
                strokeWidth={2}
                initial={{ r: 10, opacity: 0.9 }}
                animate={{ r: 460, opacity: 0 }}
                transition={{ duration: 3, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
              />
            ))}

          {/* shtab */}
          <rect x={70} y={150} width={60} height={40} rx={4} className="fill-lab-3 stroke-slate-500" />
          <line x1={100} y1={150} x2={100} y2={110} className="stroke-slate-300" strokeWidth={2} />
          <path d="M88 118 L100 104 L112 118" fill="none" className="stroke-slate-300" strokeWidth={2} />
          <text x={100} y={208} textAnchor="middle" className="fill-slate-300 text-[11px]">Shtab</text>

          {RECEIVERS.map((r) => {
            const ok = gets(r);
            return (
              <g key={r.id}>
                <motion.circle
                  cx={r.x}
                  cy={r.y}
                  r={22}
                  initial={false}
                  animate={{ fill: ok ? (r.own ? "rgba(94,234,212,0.18)" : "rgba(251,113,133,0.2)") : "rgba(51,65,85,0.3)" }}
                  transition={{ delay: ok ? 1.2 : 0 }}
                  className={r.own ? "stroke-neon/60" : "stroke-rose-400/70"}
                  strokeWidth={2}
                />
                <text x={r.x} y={r.y + 6} textAnchor="middle" className="text-[18px]">
                  {r.id === "ship" ? "🚢" : r.id === "unit" ? "⛺" : "🎧"}
                </text>
                <text x={r.x} y={r.y + 38} textAnchor="middle" className={`text-[11px] ${r.own ? "fill-slate-300" : "fill-rose-300"}`}>
                  {r.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {RECEIVERS.map((r) => {
          const ok = gets(r);
          const text = !ok ? null : r.own ? MSG : enc ? GIBBERISH : MSG;
          return (
            <div key={r.id} className={`rounded-xl border p-3 text-sm ${!r.own && ok && !enc ? "border-rose-400/60 bg-rose-500/10" : "border-lab-3 bg-lab-2"}`}>
              <p className="text-xs text-slate-500">{r.label}</p>
              <AnimatePresence mode="wait">
                <motion.p key={`${mode}-${enc}-${n}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: ok ? 1.2 : 0 }} className={`mt-1 font-mono text-xs ${text ? (r.own ? "text-neon" : enc ? "text-slate-400" : "font-bold text-rose-200") : "text-slate-600"}`}>
                  {text ?? (r.id === "ship" ? "sim dengizga yetmaydi ✕" : "hech narsa eshitmadi")}
                </motion.p>
              </AnimatePresence>
              {r.own && ok && enc && <p className="mt-1 text-[0.65rem] text-slate-500">kaliti bor — ochdi</p>}
              {!r.own && ok && <p className="mt-1 text-[0.65rem] text-slate-500">{enc ? "kaliti yo‘q — tushunmadi" : "rejani bilib oldi!"}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
