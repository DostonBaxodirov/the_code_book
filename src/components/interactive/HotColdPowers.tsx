"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits } from "@/lib/cipher";
import { modPow } from "@/lib/rsa";

const NORMAL_X = [6, 9, 4, 11, 7];
const MOD_X = [11, 5, 14, 3, 8];
const P = 17;

const BIG_B = 453;
const BIG_M = 21997;
const BIG_T = 5787;

type Guess = { x: number; v: number };

function Board({
  title,
  sub,
  max,
  target,
  value,
  hints,
  guesses,
  onGuess,
  found,
}: {
  title: string;
  sub: string;
  max: number;
  target: number;
  value: (x: number) => number;
  hints: boolean;
  guesses: Guess[];
  onGuess: (x: number) => void;
  found: boolean;
}) {
  const last = guesses[guesses.length - 1];
  const vmax = Math.max(...Array.from({ length: max }, (_, i) => value(i + 1)));
  const yOf = (v: number) => (hints ? 70 - (Math.log10(v) / Math.log10(vmax)) * 62 : 70 - (v / vmax) * 62);
  return (
    <div className="min-w-0 rounded-xl border border-lab-3 bg-lab-2 p-3">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-xs text-slate-400">{sub}</p>
      <p className="mt-2 font-mono text-sm text-slate-200">
        Maqsad: <b className="text-amber">{groupDigits(target)}</b>
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        {Array.from({ length: max }, (_, i) => i + 1).map((x) => {
          const tried = guesses.some((g) => g.x === x);
          return (
            <button
              key={x}
              type="button"
              disabled={found || tried}
              onClick={() => onGuess(x)}
              className={`h-7 w-7 rounded font-mono text-xs transition ${tried ? (value(x) === target ? "bg-neon text-lab" : "bg-lab-3 text-slate-500") : "border border-lab-3 text-slate-200 hover:border-neon"} disabled:cursor-default`}
            >
              {x}
            </button>
          );
        })}
      </div>
      <svg viewBox="0 0 200 76" className="mt-3 w-full rounded bg-[#0b0e14]" aria-hidden>
        {guesses.map((g, i) => (
          <motion.circle
            key={`g${g.x}`}
            initial={{ r: 0 }}
            animate={{ r: 3.5 }}
            cx={(8 + ((g.x - 1) / (max - 1)) * 184).toFixed(1)}
            cy={yOf(g.v).toFixed(1)}
            className={g.v === target ? "fill-neon" : i === guesses.length - 1 ? "fill-amber" : "fill-slate-400"}
          />
        ))}
        <line x1={4} x2={196} y1={yOf(target).toFixed(1)} y2={yOf(target).toFixed(1)} stroke="#fbbf24" strokeOpacity={0.35} strokeDasharray="3 3" />
      </svg>
      <div className="mt-2 min-h-10 text-xs">
        {last && (
          <p className="font-mono text-slate-300">
            x = {last.x} → {groupDigits(last.v)}{" "}
            {last.v === target ? (
              <b className="text-neon">— topildi! ({guesses.length} urinish)</b>
            ) : hints ? (
              <span className={last.v > target ? "text-rose-300" : "text-sky-300"}>{last.v > target ? "— katta, kamaytiring ↓" : "— kichik, oshiring ↑"}</span>
            ) : (
              <span className="text-slate-500">— yo‘q. Iliqmi, sovuqmi? Bilib bo‘lmaydi.</span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/** Oddiy va modul arifmetikasida 3^x ni orqaga qaytarish; 453^x (mod 21 997) jadvali. */
export function HotColdPowers() {
  const [round, setRound] = useState(0);
  const [gn, setGn] = useState<Guess[]>([]);
  const [gm, setGm] = useState<Guess[]>([]);

  const nx = NORMAL_X[round % NORMAL_X.length];
  const mx = MOD_X[round % MOD_X.length];
  const nT = 3 ** nx;
  const mT = modPow(3, mx, P);
  const nFound = gn.some((g) => g.v === nT);
  const mFound = gm.some((g) => g.v === mT);

  // 453^x jadvali
  const [fx, setFx] = useState(10);
  const [scan, setScan] = useState(0);
  const [scanning, setScanning] = useState(false);
  const scanVal = scan > 0 ? modPow(BIG_B, scan, BIG_M) : null;
  const scanFound = scanVal === BIG_T;

  useEffect(() => {
    if (!scanning) return;
    const t = setTimeout(() => {
      let x = scan;
      for (let k = 0; k < 9; k++) {
        x++;
        if (modPow(BIG_B, x, BIG_M) === BIG_T) break;
      }
      setScan(x);
      if (modPow(BIG_B, x, BIG_M) === BIG_T) setScanning(false);
    }, 30);
    return () => clearTimeout(t);
  }, [scanning, scan]);

  function newRound() {
    setRound((r) => r + 1);
    setGn([]);
    setGm([]);
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] text-center font-mono text-xs">
          <tbody>
            <tr className="text-slate-500">
              <td className="py-1 text-left">x</td>
              {[1, 2, 3, 4, 5, 6].map((x) => (
                <td key={x}>{x}</td>
              ))}
            </tr>
            <tr className="border-t border-lab-3 text-slate-200">
              <td className="py-1 text-left text-slate-400">3ˣ</td>
              {[1, 2, 3, 4, 5, 6].map((x) => (
                <td key={x}>{3 ** x}</td>
              ))}
            </tr>
            <tr className="border-t border-lab-3 text-amber">
              <td className="py-1 text-left text-slate-400">3ˣ (mod 7)</td>
              {[1, 2, 3, 4, 5, 6].map((x) => (
                <td key={x}>{modPow(3, x, 7)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-1 text-[11px] text-slate-500">Oddiy arifmetikada 3ˣ tekis o‘sadi, mod 7 da esa sakrab yuradi.</p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Board
          title="Oddiy arifmetika"
          sub="3ˣ = maqsad. x ni toping."
          max={12}
          target={nT}
          value={(x) => 3 ** x}
          hints
          guesses={gn}
          onGuess={(x) => setGn((g) => [...g, { x, v: 3 ** x }])}
          found={nFound}
        />
        <Board
          title={`Modul arifmetikasi (mod ${P})`}
          sub={`3ˣ (mod ${P}) = maqsad. x ni toping.`}
          max={16}
          target={mT}
          value={(x) => modPow(3, x, P)}
          hints={false}
          guesses={gm}
          onGuess={(x) => setGm((g) => [...g, { x, v: modPow(3, x, P) }])}
          found={mFound}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <LabButton variant="ghost" onClick={newRound}>
          ↺ Yangi raund
        </LabButton>
        <AnimatePresence>
          {nFound && mFound && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-slate-300">
              Oddiy arifmetikada {gn.length} urinish, modulda {gm.length} urinish. Modulda «iliq-sovuq» yo‘q — faqat ketma-ket sinash qoladi.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 rounded-xl border border-amber/30 bg-amber/5 p-4">
        <p className="text-sm font-semibold text-white">
          Katta misol: 453ˣ (mod 21 997) = <span className="text-amber">5 787</span>. x nechaga teng?
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div className="text-xs text-slate-400">
            <p className="font-semibold text-slate-200">Oldinga — oson</p>
            <label className="mt-2 flex items-center gap-2">
              x =
              <input
                type="number"
                min={1}
                max={21996}
                value={fx}
                onChange={(e) => setFx(Math.min(21996, Math.max(1, +e.target.value || 1)))}
                className="w-24 rounded-md border border-lab-3 bg-lab-2 px-2 py-1 font-mono text-white"
              />
            </label>
            <p className="mt-2 font-mono text-sm text-slate-200">
              453<sup>{fx}</sup> (mod 21 997) = <b className={modPow(BIG_B, fx, BIG_M) === BIG_T ? "text-neon" : "text-white"}>{groupDigits(modPow(BIG_B, fx, BIG_M))}</b>
            </p>
            <p className="mt-1">Natija bir zumda chiqadi.</p>
          </div>
          <div className="text-xs text-slate-400">
            <p className="font-semibold text-slate-200">Orqaga — jadval tuzish kerak</p>
            <div className="mt-2">
              <LabButton
                onClick={() => {
                  setScan(0);
                  setScanning(true);
                }}
                disabled={scanning}
              >
                {scanFound ? "↺ Qayta tuzish" : "▶ Jadvalni tuzish"}
              </LabButton>
            </div>
            <p className="mt-2 font-mono text-sm text-slate-200">
              x = {scan || "—"} → {scanVal === null ? "—" : groupDigits(scanVal)}
            </p>
            {scanFound && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-neon">
                Topildi: x = {groupDigits(scan)}. Har bir qatorni qo‘lda hisoblashga bir daqiqa ketsa, bu ~{Math.round(scan / 60)} soatlik ish.
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
