"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const N = 6;
const LOW = "abcdef";
const UP = "ABCDEF";
/** Uchta skrembler (rotor) va reflektorning simlari — 6 harfli o‘quv modeli. */
const WIRES = [
  [1, 0, 3, 5, 4, 2],
  [3, 0, 4, 1, 5, 2],
  [4, 2, 5, 0, 3, 1],
];
const INV = WIRES.map((w) => {
  const v = new Array<number>(N);
  w.forEach((o, i) => (v[o] = i));
  return v;
});
const REFL = [4, 3, 5, 1, 0, 2];

const md = (n: number) => ((n % N) + N) % N;
const fwd = (k: number, p: number, x: number) => md(WIRES[k][md(x - p)] + p);
const bwd = (k: number, p: number, x: number) => md(INV[k][md(x - p)] + p);

type Pos = [number, number, number];

/** Harf yo‘li: [kirish, plata, R1, R2, R3, reflektor, R3, R2, R1, plata]. */
function trace(pos: Pos, plug: boolean, x: number) {
  const pl = (c: number) => (plug && c < 2 ? 1 - c : c);
  const path = [x];
  let c = pl(x);
  path.push(c);
  for (let k = 0; k < 3; k++) {
    c = fwd(k, pos[k], c);
    path.push(c);
  }
  c = REFL[c];
  path.push(c);
  for (let k = 2; k >= 0; k--) {
    c = bwd(k, pos[k], c);
    path.push(c);
  }
  c = pl(c);
  path.push(c);
  return path;
}

/** Kitobdagidek: harf shifrlangach birinchi skrembler aylanadi, to‘liq aylanganda keyingisini turtadi. */
function advance([a, b, c]: Pos): Pos {
  a = (a + 1) % N;
  if (a === 0) {
    b = (b + 1) % N;
    if (b === 0) c = (c + 1) % N;
  }
  return [a, b, c];
}

// SVG geometriyasi
const Y = (i: number) => 40 + i * 40;
const XLAMP = 34;
const PL = 92;
const PR = 136;
const RL = [176, 284, 392];
const RW = 78;
const RF = 500;

export function MiniEnigma() {
  const [pos, setPos] = useState<Pos>([0, 0, 0]);
  const [plug, setPlug] = useState(false);
  const [last, setLast] = useState<{ path: number[]; pos: Pos; n: number } | null>(null);
  const [tape, setTape] = useState<{ i: string; o: string }[]>([]);

  function press(x: number, at: Pos = pos) {
    const path = trace(at, plug, x);
    setLast((l) => ({ path, pos: at, n: (l?.n ?? 0) + 1 }));
    setTape((t) => [...t, { i: LOW[x], o: UP[path[9]] }].slice(-14));
    setPos(advance(at));
  }

  function reverseCheck() {
    if (!last) return;
    press(last.path[9], last.pos);
  }

  const wireCurve = (x1: number, y1: number, x2: number, y2: number) =>
    `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;

  // yo‘lni chizish uchun nuqtalar
  let fwdPath = "";
  let backPath = "";
  if (last) {
    const p = last.path;
    fwdPath = `M${XLAMP + 15},${Y(p[0])} L${PL},${Y(p[0])} ${wireCurve(PL, Y(p[0]), PR, Y(p[1])).replace(/^M[^C]+/, "")}`;
    for (let k = 0; k < 3; k++) {
      fwdPath += ` L${RL[k]},${Y(p[k + 1])} ${wireCurve(RL[k], Y(p[k + 1]), RL[k] + RW, Y(p[k + 2])).replace(/^M[^C]+/, "")}`;
    }
    fwdPath += ` L${RF},${Y(p[4])} C${RF + 46},${Y(p[4])} ${RF + 46},${Y(p[5])} ${RF},${Y(p[5])}`;
    backPath = `M${RF},${Y(p[5])}`;
    // qaytish: R3 (p5→p6), R2 (p6→p7), R1 (p7→p8), plata (p8→p9)
    const segs: [number, number, number][] = [
      [2, p[5], p[6]],
      [1, p[6], p[7]],
      [0, p[7], p[8]],
    ];
    for (const [k, a, b] of segs) {
      backPath += ` L${RL[k] + RW},${Y(a)} ${wireCurve(RL[k] + RW, Y(a), RL[k], Y(b)).replace(/^M[^C]+/, "")}`;
    }
    backPath += ` L${PR},${Y(p[8])} ${wireCurve(PR, Y(p[8]), PL, Y(p[9])).replace(/^M[^C]+/, "")} L${XLAMP + 15},${Y(p[9])}`;
  }

  const mapping = Array.from({ length: N }, (_, x) => trace(pos, plug, x)[9]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setPlug((v) => !v);
            setLast(null);
          }}
          className={`rounded-lg border px-3 py-2 text-sm transition ${plug ? "border-amber bg-amber/15 text-amber" : "border-lab-3 bg-lab-2 text-slate-300 hover:text-white"}`}
        >
          Plata: a ↔ b kabeli {plug ? "ulangan" : "yo‘q"}
        </button>
        <LabButton variant="ghost" onClick={reverseCheck} disabled={!last}>
          Shu holatda {last ? `«${UP[last.path[9]]}»` : "chiqishni"} bosib ko‘rish
        </LabButton>
        <LabButton
          variant="ghost"
          onClick={() => {
            setPos([0, 0, 0]);
            setLast(null);
            setTape([]);
          }}
        >
          Qayta boshlash
        </LabButton>
      </div>

      <div className="mt-5 overflow-x-auto">
        <svg viewBox="0 0 560 290" className="mx-auto w-full max-w-2xl min-w-[480px]" role="img" aria-label="Uch skrembler va reflektorli Enigma modeli">
          <text x={XLAMP} y={16} textAnchor="middle" className="fill-slate-500 text-[10px]">chiroq</text>
          <text x={(PL + PR) / 2} y={16} textAnchor="middle" className="fill-slate-500 text-[10px]">plata</text>
          {RL.map((x, k) => (
            <g key={k}>
              <text x={x + RW / 2} y={16} textAnchor="middle" className="fill-slate-500 text-[10px]">
                {k + 1}-skrembler
              </text>
              <rect x={x} y={22} width={RW} height={236} rx={10} className="fill-lab-2 stroke-lab-3" strokeWidth={2} />
              <g className="cursor-pointer" onClick={() => { setPos((p) => p.map((v, j) => (j === k ? (v + 1) % N : v)) as Pos); setLast(null); }}>
                <rect x={x + RW / 2 - 16} y={264} width={32} height={20} rx={5} className="fill-lab-3 stroke-slate-500 hover:stroke-neon" />
                <text x={x + RW / 2} y={278} textAnchor="middle" className="fill-amber font-mono text-[12px] font-bold">
                  {UP[pos[k]]}
                </text>
              </g>
              {Array.from({ length: N }, (_, i) => (
                <motion.path
                  key={i}
                  initial={false}
                  animate={{ d: wireCurve(x, Y(i), x + RW, Y(fwd(k, pos[k], i))) }}
                  transition={{ duration: 0.4 }}
                  fill="none"
                  className="stroke-slate-600"
                  strokeWidth={1.3}
                />
              ))}
            </g>
          ))}
          <text x={RF + 22} y={16} textAnchor="middle" className="fill-slate-500 text-[10px]">reflektor</text>
          <rect x={RF} y={22} width={44} height={236} rx={10} className="fill-lab-2 stroke-lab-3" strokeWidth={2} />
          {REFL.map((o, i) =>
            i < o ? (
              <path key={i} d={`M${RF},${Y(i)} C${RF + 40},${Y(i)} ${RF + 40},${Y(o)} ${RF},${Y(o)}`} fill="none" className="stroke-slate-600" strokeWidth={1.3} />
            ) : null,
          )}
          <rect x={PL} y={22} width={PR - PL} height={236} rx={8} className="fill-lab-2 stroke-lab-3" strokeWidth={2} />
          {Array.from({ length: N }, (_, i) => {
            const o = plug && i < 2 ? 1 - i : i;
            return <path key={i} d={wireCurve(PL, Y(i), PR, Y(o))} fill="none" className={plug && i < 2 ? "stroke-amber/70" : "stroke-slate-600"} strokeWidth={1.3} />;
          })}
          {Array.from({ length: N }, (_, i) => (
            <g key={`g${i}`}>
              <line x1={XLAMP + 15} y1={Y(i)} x2={PL} y2={Y(i)} className="stroke-slate-700" />
              <line x1={PR} y1={Y(i)} x2={RL[0]} y2={Y(i)} className="stroke-slate-700" />
              <line x1={RL[0] + RW} y1={Y(i)} x2={RL[1]} y2={Y(i)} className="stroke-slate-700" />
              <line x1={RL[1] + RW} y1={Y(i)} x2={RL[2]} y2={Y(i)} className="stroke-slate-700" />
              <line x1={RL[2] + RW} y1={Y(i)} x2={RF} y2={Y(i)} className="stroke-slate-700" />
            </g>
          ))}

          <AnimatePresence>
            {last && (
              <motion.g key={last.n} exit={{ opacity: 0 }}>
                <motion.path d={fwdPath} fill="none" stroke="#fbbf24" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, ease: "easeIn" }} />
                <motion.path d={backPath} fill="none" stroke="#5eead4" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: 0.55, ease: "easeOut" }} />
              </motion.g>
            )}
          </AnimatePresence>

          {Array.from({ length: N }, (_, i) => {
            const lit = last?.path[9] === i;
            const pressed = last?.path[0] === i;
            return (
              <g key={`l${i}`}>
                <motion.circle
                  cx={XLAMP}
                  cy={Y(i)}
                  r={15}
                  strokeWidth={2}
                  initial={false}
                  animate={{ fill: lit ? "#5eead4" : "#181d26", stroke: pressed ? "#fbbf24" : lit ? "#5eead4" : "#475569" }}
                  transition={{ delay: lit ? 1.05 : 0 }}
                />
                <text x={XLAMP} y={Y(i) + 5} textAnchor="middle" className={`font-mono text-[14px] font-bold ${lit ? "fill-lab" : "fill-slate-300"}`}>
                  {UP[i]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-1 text-sm text-slate-400">Klaviatura:</span>
        {Array.from({ length: N }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => press(i)}
            className="h-10 w-10 rounded-full border-2 border-slate-500 bg-lab-2 font-mono text-lg text-white transition hover:border-amber active:scale-95"
          >
            {LOW[i]}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Joriy holatdagi juftliklar</p>
          <div className="mt-2 flex flex-wrap gap-2 font-mono text-sm">
            {mapping.map((o, i) =>
              i < o ? (
                <span key={i} className="rounded bg-lab-3 px-2 py-1">
                  {LOW[i]} ↔ <b className="text-neon">{UP[o]}</b>
                </span>
              ) : null,
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Harflar doim <b className="text-white">juft-juft</b> almashadi va hech bir harf o‘ziga aylanmaydi — bu reflektorning ishi.
          </p>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Lenta</p>
          <div className="mt-2 flex min-h-12 flex-wrap gap-1.5 font-mono">
            {tape.length === 0 && <span className="text-sm text-slate-500">harf bosing…</span>}
            {tape.map((t, i) => (
              <span key={i} className="flex flex-col items-center rounded bg-lab-3 px-1.5 py-0.5 text-xs">
                <span className="text-slate-400">{t.i}</span>
                <b className="text-neon">{t.o}</b>
              </span>
            ))}
          </div>
          {last && (
            <p className="mt-2 text-xs text-slate-400">
              Sariq — oldinga yo‘l, yashil — reflektordan qaytish. Skrembler holatlarini pastdagi harflarni bosib o‘zgartiring.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
