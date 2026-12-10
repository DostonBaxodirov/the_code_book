"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Level = 0 | 1 | 2;

const PEOPLE = [
  { id: "dil", name: "Dilnoza", note: "Bob bilan bir kursda o‘qiydi, kalitini yuzma-yuz tekshirgan.", x: 205, y: 46 },
  { id: "sar", name: "Sardor", note: "Bobning qo‘shnisi, barmoq izini telefonda solishtirgan.", x: 205, y: 122 },
  { id: "kam", name: "Kamola", note: "Kim so‘rasa, tekshirmasdan imzolab beradi.", x: 205, y: 198 },
] as const;

type Pid = (typeof PEOPLE)[number]["id"];

const KEYS = [
  { id: "real", label: "Bob", fp: "A1F3 9C2E 51D0", x: 392, y: 78, signers: ["dil", "sar"] as Pid[] },
  { id: "fake", label: "Bob", fp: "7E0C 44B1 E9A7", x: 392, y: 172, signers: ["kam"] as Pid[] },
] as const;

const LEVELS: { v: Level; t: string }[] = [
  { v: 0, t: "ishonmayman" },
  { v: 1, t: "qisman" },
  { v: 2, t: "to‘liq" },
];

/** PGP ishonch tarmog‘i: kalit haqiqatan Bobnikimi? */
export function WebOfTrust() {
  const [trust, setTrust] = useState<Record<Pid, Level>>({ dil: 0, sar: 0, kam: 0 });
  const [checked, setChecked] = useState(false);

  const valid = (k: (typeof KEYS)[number]) => {
    if (checked && k.id === "real") return true;
    const full = k.signers.filter((s) => trust[s] === 2).length;
    const marg = k.signers.filter((s) => trust[s] === 1).length;
    return full >= 1 || marg >= 2;
  };
  const realOk = valid(KEYS[0]);
  const fakeOk = valid(KEYS[1]);

  const verdict = realOk && fakeOk ? "both" : fakeOk ? "fake" : realOk ? "real" : "none";

  const edgeColor = (l: Level) => (l === 2 ? "#5eead4" : l === 1 ? "#fbbf24" : "#334155");

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <svg viewBox="0 0 460 240" className="w-full rounded-xl border border-lab-3 bg-[#0b0e14]" role="img" aria-label="Ishonch tarmog‘i">
          {/* Alisa → tanishlar */}
          {PEOPLE.map((p) => (
            <line key={`t${p.id}`} x1={58} y1={122} x2={p.x - 30} y2={p.y} stroke={edgeColor(trust[p.id])} strokeWidth={trust[p.id] ? 2 : 1} strokeDasharray={trust[p.id] ? undefined : "3 4"} />
          ))}
          {/* imzolar */}
          {KEYS.flatMap((k) =>
            k.signers.map((s) => {
              const p = PEOPLE.find((x) => x.id === s)!;
              const on = trust[s] > 0;
              return (
                <motion.line
                  key={`s${k.id}${s}`}
                  x1={p.x + 30}
                  y1={p.y}
                  x2={k.x - 46}
                  y2={k.y}
                  stroke={on ? edgeColor(trust[s]) : "#475569"}
                  strokeWidth={on ? 2 : 1}
                  strokeOpacity={on ? 0.9 : 0.5}
                  markerEnd="url(#wot-arrow)"
                />
              );
            }),
          )}
          {checked && <line x1={58} y1={122} x2={KEYS[0].x - 46} y2={KEYS[0].y} stroke="#5eead4" strokeWidth={2.5} strokeDasharray="6 3" />}
          <defs>
            <marker id="wot-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 Z" fill="#64748b" />
            </marker>
          </defs>

          <g>
            <circle cx={36} cy={122} r={22} className="fill-amber/15 stroke-amber" strokeWidth={1.5} />
            <text x={36} y={126} textAnchor="middle" className="fill-amber font-sans text-[11px] font-semibold">
              Alisa
            </text>
          </g>
          {PEOPLE.map((p) => (
            <g key={p.id}>
              <rect x={p.x - 30} y={p.y - 14} width={60} height={28} rx={14} className="fill-lab-2" stroke={edgeColor(trust[p.id])} strokeWidth={1.3} />
              <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-slate-200 font-sans text-[10.5px]">
                {p.name}
              </text>
            </g>
          ))}
          {KEYS.map((k) => {
            const ok = valid(k);
            const fake = k.id === "fake";
            return (
              <g key={k.id}>
                <motion.rect
                  x={k.x - 46}
                  y={k.y - 22}
                  width={100}
                  height={44}
                  rx={6}
                  className="fill-lab-2"
                  animate={{ stroke: ok ? (fake ? "#fb7185" : "#5eead4") : "#475569" }}
                  strokeWidth={ok ? 2.2 : 1.2}
                />
                <text x={k.x + 4} y={k.y - 5} textAnchor="middle" className="fill-slate-100 font-sans text-[11px] font-semibold">
                  🔑 {k.label}
                </text>
                <text x={k.x + 4} y={k.y + 11} textAnchor="middle" className="fill-slate-400 font-mono text-[9px]">
                  {k.fp}
                </text>
              </g>
            );
          })}
          <text x={392} y={226} textAnchor="middle" className="fill-rose-300/80 font-sans text-[9px]">
            pastki kalitni aslida Eva yuklagan
          </text>
        </svg>

        <div className="space-y-2.5">
          <p className="text-xs leading-relaxed text-slate-400">
            Kalitlar serverida «Bob» nomli ikkita ochiq kalit bor. Qaysi biri haqiqiy? Alisa tanishlariga qanchalik ishonishini belgilang. Qoida (klassik PGP): kalitni
            bitta <span className="text-neon">to‘liq</span> ishonchli odam yoki ikkita <span className="text-amber">qisman</span> ishonchli odam imzolagan bo‘lsa, u
            haqiqiy hisoblanadi.
          </p>
          {PEOPLE.map((p) => (
            <div key={p.id} className="rounded-lg border border-lab-3 bg-lab-2 p-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-200">{p.name}</span>
                <div className="inline-flex rounded-md border border-lab-3 p-0.5 text-[11px]">
                  {LEVELS.map((l) => (
                    <button
                      key={l.v}
                      type="button"
                      onClick={() => setTrust((t) => ({ ...t, [p.id]: l.v }))}
                      className={`rounded px-2 py-0.5 transition ${
                        trust[p.id] === l.v ? (l.v === 2 ? "bg-neon text-lab" : l.v === 1 ? "bg-amber text-lab" : "bg-slate-600 text-white") : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {l.t}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">{p.note}</p>
            </div>
          ))}
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
            Alisa Bobga qo‘ng‘iroq qilib, barmoq izini o‘zi solishtirdi
          </label>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={verdict}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`mt-4 rounded-lg border p-3 text-sm leading-relaxed ${
            verdict === "real"
              ? "border-neon/40 bg-neon/5 text-slate-200"
              : verdict === "none"
                ? "border-lab-3 bg-lab-2 text-slate-300"
                : "border-rose-400/40 bg-rose-500/10 text-rose-100"
          }`}
        >
          {verdict === "none" && "Hozircha Alisa hech qaysi kalitga ishona olmaydi. Xat yuborishdan oldin kimdir kalitni tasdiqlashi kerak."}
          {verdict === "real" && "Faqat haqiqiy kalit (A1F3…) tasdiqlandi. Alisa xatni shifrlaydi — uni faqat Bob ocha oladi."}
          {verdict === "fake" &&
            "Eva yutdi! Alisa soxta kalit bilan shifrlaydi. Eva xatni ochib o‘qiydi, so‘ng haqiqiy Bobning kaliti bilan qayta shifrlab, unga uzatadi. Na Alisa, na Bob buni sezadi — bu «o‘rtadagi odam» hujumi."}
          {verdict === "both" &&
            "Ziddiyat: bir odamning ikki xil kaliti tasdiqlandi! Demak, kimdir tekshirmasdan imzolagan. Kamolaga to‘liq ishonish xavfli — u Evaning kalitini ham imzolab bergan."}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
