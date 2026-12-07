"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits } from "@/lib/cipher";

const SETS = [
  { n: 6, label: "6 harf (o‘quv modeli)", sym: "ABCDEF" },
  { n: 10, label: "10 raqam (spidometr)", sym: "0123456789" },
  { n: 26, label: "26 harf (haqiqiy Enigma)", sym: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
];

/** Rotorlar spidometr kabi: o‘ngdagisi har qadamda, chapdagisi esa to‘liq aylanishdan keyin suriladi. */
export function RotorOdometer() {
  const [set, setSet] = useState(0);
  const [k, setK] = useState(2);
  const [count, setCount] = useState(0);
  const [auto, setAuto] = useState(0);

  const { n, sym } = SETS[set];
  const period = n ** k;
  const shown = count % period;
  const digits = Array.from({ length: k }, (_, i) => Math.floor(shown / n ** (k - 1 - i)) % n);
  const back = count > 0 && shown === 0;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => {
      // to‘liq aylanish nuqtasida to‘xtash
      const boundary = (Math.floor(count / period) + 1) * period;
      if (count + auto >= boundary) {
        setCount(boundary);
        setAuto(0);
      } else setCount(count + auto);
    }, 70);
    return () => clearTimeout(t);
  }, [auto, count, period]);

  const fast = Math.max(1, Math.round(period / 160));

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <div className="flex flex-wrap rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {SETS.map((s, i) => (
            <button
              key={s.n}
              type="button"
              onClick={() => {
                setSet(i);
                setCount(0);
                setAuto(0);
              }}
              className={`rounded-md px-3 py-1.5 transition ${set === i ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {[1, 2, 3].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setK(v);
                setCount(0);
                setAuto(0);
              }}
              className={`rounded-md px-3 py-1.5 transition ${k === v ? "bg-amber text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {v} rotor
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-10">
        <div className="flex gap-2 rounded-2xl border-2 border-lab-3 bg-[#0b0d12] p-3 shadow-inner">
          {digits.map((d, i) => (
            <div key={i} className="relative h-20 w-14 overflow-hidden rounded-lg bg-gradient-to-b from-slate-300 via-white to-slate-300 shadow-inner">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={`${i}-${d}`}
                  initial={{ y: -40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 40, opacity: 0 }}
                  transition={{ duration: auto ? 0.05 : 0.25 }}
                  className="absolute inset-0 flex items-center justify-center font-mono text-4xl font-bold text-lab"
                >
                  {sym[d]}
                </motion.span>
              </AnimatePresence>
              <span className="absolute bottom-0.5 left-0 w-full text-center text-[0.55rem] font-semibold text-slate-500 uppercase">
                {i === k - 1 ? "tez" : i === 0 && k > 1 ? "sekin" : "o‘rta"}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center sm:text-left">
          <p className="text-sm text-slate-400">Shifrlangan harflar:</p>
          <p className="font-mono text-3xl font-bold text-white">{groupDigits(count)}</p>
          <p className="mt-2 text-sm text-slate-400">
            Takrorlanish davri: <b className="font-mono text-amber">{k > 1 ? `${Array(k).fill(n).join(" × ")} = ` : ""}{groupDigits(period)}</b>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-5 h-2 max-w-md overflow-hidden rounded-full bg-lab-3">
        <motion.div className="h-full bg-gradient-to-r from-neon to-amber" animate={{ width: `${back ? 100 : (shown / period) * 100}%` }} transition={{ duration: 0.1 }} />
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <LabButton onClick={() => setCount((c) => c + 1)} disabled={!!auto}>
          Harf bosish
        </LabButton>
        <LabButton variant="ghost" onClick={() => setAuto(1)} disabled={!!auto}>
          Avto (sekin)
        </LabButton>
        <LabButton variant="ghost" onClick={() => setAuto(fast)} disabled={!!auto}>
          Avto (tez)
        </LabButton>
        <LabButton variant="ghost" onClick={() => { setAuto(0); setCount(0); }}>
          Nolga qaytarish
        </LabButton>
      </div>

      <AnimatePresence>
        {back && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-center text-sm text-amber">
            {groupDigits(period)} ta harfdan keyin barcha rotorlar boshlang‘ich holatga qaytdi — shundan so‘ng shifr alifbolari takrorlana boshlaydi.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
