"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const N = 6;
const LOW = "abcdef";
const UP = "ABCDEF";
/** Boshlang‘ich simlar: a→B, b→A, c→D, d→F, e→E, f→C. */
const W = [1, 0, 3, 5, 4, 2];
/** Rotor r qadam aylanganda: har bir sim bir pog‘ona pastga suriladi. */
const enc = (i: number, r: number) => (W[(i - r + N * 10) % N] + r) % N;

const Y = (i: number) => 38 + i * 46;
const XK = 54;
const XS1 = 170;
const XS2 = 350;
const XL = 466;

/** Soddalashtirilgan Enigma: 6 harfli klaviatura, bitta aylanuvchi skrembler va chiroqlar paneli. */
export function Scrambler6() {
  const [rot, setRot] = useState(0);
  const [rotating, setRotating] = useState(true);
  const [active, setActive] = useState<{ i: number; o: number; r: number; n: number } | null>(null);
  const [history, setHistory] = useState<{ i: number; o: number }[]>([]);
  const [queue, setQueue] = useState<number[]>([]);

  function press(i: number) {
    const o = enc(i, rot);
    setActive({ i, o, r: rot, n: Date.now() });
    setHistory((h) => [...h, { i, o }].slice(-18));
    if (rotating) setRot((r) => (r + 1) % N);
  }

  useEffect(() => {
    if (queue.length === 0) return;
    const t = setTimeout(() => {
      press(queue[0]);
      setQueue((q) => q.slice(1));
    }, 750);
    return () => clearTimeout(t);
  });

  function reset() {
    setRot(0);
    setActive(null);
    setHistory([]);
    setQueue([]);
  }

  const curve = (a: number, b: number) =>
    `M${XS1},${Y(a)} C${(XS1 + XS2) / 2},${Y(a)} ${(XS1 + XS2) / 2},${Y(b)} ${XS2},${Y(b)}`;

  const bOutputs = history.filter((h) => h.i === 1).map((h) => UP[h.o]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {[
            { v: false, l: "Skrembler qo‘zg‘almas" },
            { v: true, l: "Har harfdan keyin aylanadi" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => {
                setRotating(o.v);
                reset();
              }}
              className={`rounded-md px-3 py-1.5 transition ${rotating === o.v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {o.l}
            </button>
          ))}
        </div>
        <LabButton
          variant="ghost"
          onClick={() => {
            reset();
            setQueue([1, 1, 1, 1, 1, 1]);
          }}
          disabled={queue.length > 0}
        >
          «b» ni 6 marta bosish
        </LabButton>
        <LabButton variant="ghost" onClick={reset}>
          Qayta boshlash
        </LabButton>
      </div>

      <div className="mt-5 overflow-x-auto">
        <svg viewBox="0 0 520 300" className="mx-auto w-full max-w-xl min-w-[420px]" role="img" aria-label="Klaviatura, skrembler va chiroqlar paneli">
          <text x={XK} y={14} textAnchor="middle" className="fill-slate-500 text-[11px]">klaviatura</text>
          <text x={(XS1 + XS2) / 2} y={14} textAnchor="middle" className="fill-slate-500 text-[11px]">
            skrembler · holat {rot}/{N}
          </text>
          <text x={XL} y={14} textAnchor="middle" className="fill-slate-500 text-[11px]">chiroqlar</text>

          <rect x={XS1} y={20} width={XS2 - XS1} height={262} rx={14} className="fill-lab-2 stroke-lab-3" strokeWidth={2} />

          {Array.from({ length: N }, (_, i) => (
            <g key={i}>
              <line x1={XK + 18} y1={Y(i)} x2={XS1} y2={Y(i)} className="stroke-slate-600" strokeWidth={1.5} />
              <line x1={XS2} y1={Y(i)} x2={XL - 18} y2={Y(i)} className="stroke-slate-600" strokeWidth={1.5} />
              <motion.path
                initial={false}
                animate={{ d: curve(i, enc(i, rot)) }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                fill="none"
                className="stroke-slate-500"
                strokeWidth={1.6}
              />
            </g>
          ))}

          <AnimatePresence>
            {active && (
              <motion.g key={active.n} initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.path
                  d={`M${XK + 18},${Y(active.i)} L${XS1},${Y(active.i)} ${curve(active.i, active.o).replace(/^M[^C]+/, "")} L${XL - 18},${Y(active.o)}`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.g>
            )}
          </AnimatePresence>

          {Array.from({ length: N }, (_, i) => {
            const lit = active?.o === i;
            const pressed = active?.i === i;
            return (
              <g key={`k${i}`}>
                <g onClick={() => queue.length === 0 && press(i)} className="cursor-pointer" role="button" aria-label={`${LOW[i]} tugmasi`}>
                  <circle cx={XK} cy={Y(i)} r={17} className={pressed ? "fill-amber/25 stroke-amber" : "fill-lab-2 stroke-slate-500 hover:stroke-neon"} strokeWidth={2} />
                  <text x={XK} y={Y(i) + 5} textAnchor="middle" className="fill-slate-100 font-mono text-[15px]">
                    {LOW[i]}
                  </text>
                </g>
                <circle cx={XL} cy={Y(i)} r={17} className={lit ? "fill-amber stroke-amber" : "fill-lab-2 stroke-slate-600"} strokeWidth={2} />
                {lit && <circle cx={XL} cy={Y(i)} r={24} className="fill-amber/20" />}
                <text x={XL} y={Y(i) + 5} textAnchor="middle" className={`font-mono text-[15px] font-bold ${lit ? "fill-lab" : "fill-slate-400"}`}>
                  {UP[i]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Joriy shifr alifbosi</p>
          <div className="mt-2 flex flex-wrap gap-2 font-mono text-sm">
            {Array.from({ length: N }, (_, i) => (
              <span key={i} className="rounded bg-lab-3 px-2 py-1">
                {LOW[i]}→<b className="text-amber">{UP[enc(i, rot)]}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Shifrmatn</p>
          <p className="mt-2 min-h-7 font-mono text-lg tracking-[0.2em] break-all text-white">
            {history.map((h) => UP[h.o]).join("") || <span className="text-sm tracking-normal text-slate-500">tugmalarni bosing…</span>}
          </p>
          {bOutputs.length > 1 && (
            <p className="mt-1 text-xs text-slate-400">
              «b» harfi: <b className="font-mono text-neon">{bOutputs.join(" ")}</b>
              {rotating ? " — har safar boshqacha!" : " — har safar bir xil."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
