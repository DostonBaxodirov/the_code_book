"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { caesar, factorial, groupDigits, humanDuration } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const SECRET_SHIFT = 11;
const CIPHER = caesar("ertaga tongda hujum boshlanadi", SECRET_SHIFT);
const FACT26 = factorial(26);

const SPACES = [
  { label: "Sezar shifri", keys: 25, shown: "25" },
  { label: "4 xonali PIN-kod", keys: 1e4, shown: "10 000" },
  { label: "6 xonali SMS-kod", keys: 1e6, shown: "1 000 000" },
  { label: "Umumiy almashtirish shifri (26!)", keys: Number(FACT26), shown: groupDigits(FACT26) },
];

/** Barcha kalitlarni sinab ko‘rish hujumi va kalitlar fazosini taqqoslash. */
export function BruteForce() {
  const [count, setCount] = useState(0);
  const [speed, setSpeed] = useState<"human" | "pc">("human");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    setCount(0);
    let k = 0;
    timer.current = setInterval(() => {
      k++;
      setCount(k);
      if (k >= 25 && timer.current) clearInterval(timer.current);
    }, 130);
  };

  const perSec = speed === "human" ? 1 : 1e9;
  const maxLog = Math.log10(Number(FACT26));

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <p className="text-sm text-slate-400">Ushlab olingan Sezar shifrmatni:</p>
        <p className="mt-1 font-mono text-lg text-amber">{CIPHER}</p>
        <div className="mt-3">
          <LabButton onClick={run}>Barcha 25 kalitni sinash</LabButton>
        </div>
        <ol className="mt-4 h-64 space-y-0.5 overflow-y-auto rounded-xl bg-lab-2 p-3 font-mono text-[0.8rem]">
          {Array.from({ length: count }, (_, i) => i + 1).map((k) => {
            const hit = k === SECRET_SHIFT;
            return (
              <motion.li
                key={k}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex gap-3 rounded px-2 py-0.5 ${hit ? "bg-neon/20 text-neon" : "text-slate-400"}`}
              >
                <span className="w-8 text-right text-slate-500">{k}:</span>
                <span>{caesar(CIPHER, -k, false)}</span>
                {hit && <span className="ml-auto">✓ ma’noli!</span>}
              </motion.li>
            );
          })}
          {count === 0 && <li className="text-slate-600">Natijalar shu yerda paydo bo‘ladi…</li>}
        </ol>
        <p className="mt-2 text-xs text-slate-500">
          Sezar shifrida atigi 25 ta kalit bor — ularning ichidan ma’noli bittasini topish bolalar
          o‘yini.
        </p>
      </div>

      <div>
        <div className="mb-4 inline-flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          <button
            type="button"
            onClick={() => setSpeed("human")}
            className={`rounded-md px-3 py-1.5 ${speed === "human" ? "bg-neon text-lab" : "text-slate-300"}`}
          >
            Odam: 1 kalit/soniya
          </button>
          <button
            type="button"
            onClick={() => setSpeed("pc")}
            className={`rounded-md px-3 py-1.5 ${speed === "pc" ? "bg-neon text-lab" : "text-slate-300"}`}
          >
            Kompyuter: 1 mlrd/soniya
          </button>
        </div>
        <div className="space-y-4">
          {SPACES.map((s, i) => {
            const w = Math.max(2, (Math.log10(s.keys) / maxLog) * 100);
            return (
              <div key={s.label}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
                  <span className="text-slate-200">{s.label}</span>
                  <span className="text-xs text-slate-400">
                    hammasini sinash: <b className="text-neon">{humanDuration(s.keys / perSec)}</b>
                  </span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-lab-3">
                  <motion.div
                    className={`h-full rounded-full ${i === SPACES.length - 1 ? "bg-amber" : "bg-neon/70"}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${w}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: i * 0.15 }}
                  />
                </div>
                <p className="mt-0.5 font-mono text-[0.7rem] break-all text-slate-500">{s.shown} ta kalit</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-slate-500">Chiziqlar logarifmik shkalada: har bir bo‘lak — 10 barobar o‘sish.</p>
      </div>
    </div>
  );
}
