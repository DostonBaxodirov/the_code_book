"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const ORDERS = [
  [0, 1, 2, 3, 4],
  [2, 3, 0, 1, 4],
  [4, 0, 3, 2, 1],
  [1, 4, 2, 0, 3],
];
const WORD = "KITOB";
const SUB = "NLWRE"; // Sezar +3

/** Bir xil so‘z: chapda harflar o‘rnini almashtiradi, o‘ngda o‘rnida qolib, boshqa harfga aylanadi. */
export function TranspVsSubst() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), 1700);
    return () => clearInterval(id);
  }, []);
  const order = ORDERS[t % ORDERS.length];
  const subOn = t % 2 === 1;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-xl bg-lab-2 p-5">
        <p className="text-sm font-semibold text-neon">Transpozitsiya</p>
        <p className="text-xs text-slate-400">Harf o‘zligini saqlaydi, lekin joyini o‘zgartiradi</p>
        <div className="mt-5 flex justify-center gap-2">
          {order.map((i) => (
            <motion.span
              layout
              key={WORD[i]}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="flex h-14 w-12 items-center justify-center rounded-lg border border-neon/40 bg-lab font-mono text-2xl font-bold text-neon"
            >
              {WORD[i]}
            </motion.span>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-lab-2 p-5">
        <p className="text-sm font-semibold text-amber">Almashtirish</p>
        <p className="text-xs text-slate-400">Harf joyini saqlaydi, lekin o‘zligini o‘zgartiradi</p>
        <div className="mt-5 flex justify-center gap-2" style={{ perspective: 400 }}>
          {WORD.split("").map((ch, i) => {
            const shown = subOn ? SUB[i] : ch;
            return (
              <span key={i} className="relative h-14 w-12">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={shown}
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={{ rotateX: 90, opacity: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.08 }}
                    className={`absolute inset-0 flex items-center justify-center rounded-lg border bg-lab font-mono text-2xl font-bold ${
                      subOn ? "border-amber/50 text-amber" : "border-slate-600 text-slate-200"
                    }`}
                  >
                    {shown}
                  </motion.span>
                </AnimatePresence>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
