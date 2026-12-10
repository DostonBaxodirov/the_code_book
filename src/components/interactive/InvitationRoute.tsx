"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits, humanDuration } from "@/lib/cipher";

type Mode = "paper" | "email";

const INVITE = "Tug‘ilgan kunimga keling! Shanba, soat 18:00, Bog‘ ko‘chasi 12-uy. — Alisa";
const ARMOR = "-----BEGIN PGP MESSAGE-----\nhQEMA0f3Kp2xW8eQAQf+Lr4vT9mZc1Yq0sNw7uJ2gHx3BdKe\nPpV6oQa8tR5yW0iL1nXzC4fE7jM9sU2kG3hD6bN8vA1qY5w=\n-----END PGP MESSAGE-----";

const STEPS: Record<Mode, { t: string; sec: number }[]> = {
  paper: [
    { t: "Alisa qaysi pochta qutisiga tashlaganini bilmayman — shaharda yuzlab quti bor.", sec: 0 },
    { t: "Do‘stlaridan birining manzilini aniqladim.", sec: 2 * 86400 },
    { t: "O‘sha hududning saralash bo‘limiga yashirincha ishga kirdim.", sec: 86400 },
    { t: "Har bir konvertni qo‘lda ko‘ryapman: 4 000 ta xat…", sec: 8 * 3600 },
    { t: "Topdim! Bug‘da ochaman, o‘qiyman va hech narsa bo‘lmagandek qayta yopaman.", sec: 3600 },
  ],
  email: [
    { t: "Uyimdan turib Alisa ishlatadigan mahalliy serverga kirdim.", sec: 0.4 },
    { t: "Filtr qo‘ydim: «yuboruvchi = alisa@…».", sec: 0.01 },
    { t: "Topildi. Konvert yo‘q — darhol o‘qiyman.", sec: 0.01 },
    { t: "Xatni yo‘liga qo‘yib yubordim. Alisa hech narsa sezmaydi.", sec: 0.01 },
  ],
};

const HOUSE = (x: number, y: number, label: string, tone: string) => (
  <g key={label}>
    <path d={`M${x - 22} ${y} L${x} ${y - 20} L${x + 22} ${y} Z`} className={tone} />
    <rect x={x - 17} y={y} width={34} height={24} rx={2} className="fill-lab-2 stroke-slate-500" />
    <text x={x} y={y + 40} textAnchor="middle" className="fill-slate-300 font-sans text-[10px]">
      {label}
    </text>
  </g>
);

/** Qog‘oz xat va e-mail: Eva taklifnomani qanchalik oson ushlaydi. */
export function InvitationRoute() {
  const [mode, setMode] = useState<Mode>("paper");
  const [enc, setEnc] = useState(false);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [daily, setDaily] = useState(5); // 10^daily ta xat

  const steps = STEPS[mode];
  const done = run > 0 && step >= steps.length;

  useEffect(() => {
    if (run === 0) return;
    const n = STEPS[mode].length;
    const timers = Array.from({ length: n }, (_, k) => setTimeout(() => setStep(k + 1), 750 * (k + 1)));
    return () => timers.forEach(clearTimeout);
  }, [run, mode]);

  const send = () => {
    setStep(0);
    setRun((r) => r + 1);
  };
  const switchMode = (m: Mode) => {
    setMode(m);
    setStep(0);
    setRun(0);
  };

  const box = (run * 3) % 5;
  const path =
    mode === "paper"
      ? { x: [60, 150, 300, 540], y: [100, 36 + box * 30, 100, 100] }
      : { x: [60, 205, 380, 540], y: [100, 100, 66, 100] };
  const eveTotal = steps.slice(0, step).reduce((s, x) => s + x.sec, 0);

  const letters = Math.pow(10, daily);
  const handHours = letters / 500;
  const filterSec = letters / 1e6;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-lab-3 p-0.5 text-xs">
          {(["paper", "email"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`rounded-md px-3 py-1.5 transition ${mode === m ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {m === "paper" ? "Qog‘oz xat" : "E-mail"}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={enc} onChange={(e) => setEnc(e.target.checked)} />
          Alisa PGP bilan shifrlaydi
        </label>
        <span className="ml-auto">
          <LabButton onClick={send}>{run ? "Yana yuborish" : "Taklifnomani yuborish"}</LabButton>
        </span>
      </div>

      <svg viewBox="0 0 600 200" className="mt-4 w-full rounded-xl border border-lab-3 bg-[#0b0e14]" role="img" aria-label="Taklifnoma yo‘li">
        <polyline
          points={path.x.map((x, k) => `${x},${path.y[k]}`).join(" ")}
          fill="none"
          stroke="#334155"
          strokeWidth={1.5}
          strokeDasharray="4 5"
        />
        {HOUSE(60, 92, "Alisa", "fill-amber/70")}
        {HOUSE(540, 92, "Do‘sti", "fill-neon/60")}

        {mode === "paper" ? (
          <>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={`mb${k}`}>
                <rect x={142} y={28 + k * 30} width={16} height={16} rx={3} className={k === box && run ? "fill-rose-500/70" : "fill-rose-900/50"} />
              </g>
            ))}
            <text x={150} y={196} textAnchor="middle" className="fill-slate-500 font-sans text-[9px]">
              pochta qutilari
            </text>
            <rect x={262} y={78} width={76} height={44} rx={5} className="fill-lab-2 stroke-slate-500" />
            <text x={300} y={104} textAnchor="middle" className="fill-slate-300 font-sans text-[10px]">
              saralash bo‘limi
            </text>
            <g>
              <circle cx={300} cy={160} r={12} className="fill-rose-500/20 stroke-rose-400" />
              <text x={300} y={164} textAnchor="middle" className="fill-rose-300 font-sans text-[10px] font-bold">
                Eva
              </text>
              <line x1={300} y1={148} x2={300} y2={123} stroke="#fb7185" strokeDasharray="2 3" />
            </g>
          </>
        ) : (
          <>
            <rect x={180} y={84} width={50} height={32} rx={4} className="fill-lab-2 stroke-slate-500" />
            <text x={205} y={104} textAnchor="middle" className="fill-slate-300 font-sans text-[10px]">
              server
            </text>
            <ellipse cx={380} cy={66} rx={46} ry={22} className="fill-lab-2 stroke-slate-600" />
            <text x={380} y={70} textAnchor="middle" className="fill-slate-400 font-sans text-[10px]">
              Internet
            </text>
            <g>
              <circle cx={205} cy={170} r={12} className="fill-rose-500/20 stroke-rose-400" />
              <text x={205} y={174} textAnchor="middle" className="fill-rose-300 font-sans text-[10px] font-bold">
                Eva
              </text>
              <motion.line
                x1={205}
                y1={158}
                x2={205}
                y2={117}
                stroke="#fb7185"
                strokeDasharray="3 4"
                animate={{ strokeDashoffset: [0, -14] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              />
              <text x={222} y={145} className="fill-rose-300/80 font-sans text-[9px]">
                uydan turib
              </text>
            </g>
          </>
        )}

        {run > 0 && (
          <motion.g
            key={`env${run}-${mode}`}
            initial={{ x: path.x[0], y: path.y[0] }}
            animate={{ x: path.x, y: path.y }}
            transition={{ duration: (steps.length * 750) / 1000, ease: "easeInOut", times: [0, 0.3, 0.65, 1] }}
          >
            <rect x={-10} y={-7} width={20} height={14} rx={2} className={enc ? "fill-neon" : "fill-amber"} />
            <path d="M-10 -7 L0 1 L10 -7" fill="none" stroke="#10131a" strokeWidth={1.3} />
          </motion.g>
        )}
      </svg>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-rose-400/25 bg-rose-500/5 p-4">
          <p className="flex items-center justify-between text-xs text-rose-300">
            <span className="font-semibold tracking-wide uppercase">Eva kundaligi</span>
            <span className="font-mono">{run ? humanDuration(eveTotal) : "—"}</span>
          </p>
          <ol className="mt-2 space-y-1.5 text-sm text-slate-300">
            <AnimatePresence>
              {steps.slice(0, step).map((s, k) => (
                <motion.li key={`${mode}${run}${k}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2">
                  <span className="font-mono text-rose-300/80">{k + 1}.</span>
                  <span>{s.t}</span>
                </motion.li>
              ))}
            </AnimatePresence>
            {!run && <li className="text-slate-500">Taklifnomani yuboring va Evaning harakatlarini kuzating.</li>}
          </ol>
        </div>
        <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">Eva o‘qigan narsa</p>
          {done ? (
            <motion.pre
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-2 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap ${enc ? "text-neon/80" : "text-amber"}`}
            >
              {enc ? ARMOR : INVITE}
            </motion.pre>
          ) : (
            <p className="mt-2 text-sm text-slate-500">…</p>
          )}
          {done && (
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {enc
                ? "Eva xatni ushladi, lekin ichida faqat harf-raqamlar uyumi. Uni faqat do‘stining yopiq kaliti ochadi."
                : mode === "paper"
                  ? "Eva maqsadiga erishdi, lekin bunga uch kundan ortiq vaqt va katta tavakkal ketdi."
                  : "Bir soniya ham ketmadi — va hech qanday iz qolmadi."}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-lab-3 p-4">
        <p className="text-sm font-semibold text-slate-200">Qarmoq va to‘r: butun shahar pochtasi</p>
        <label className="mt-2 flex items-center gap-3 text-xs text-slate-400">
          Kuniga xatlar: <b className="w-24 font-mono text-sm text-white">{groupDigits(letters)}</b>
          <input type="range" min={3} max={8} value={daily} onChange={(e) => setDaily(+e.target.value)} className="flex-1 accent-neon" />
        </label>
        <div className="mt-3 space-y-2 text-xs">
          <Bar label="Qarmoq: bitta odam qo‘lda (soatiga 500 ta konvert)" value={humanDuration(handHours * 3600)} frac={Math.min(1, Math.log10(handHours * 3600 + 1) / 11)} tone="bg-amber" />
          <Bar label="To‘r: kompyuter filtri (soniyasiga 1 mln xat)" value={humanDuration(filterSec)} frac={Math.min(1, Math.log10(filterSec + 1) / 11)} tone="bg-rose-400" />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          Zimmermann aynan shu farqdan qo‘rqqan: qog‘oz xatni kuzatish — baliqni bittalab qarmoq bilan tutish, elektron xatni kuzatish esa butun dengizga to‘r
          tashlash.
        </p>
      </div>
    </div>
  );
}

function Bar({ label, value, frac, tone }: { label: string; value: string; frac: number; tone: string }) {
  return (
    <div>
      <div className="flex justify-between gap-2 text-slate-400">
        <span>{label}</span>
        <span className="font-mono text-slate-200">{value}</span>
      </div>
      <div className="mt-1 h-2 rounded bg-lab-3">
        <motion.div className={`h-2 rounded ${tone}`} animate={{ width: `${Math.max(1.5, frac * 100)}%` }} />
      </div>
    </div>
  );
}
