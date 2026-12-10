"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { mulberry32 } from "@/lib/cipher";
import { mod, modPow } from "@/lib/rsa";

const Q = 97;
const NV = 4; // noma’lumlar
const M = 8; // tenglamalar
const HALF = 48;

function keygen(seed: number, noisy: boolean) {
  const r = mulberry32(seed * 101 + 7);
  const s = Array.from({ length: NV }, () => Math.floor(r() * Q));
  const A = Array.from({ length: M }, () => Array.from({ length: NV }, () => Math.floor(r() * Q)));
  const e = Array.from({ length: M }, () => Math.floor(r() * 5) - 2);
  const err = noisy ? e : e.map(() => 0);
  const b = A.map((row, i) => mod(row.reduce((acc, a, j) => acc + a * s[j], 0) + err[i], Q));
  return { s, A, e: err, b };
}

function pickRows(seed: number) {
  const r = mulberry32(seed * 13 + 5);
  const S = Array.from({ length: M }, (_, i) => i).filter(() => r() < 0.5);
  return S.length ? S : [0, 3];
}

/** 4 × 4 tizimni mod Q da Gauss usulida yechish. */
function solve(rows: number[][], rhs: number[]): number[] | null {
  const a = rows.map((r, i) => [...r, rhs[i]]);
  const n = rows.length;
  for (let c = 0; c < n; c++) {
    const p = a.findIndex((row, i) => i >= c && mod(row[c], Q) !== 0);
    if (p < 0) return null;
    [a[c], a[p]] = [a[p], a[c]];
    const inv = modPow(mod(a[c][c], Q), Q - 2, Q);
    a[c] = a[c].map((v) => mod(v * inv, Q));
    for (let i = 0; i < n; i++) {
      if (i === c) continue;
      const f = a[i][c];
      a[i] = a[i].map((v, j) => mod(v - f * a[c][j], Q));
    }
  }
  return a.map((row) => row[n]);
}

const STEPS = ["Kalitlar", "Bob bitni shifrlaydi", "Alisa ochadi", "Eva hujumi"];

/** Postkvant kriptografiya o‘yinchog‘i: shovqinli tenglamalar (Learning With Errors). */
export function LweToy() {
  const [seed, setSeed] = useState(2024);
  const [noisy, setNoisy] = useState(true);
  const [bit, setBit] = useState<0 | 1>(1);
  const [encSeed, setEncSeed] = useState(1);
  const [step, setStep] = useState(0);

  const { s, A, e, b } = keygen(seed, noisy);
  const S = pickRows(encSeed);
  const u = Array.from({ length: NV }, (_, j) => mod(S.reduce((acc, i) => acc + A[i][j], 0), Q));
  const v = mod(S.reduce((acc, i) => acc + b[i], 0) + bit * HALF, Q);
  const w = mod(v - u.reduce((acc, x, j) => acc + x * s[j], 0), Q);
  const dec = w > HALF / 2 && w < Q - HALF / 2 ? 1 : 0;
  const noise = S.reduce((acc, i) => acc + e[i], 0);

  // Eva: birinchi 4 tenglamadan Gauss usuli bilan s ni topishga urinadi
  let guess: number[] | null = null;
  for (let k = 0; k + NV <= M && !guess; k++) guess = solve(A.slice(k, k + NV), b.slice(k, k + NV));
  const residuals = guess ? A.map((row, i) => mod(row.reduce((acc, a, j) => acc + a * guess![j], 0) - b[i], Q)) : [];
  const eveWins = guess !== null && guess.every((x, j) => x === s[j]);

  const ang = (x: number) => (x / Q) * Math.PI * 2 - Math.PI / 2;
  const pt = (x: number, r: number) => ({ x: +(90 + r * Math.cos(ang(x))).toFixed(2), y: +(90 + r * Math.sin(ang(x))).toFixed(2) });
  const arc = (from: number, to: number, r: number) => {
    const p1 = pt(from, r);
    const p2 = pt(to, r);
    const large = mod(to - from, Q) > Q / 2 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y}`;
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <ol className="flex flex-wrap gap-1.5 text-[11px]">
          {STEPS.map((t, k) => (
            <li key={t}>
              <button
                type="button"
                onClick={() => setStep(k)}
                className={`rounded-full border px-2.5 py-1 transition ${k === step ? "border-neon bg-neon text-lab" : k < step ? "border-neon/40 text-neon" : "border-lab-3 text-slate-400"}`}
              >
                {k + 1}. {t}
              </button>
            </li>
          ))}
        </ol>
        <label className="ml-auto flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={noisy} onChange={(ev) => setNoisy(ev.target.checked)} />
          Shovqin qo‘shilsin
        </label>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div className="overflow-x-auto rounded-xl border border-lab-3 bg-[#0b0e14] p-3">
          <p className="text-[11px] text-slate-500">
            Ochiq kalit: {M} ta tenglama, mod {Q}. Har birida: a₁s₁ + a₂s₂ + a₃s₃ + a₄s₄ {noisy ? "+ e" : ""} = b
          </p>
          <table className="mt-2 w-full min-w-[300px] text-center font-mono text-xs">
            <thead className="text-slate-500">
              <tr>
                <th className="font-normal">#</th>
                <th className="font-normal" colSpan={NV}>
                  a (ochiq)
                </th>
                <th className="font-normal text-rose-300/70">e (sir)</th>
                <th className="font-normal">b (ochiq)</th>
              </tr>
            </thead>
            <tbody>
              {A.map((row, i) => {
                const on = step >= 1 && S.includes(i);
                return (
                  <tr key={i} className={`transition-colors ${on ? "bg-amber/10 text-amber" : "text-slate-300"}`}>
                    <td className="py-0.5 text-slate-500">{i + 1}</td>
                    {row.map((a, j) => (
                      <td key={j} className="py-0.5">
                        {a}
                      </td>
                    ))}
                    <td className="py-0.5 text-rose-300/70">{e[i] > 0 ? `+${e[i]}` : e[i]}</td>
                    <td className="py-0.5 font-semibold">{b[i]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-400">
            Yopiq kalit (faqat Alisada): <b className="font-mono text-neon">s = ({s.join(", ")})</b>
          </p>
          <div className="mt-2">
            <LabButton
              variant="ghost"
              onClick={() => {
                setSeed((x) => x + 1);
                setStep(0);
              }}
            >
              Yangi kalitlar
            </LabButton>
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-lab-3 bg-lab-2 p-4 text-sm leading-relaxed text-slate-300">
              {step === 0 && (
                <p>
                  Alisa to‘rtta maxfiy son (s) tanlaydi va 8 ta tenglama tuzadi. Har bir tenglamaga kichik <b className="text-rose-300">shovqin</b> qo‘shadi: −2 dan
                  +2 gacha. Tenglamalar (a va b) — ochiq kalit, s — yopiq kalit. Shovqin esa tashlab yuboriladi.
                </p>
              )}
              {step === 1 && (
                <>
                  <p>Bob bitta bit yubormoqchi. U ochiq kalitdan tasodifiy qatorlarni tanlab (sariq), ularni qo‘shadi va bit 1 bo‘lsa, yana 48 ni qo‘shadi.</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-slate-400">Bit:</span>
                    {[0, 1].map((x) => (
                      <button key={x} type="button" onClick={() => setBit(x as 0 | 1)} className={`h-8 w-8 rounded-md border font-mono ${bit === x ? "border-amber bg-amber text-lab" : "border-lab-3 text-slate-300"}`}>
                        {x}
                      </button>
                    ))}
                    <button type="button" onClick={() => setEncSeed((x) => x + 1)} className="ml-2 rounded border border-lab-3 px-2 py-1 text-xs text-slate-300 hover:border-amber/50">
                      boshqa qatorlar
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-xs text-amber">
                    u = ({u.join(", ")}), v = {v}
                  </p>
                </>
              )}
              {step === 2 && (
                <>
                  <p>
                    Alisa s ni biladi va <span className="font-mono">v − u·s</span> ni hisoblaydi. Natija = bit·48 + qatorlardagi shovqinlar yig‘indisi (
                    <span className="font-mono text-rose-300">{noise >= 0 ? `+${noise}` : noise}</span>).
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <svg viewBox="0 0 180 180" className="h-36 w-36 shrink-0" aria-label="Halqa">
                      <circle cx={90} cy={90} r={70} fill="none" stroke="#232a36" strokeWidth={14} />
                      <path d={arc(Q - 24, 24, 70)} fill="none" stroke="#5eead4" strokeOpacity={0.55} strokeWidth={14} />
                      <path d={arc(25, 72, 70)} fill="none" stroke="#fbbf24" strokeOpacity={0.55} strokeWidth={14} />
                      <text x={90} y={12} textAnchor="middle" className="fill-neon font-mono text-[9px]">
                        0
                      </text>
                      <text x={90} y={178} textAnchor="middle" className="fill-amber font-mono text-[9px]">
                        48
                      </text>
                      <motion.circle r={7} className="fill-white stroke-lab" strokeWidth={2} initial={false} animate={{ cx: pt(w, 70).x, cy: pt(w, 70).y }} transition={{ type: "spring", stiffness: 80, damping: 14 }} />
                      <text x={90} y={86} textAnchor="middle" className="fill-slate-400 font-sans text-[9px]">
                        natija
                      </text>
                      <text x={90} y={102} textAnchor="middle" className="fill-white font-mono text-[15px]">
                        {w}
                      </text>
                    </svg>
                    <p className="text-xs">
                      0 ga yaqin (yashil) — <b className="text-neon">0</b>, 48 ga yaqin (sariq) — <b className="text-amber">1</b>.
                      <br />
                      Ochilgan bit: <b className={`font-mono text-lg ${dec === bit ? "text-neon" : "text-rose-300"}`}>{dec}</b> {dec === bit ? "✓" : "✗"}
                    </p>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <p>Eva barcha ochiq sonlarni biladi. Maktabdagi tenglamalar sistemasi kabi Gauss usuli bilan birinchi to‘rtta tenglamani yechadi:</p>
                  <p className="mt-2 font-mono text-xs">
                    Eva topgan s = ({guess ? guess.join(", ") : "—"})
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">qolgan tenglamalardagi farq: {residuals.slice(NV).map((x) => (x > Q / 2 ? x - Q : x)).join(", ")}</p>
                  <p className={`mt-2 rounded-lg border p-2 text-xs ${eveWins ? "border-rose-400/40 bg-rose-500/10 text-rose-100" : "border-neon/40 bg-neon/5 text-slate-200"}`}>
                    {eveWins
                      ? "Shovqinsiz tenglamalar bir zumda yechildi — Eva yopiq kalitni topdi. Shovqinsiz bu tizim hech narsani himoya qilmaydi."
                      : "Shovqin tufayli Gauss usuli noto‘g‘ri javob berdi: qolgan tenglamalar bajarilmayapti. Kichik xatolar yechimni butunlay chalkashtirib yubordi."}
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 flex gap-2">
            <LabButton onClick={() => setStep((k) => Math.min(STEPS.length - 1, k + 1))} disabled={step >= STEPS.length - 1}>
              Keyingi qadam →
            </LabButton>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
        Bu kichik misolda kompyuter barcha 97⁴ ≈ 88 mln variantni bir necha soniyada sinab chiqardi. 2024-yilgi ML-KEM standartida esa q = 3 329 va noma’lumlar soni
        yuzlab: eng yaxshi ma’lum hujumlar — oddiy kompyuterda ham, kvant kompyuterda ham — astronomik vaqt talab qiladi.
      </p>
    </div>
  );
}
