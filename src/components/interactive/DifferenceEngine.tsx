"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const f = (n: number) => n * n + n + 41;
const isPrime = (x: number) => {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
  return true;
};

function Wheel({ value, label, flash }: { value: number; label: string; flash: boolean }) {
  const digits = String(value).padStart(4, "0").split("");
  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex gap-1 rounded-xl border-2 p-2 transition-colors duration-300 ${
          flash ? "border-amber bg-amber/10" : "border-[#8a6a3a] bg-[#2a2116]"
        }`}
      >
        {digits.map((d, i) => (
          <div
            key={i}
            className="relative h-12 w-8 overflow-hidden rounded-md bg-gradient-to-b from-[#c9a35b] via-[#f0d58c] to-[#a07a35] shadow-inner"
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={`${i}-${d}`}
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold text-[#3b2a12]"
              >
                {d}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <span className="mt-2 text-xs text-slate-400">{label}</span>
    </div>
  );
}

/** Farqlar mashinasi g‘oyasi: ko‘paytirishsiz, faqat qo‘shish bilan jadval hisoblash. */
export function DifferenceEngine() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<0 | 1 | 2>(0); // 1: d1 → qiymat, 2: d2 → d1
  const [auto, setAuto] = useState(0);

  const value = f(n);
  const d1 = f(n + 1) - f(n);
  const d2 = 2;

  // dastak siklini bosqichma-bosqich boshqaramiz
  useEffect(() => {
    if (phase === 0) return;
    const t = setTimeout(() => {
      if (phase === 1) {
        setN((x) => x + 1);
        setPhase(2);
      } else setPhase(0);
    }, 420);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (auto <= 0 || phase !== 0) return;
    const t = setTimeout(() => {
      setPhase(1);
      setAuto((a) => a - 1);
    }, 260);
    return () => clearTimeout(t);
  }, [auto, phase]);

  const crank = () => setPhase(1);

  const history = Array.from({ length: n + 1 }, (_, i) => ({ i, v: f(i) }));

  return (
    <div>
      <p className="text-sm text-slate-400">
        Vazifa: <span className="font-mono text-amber">f(n) = n² + n + 41</span> jadvalini tuzish. Mashina ko‘paytirishni
        bilmaydi — u faqat bir g‘ildirakdagi sonni ikkinchisiga qo‘shadi.
      </p>

      <div className="mt-6 flex flex-wrap items-end justify-center gap-4 sm:gap-8">
        <Wheel value={value} label={`Natija: f(${n})`} flash={phase === 1} />
        <motion.span animate={{ opacity: phase === 1 ? 1 : 0.25, x: phase === 1 ? [-4, 0] : 0 }} className="mb-8 text-2xl text-amber">
          ←+
        </motion.span>
        <Wheel value={d1} label="1-farq" flash={phase === 2} />
        <motion.span animate={{ opacity: phase === 2 ? 1 : 0.25 }} className="mb-8 text-2xl text-amber">
          ←+
        </motion.span>
        <Wheel value={d2} label="2-farq (doimiy)" flash={false} />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <LabButton onClick={crank} disabled={phase !== 0 || auto > 0}>
          ⟳ Dastakni burash
        </LabButton>
        <LabButton variant="ghost" onClick={() => setAuto(10)} disabled={auto > 0}>
          10 marta burash
        </LabButton>
        <LabButton
          variant="ghost"
          onClick={() => {
            setAuto(0);
            setN(0);
            setPhase(0);
          }}
        >
          Boshidan
        </LabButton>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {history.map((h) => (
          <motion.span
            key={h.i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`rounded-md px-2 py-1 font-mono text-xs ${
              isPrime(h.v) ? "bg-neon/10 text-neon" : "bg-rose-400/15 text-rose-300"
            }`}
            title={`f(${h.i}) = ${h.v}`}
          >
            {h.v}
          </motion.span>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Qiziq tomoni: bu formula n = 0…39 uchun faqat tub sonlar beradi (yashil). Mashina buni «bilmaydi» — u shunchaki
        xatosiz qo‘shadi. Inson esa yuzlab qo‘shishda albatta adashadi.
      </p>
    </div>
  );
}
