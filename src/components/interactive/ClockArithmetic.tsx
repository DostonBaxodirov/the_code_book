"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Op = "+" | "×";

const PRESETS: { n: number; a: number; b: number; op: Op; note: string }[] = [
  { n: 7, a: 2, b: 3, op: "+", note: "oddiydek" },
  { n: 7, a: 2, b: 6, op: "+", note: "halqadan o‘tadi" },
  { n: 7, a: 6, b: 5, op: "+", note: "" },
  { n: 12, a: 9, b: 8, op: "+", note: "soat" },
  { n: 13, a: 11, b: 9, op: "×", note: "ko‘paytirish" },
];

const C = 120;
const R = 92;

/** Soat arifmetikasi: sonlar halqa bo‘ylab aylanadi. */
export function ClockArithmetic() {
  const [n, setN] = useState(7);
  const [a, setA] = useState(2);
  const [b, setB] = useState(6);
  const [op, setOp] = useState<Op>("+");
  const [hops, setHops] = useState(0);
  const [running, setRunning] = useState(false);

  const hopSize = op === "+" ? 1 : a;
  const totalHops = b;
  const start = op === "+" ? a : 0;
  const total = op === "+" ? a + b : a * b;
  const result = total % n;
  const pos = start + hops * hopSize; // halqadan o‘tgan holda
  const done = hops >= totalHops && !running;

  useEffect(() => {
    if (!running) return;
    const delay = Math.max(70, Math.min(420, 2600 / Math.max(1, totalHops)));
    const t = setTimeout(() => {
      setHops(hops + 1);
      if (hops + 1 >= totalHops) setRunning(false);
    }, delay);
    return () => clearTimeout(t);
  }, [running, hops, totalHops]);

  function load(p: (typeof PRESETS)[number]) {
    setN(p.n);
    setA(p.a);
    setB(p.b);
    setOp(p.op);
    setHops(0);
    setRunning(false);
  }

  function run() {
    setHops(0);
    setRunning(totalHops > 0);
  }

  function edit(fn: () => void) {
    fn();
    setHops(0);
    setRunning(false);
  }

  const angle = (k: number) => (k / n) * 360;
  const xy = (k: number, r: number) => {
    const t = ((k / n) * 360 - 90) * (Math.PI / 180);
    return { x: +(C + r * Math.cos(t)).toFixed(1), y: +(C + r * Math.sin(t)).toFixed(1) };
  };
  const visited = new Set(Array.from({ length: hops + 1 }, (_, h) => (start + h * hopSize) % n));
  const cur = pos % n;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={`${p.a}${p.op}${p.b}m${p.n}`}
            type="button"
            onClick={() => load(p)}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${p.n === n && p.a === a && p.b === b && p.op === op ? "border-neon bg-neon/10 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {p.a} {p.op} {p.b} (mod {p.n}){p.note && <span className="ml-1 font-sans text-slate-500">· {p.note}</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-[17rem_1fr]">
        <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-[17rem]" role="img" aria-label={`mod ${n} soat`}>
          <circle cx={C} cy={C} r={R + 18} className="fill-[#0b0e14] stroke-lab-3" strokeWidth={2} />
          {Array.from({ length: n }, (_, k) => {
            const p = xy(k, R);
            const isCur = k === cur;
            return (
              <g key={`t${k}`}>
                <circle cx={p.x} cy={p.y} r={13} className={isCur ? "fill-neon" : visited.has(k) && hops > 0 ? "fill-neon/20" : "fill-lab-2"} />
                <text x={p.x} y={p.y + 4} textAnchor="middle" className={`font-mono text-[12px] font-semibold ${isCur ? "fill-lab" : "fill-slate-200"}`}>
                  {k}
                </text>
              </g>
            );
          })}
          {/* ko‘rinmas doira g ning markazini soat markaziga to‘g‘rilaydi — aylanish shu nuqta atrofida bo‘ladi */}
          <motion.g initial={false} animate={{ rotate: angle(pos) }} transition={{ duration: running ? 0.25 : 0.4, ease: "easeOut" }}>
            <circle cx={C} cy={C} r={R - 20} fill="transparent" />
            <line x1={C} y1={C} x2={C} y2={C - R + 20} stroke="#5eead4" strokeWidth={3} strokeLinecap="round" />
          </motion.g>
          <circle cx={C} cy={C} r={5} className="fill-neon" />
          <text x={C} y={C + 30} textAnchor="middle" className="fill-slate-500 font-mono text-[11px]">
            mod {n}
          </text>
        </svg>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-3 text-xs text-slate-400 sm:grid-cols-4">
            <label>
              Modul n
              <input type="number" min={2} max={13} value={n} onChange={(e) => edit(() => setN(Math.min(13, Math.max(2, +e.target.value || 2))))} className="mt-1 w-full rounded-md border border-lab-3 bg-lab-2 px-2 py-1.5 font-mono text-white" />
            </label>
            <label>
              a
              <input type="number" min={0} max={20} value={a} onChange={(e) => edit(() => setA(Math.min(20, Math.max(0, +e.target.value || 0))))} className="mt-1 w-full rounded-md border border-lab-3 bg-lab-2 px-2 py-1.5 font-mono text-white" />
            </label>
            <label>
              b
              <input type="number" min={0} max={20} value={b} onChange={(e) => edit(() => setB(Math.min(20, Math.max(0, +e.target.value || 0))))} className="mt-1 w-full rounded-md border border-lab-3 bg-lab-2 px-2 py-1.5 font-mono text-white" />
            </label>
            <label>
              Amal
              <select value={op} onChange={(e) => edit(() => setOp(e.target.value as Op))} className="mt-1 w-full rounded-md border border-lab-3 bg-lab-2 px-2 py-1.5 font-mono text-white">
                <option value="+">+</option>
                <option value="×">×</option>
              </select>
            </label>
          </div>

          <div className="mt-4">
            <LabButton onClick={run} disabled={running}>
              ▶ {op === "+" ? `${a} dan boshlab ${b} qadam yurish` : `0 dan ${a} qadamdan ${b} marta sakrash`}
            </LabButton>
          </div>

          <div className="mt-4 rounded-lg bg-[#0b0e14] p-3 font-mono text-sm leading-relaxed">
            <p className="text-slate-400">
              qadam: <span className="text-white">{hops}</span> / {totalHops} · aylanishlar: <span className="text-white">{Math.floor(pos / n)}</span>
            </p>
            <AnimatePresence>
              {done && hops > 0 && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 space-y-0.5">
                  <p className="text-slate-300">
                    oddiy arifmetika: {a} {op} {b} = {total}
                  </p>
                  <p className="text-slate-300">
                    {total} ÷ {n} = {Math.floor(total / n)}, qoldiq <b className="text-amber">{result}</b>
                  </p>
                  <p className="text-lg text-neon">
                    {a} {op} {b} = {result} (mod {n})
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
