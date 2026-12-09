"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { groupDigits, sci } from "@/lib/cipher";

type Mode = "bank" | "mesh" | "public";

const MODES: { id: Mode; label: string }[] = [
  { id: "bank", label: "Bank ↔ mijozlar" },
  { id: "mesh", label: "Hamma ↔ hamma" },
  { id: "public", label: "Ochiq kalit (kelajak)" },
];

const CX = 210;
const CY = 150;
const R = 118;

const pairs = (n: number) => (n * (n - 1)) / 2;
const big = (n: number) => (n < 1e7 ? groupDigits(Math.round(n)) : sci(n));

/** Kalit taqsimlash: tarmoq o‘sgan sari kalitlar va kuryerlar soni qanday o‘sadi. */
export function CourierNetwork() {
  const [mode, setMode] = useState<Mode>("bank");
  const [n, setN] = useState(8);
  const [eve, setEve] = useState(false);

  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: +(CX + R * Math.cos(a)).toFixed(1), y: +(CY + R * Math.sin(a)).toFixed(1) };
  });

  const keys = mode === "bank" ? n : mode === "mesh" ? pairs(n + 1) : n + 1;
  const trips = mode === "public" ? 0 : keys;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex flex-wrap rounded-lg border border-lab-3 p-0.5 text-xs">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-md px-3 py-1.5 transition ${mode === m.id ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {m.label}
            </button>
          ))}
        </div>
        {mode !== "public" && (
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={eve} onChange={(e) => setEve(e.target.checked)} className="accent-rose-400" />
            Eva bitta kuryerni ushlaydi
          </label>
        )}
      </div>

      <label className="mt-4 flex items-center gap-3 text-xs text-slate-400">
        Mijozlar soni: <b className="w-6 font-mono text-base text-white">{n}</b>
        <input type="range" min={2} max={24} value={n} onChange={(e) => setN(+e.target.value)} className="flex-1 accent-neon" />
      </label>

      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_15rem]">
        <svg viewBox="0 0 420 300" className="w-full rounded-xl border border-lab-3 bg-[#0b0e14]" role="img" aria-label="Kalit taqsimlash tarmog‘i">
          {/* chiziqlar */}
          {mode === "bank" &&
            pts.map((p, i) => (
              <line key={`l${i}`} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={eve && i === 0 ? "#fb7185" : "#334155"} strokeWidth={eve && i === 0 ? 2 : 1} />
            ))}
          {mode === "mesh" &&
            [{ x: CX, y: CY }, ...pts].flatMap((a, i, all) =>
              all.slice(i + 1).map((b, j) => (
                <line
                  key={`m${i}-${j}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={eve && i === 0 && j === 0 ? "#fb7185" : "#5eead4"}
                  strokeOpacity={eve && i === 0 && j === 0 ? 1 : Math.max(0.08, 0.5 - n / 60)}
                  strokeWidth={eve && i === 0 && j === 0 ? 2 : 1}
                />
              )),
            )}
          {mode === "public" &&
            pts.map((p, i) => (
              <motion.line
                key={`p${i}`}
                x1={p.x}
                y1={p.y}
                x2={CX}
                y2={CY}
                stroke="#5eead4"
                strokeOpacity={0.35}
                strokeDasharray="3 5"
                animate={{ strokeDashoffset: [0, -16] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              />
            ))}

          {/* kuryerlar */}
          {mode === "bank" &&
            pts.map((p, i) => (
              <motion.g
                key={`c${i}-${n}`}
                initial={{ x: CX, y: CY, opacity: 0 }}
                animate={{ x: [CX, p.x, CX], y: [CY, p.y, CY], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 2.6, delay: (i * 2.6) / n, ease: "easeInOut" }}
              >
                <rect x={-6} y={-4} width={12} height={9} rx={1.5} className={eve && i === 0 ? "fill-rose-400" : "fill-amber"} />
                <rect x={-2.5} y={-6.5} width={5} height={3} rx={1} fill="none" stroke={eve && i === 0 ? "#fb7185" : "#fbbf24"} strokeWidth={1.2} />
              </motion.g>
            ))}

          {/* tugunlar */}
          {pts.map((p, i) => (
            <g key={`n${i}`}>
              <circle cx={p.x} cy={p.y} r={9} className={eve && i === 0 && mode !== "public" ? "fill-rose-500/30 stroke-rose-400" : "fill-lab-2 stroke-slate-400"} strokeWidth={1.2} />
              <text x={p.x} y={p.y + 3.5} textAnchor="middle" className="fill-slate-200 font-mono text-[9px]">
                {i + 1}
              </text>
            </g>
          ))}
          <g>
            <rect x={CX - 24} y={CY - 15} width={48} height={30} rx={6} className={mode === "public" ? "fill-neon/15 stroke-neon" : "fill-amber/15 stroke-amber"} strokeWidth={1.4} />
            <text x={CX} y={CY + 4} textAnchor="middle" className={`font-sans text-[10px] font-semibold ${mode === "public" ? "fill-neon" : "fill-amber"}`}>
              {mode === "public" ? "katalog" : "BANK"}
            </text>
          </g>
        </svg>

        <div className="space-y-2 text-sm">
          <Stat label="Kerakli kalitlar" value={big(keys)} tone={mode === "public" ? "neon" : "amber"} sub={mode === "public" ? "hammasi ochiq e’lon qilinadi" : "har biri sir saqlanishi kerak"} />
          <Stat label="Har hafta kuryer safari" value={big(trips)} tone={trips ? "amber" : "neon"} sub={trips ? "har bir yangi kalit — yangi safar" : "hech kim hech narsa tashimaydi"} />
          {mode !== "public" && (
            <p className={`rounded-lg border p-2.5 text-xs leading-relaxed ${eve ? "border-rose-400/40 bg-rose-500/10 text-rose-200" : "border-lab-3 text-slate-400"}`}>
              {eve
                ? mode === "bank"
                  ? "Eva 1-mijozga ketayotgan kuryerni ushladi. Endi u bank bilan shu mijozning bir haftalik barcha yozishmalarini o‘qiy oladi — va hech kim buni sezmaydi."
                  : "Eva bitta juftlikning kalitini qo‘lga kiritdi. Kalitlar qancha ko‘p bo‘lsa, ulardan birini o‘g‘irlash shuncha oson."
                : "Shifr qanchalik mustahkam bo‘lmasin, eng zaif bo‘g‘in — kalitni olib boradigan odam."}
            </p>
          )}
          {mode === "public" && (
            <p className="rounded-lg border border-neon/30 bg-neon/5 p-2.5 text-xs leading-relaxed text-slate-300">
              Har kim bitta ochiq kalitini katalogga yozib qo‘yadi. Uni Eva ham o‘qishi mumkin — bu xavfli emas. Bu bobning oxirigacha shu sehr qanday ishlashini
              ko‘ramiz.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left font-mono text-xs">
          <thead className="text-slate-500">
            <tr>
              <th className="py-1 font-normal">Tarmoqdagi odamlar</th>
              <th className="py-1 font-normal">Har juftga alohida kalit</th>
              <th className="py-1 font-normal">Ochiq kalitlar</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            {[10, 1000, 1e6, 1e9].map((k) => (
              <tr key={k} className="border-t border-lab-3">
                <td className="py-1.5">{big(k)}</td>
                <td className="py-1.5 text-amber">{big(pairs(k))}</td>
                <td className="py-1.5 text-neon">{big(k)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: "neon" | "amber" }) {
  return (
    <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <motion.p key={value} initial={{ scale: 1.15, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className={`font-mono text-2xl font-semibold ${tone === "neon" ? "text-neon" : "text-amber"}`}>
        {value}
      </motion.p>
      <p className="text-[11px] text-slate-500">{sub}</p>
    </div>
  );
}
