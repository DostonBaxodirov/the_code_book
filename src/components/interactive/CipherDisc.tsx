"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET, keyLetters, onlyLetters } from "@/lib/cipher";

const STEP = 360 / 26;
const C = 160;

function ring(r: number) {
  return ALPHABET.split("").map((ch, i) => {
    const a = ((i * STEP - 90) * Math.PI) / 180;
    return { ch, i, x: Math.round((C + r * Math.cos(a)) * 100) / 100, y: Math.round((C + r * Math.sin(a)) * 100) / 100, rot: i * STEP };
  });
}
const OUTER = ring(136);
const INNER = ring(100);

/** Albertining shifr diski: Sezar rejimi va kalit so‘z bilan aylantiriladigan (Vijener) rejim. */
export function CipherDisc() {
  const [mode, setMode] = useState<"caesar" | "key">("key");
  const [shift, setShift] = useState(3);
  const [msg, setMsg] = useState("goodbye");
  const [key, setKey] = useState("LEON");
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);

  const P = onlyLetters(msg).slice(0, 16);
  const K = keyLetters(key).slice(0, 8) || "A";
  const rows = P.split("").map((ch, i) => {
    const s = ALPHABET.indexOf(K[i % K.length]);
    return { p: ch, k: K[i % K.length], s, c: ALPHABET[(ALPHABET.indexOf(ch) + s) % 26] };
  });

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (step + 1 >= rows.length) setPlaying(false);
      else setStep(step + 1);
    }, step < 0 ? 200 : 1300);
    return () => clearTimeout(t);
  }, [playing, step, rows.length]);

  const cur = mode === "key" && step >= 0 ? rows[step] : null;
  const s = mode === "caesar" ? shift : cur ? cur.s : 0;
  const hiP = mode === "caesar" ? -1 : cur ? ALPHABET.indexOf(cur.p) : -1;

  return (
    <div className="grid items-center gap-6 md:grid-cols-[minmax(0,320px)_1fr]">
      <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[320px]" role="img" aria-label="Alberti shifr diski">
        <circle cx={C} cy={C} r={156} className="fill-[#3b2a17] stroke-amber/60" strokeWidth={3} />
        <circle cx={C} cy={C} r={118} className="fill-[#5a4024] stroke-amber/40" strokeWidth={2} />
        {hiP >= 0 && (
          <g transform={`rotate(${hiP * STEP} ${C} ${C})`}>
            <path d={`M${C - 11},${C - 152} L${C + 11},${C - 152} L${C + 7},${C - 84} L${C - 7},${C - 84} Z`} className="fill-neon/30 stroke-neon" strokeWidth={1.5} />
          </g>
        )}
        {OUTER.map((o) => (
          <text key={o.ch} x={o.x} y={o.y} textAnchor="middle" dominantBaseline="central" transform={`rotate(${o.rot} ${o.x} ${o.y})`} className={`font-mono text-[15px] ${o.i === hiP ? "fill-white font-bold" : "fill-amber-100"}`}>
            {o.ch.toLowerCase()}
          </text>
        ))}
        <motion.g initial={false} animate={{ rotate: -s * STEP }} transition={{ type: "spring", stiffness: 70, damping: 14 }}>
          <circle cx={C} cy={C} r={116} className="fill-[#c9a46a]" />
          <circle cx={C} cy={C} r={80} className="fill-[#a8834b]" />
          {INNER.map((o) => (
            <text key={o.ch} x={o.x} y={o.y} textAnchor="middle" dominantBaseline="central" transform={`rotate(${o.rot} ${o.x} ${o.y})`} className={`font-mono text-[15px] font-bold ${hiP >= 0 && o.i === (hiP + s) % 26 ? "fill-crimson" : "fill-[#2a2017]"}`}>
              {o.ch}
            </text>
          ))}
        </motion.g>
        <circle cx={C} cy={C} r={10} className="fill-amber stroke-[#3b2a17]" strokeWidth={3} />
      </svg>

      <div className="min-w-0">
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {[
            { v: "caesar" as const, l: "Sezar: disk qo‘zg‘almas" },
            { v: "key" as const, l: "Alberti: har harfda burish" },
          ].map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => {
                setMode(o.v);
                setStep(-1);
                setPlaying(false);
              }}
              className={`flex-1 rounded-md px-3 py-1.5 transition ${mode === o.v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {o.l}
            </button>
          ))}
        </div>

        {mode === "caesar" ? (
          <div className="mt-5">
            <label className="block text-sm text-slate-400">
              Tashqi <b className="text-white">a</b> ichki <b className="text-amber">{ALPHABET[shift]}</b> ro‘parasida — siljish {shift}
              <input type="range" min={0} max={25} value={shift} onChange={(e) => setShift(Number(e.target.value))} className="mt-3 w-full" />
            </label>
            <p className="mt-4 font-mono text-sm text-slate-300">
              {"salom".split("").map((ch, i) => (
                <span key={i} className="mr-3 inline-flex flex-col items-center">
                  <span className="text-slate-500">{ch}</span>
                  <b className="text-amber">{ALPHABET[(ALPHABET.indexOf(ch.toUpperCase()) + shift) % 26]}</b>
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Disk bitta holatda tursa — bu oddiy Sezar shifri. Uni chastotalar tahlili yoki 25 ta siljishni sinash bilan oson ochish mumkin.
            </p>
          </div>
        ) : (
          <div className="mt-5">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm text-slate-400">
                Xabar:
                <input value={msg} maxLength={16} onChange={(e) => { setMsg(e.target.value); setStep(-1); setPlaying(false); }} className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60" />
              </label>
              <label className="block text-sm text-slate-400">
                Kalit so‘z:
                <input value={key} maxLength={8} onChange={(e) => { setKey(e.target.value); setStep(-1); setPlaying(false); }} className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-widest text-amber uppercase outline-none focus:border-neon/60" />
              </label>
            </div>
            <div className="mt-4 flex gap-2">
              <LabButton onClick={() => { setStep(-1); setPlaying(true); }} disabled={playing || rows.length === 0}>
                ▶ Shifrlash
              </LabButton>
              <LabButton variant="ghost" onClick={() => { setPlaying(false); setStep((v) => Math.min(v + 1, rows.length - 1)); }} disabled={playing || step >= rows.length - 1}>
                Bitta qadam
              </LabButton>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="font-mono text-sm">
                <tbody>
                  {[
                    { l: "ochiq", f: (r: (typeof rows)[number]) => r.p.toLowerCase(), c: "text-slate-300" },
                    { l: "kalit", f: (r: (typeof rows)[number]) => r.k, c: "text-amber" },
                    { l: "shifr", f: (r: (typeof rows)[number]) => r.c, c: "text-neon font-bold" },
                  ].map((row) => (
                    <tr key={row.l}>
                      <td className="pr-3 text-xs text-slate-500">{row.l}</td>
                      {rows.map((r, i) => (
                        <td key={i} className={`w-7 text-center ${row.c} ${row.l === "shifr" && i > step ? "opacity-0" : ""} ${i === step ? "rounded bg-lab-3" : ""}`}>
                          {row.f(r)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {cur
                ? `Disk «${cur.k}» bo‘yicha burildi: tashqi a ↔ ichki ${cur.k}. Endi «${cur.p.toLowerCase()}» → «${cur.c}».`
                : "Har bir harfdan oldin disk kalit so‘zning navbatdagi harfi bo‘yicha buriladi — bu aslida mexanik Vijener shifri."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
