"use client";

import { motion } from "motion/react";
import { groupDigits } from "@/lib/cipher";

const LB = 0.45359;
const ROWS = [
  {
    name: "Oltin",
    lb: [1014, 1907],
    bar: 12.4,
    color: "from-yellow-200 via-amber-300 to-amber-600",
    note: "1819 va 1821-yillardagi ikki ko‘mma",
  },
  {
    name: "Kumush",
    lb: [3812, 1288],
    bar: 31,
    color: "from-slate-100 via-slate-300 to-slate-500",
    note: "standart quyma ≈ 31 kg",
  },
];

/** Beyl xazinasining hajmini ko‘z bilan his qilish: quymalar soni. */
export function BealeTreasure() {
  return (
    <div className="space-y-6">
      {ROWS.map((r) => {
        const totalLb = r.lb[0] + r.lb[1];
        const kg = totalLb * LB;
        const bars = Math.round(kg / r.bar);
        return (
          <div key={r.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-xl font-bold text-white">{r.name}</p>
              <p className="font-mono text-sm text-slate-300">
                {r.lb[0]} + {r.lb[1]} = {totalLb} funt ≈ <b className="text-amber">{groupDigits(Math.round(kg))} kg</b>
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {Array.from({ length: bars }, (_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: -10, scale: 0.6 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.012 }}
                  className={`h-3 w-6 rounded-[3px] bg-gradient-to-b ${r.color} shadow-[inset_0_-1px_0_rgba(0,0,0,0.25)]`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              ≈ {bars} ta quyma ({r.note}
              {r.name === "Oltin" ? "; standart quyma ≈ 12,4 kg" : ""})
            </p>
          </div>
        );
      })}
      <div className="grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">Qimmatbaho toshlar</p>
          <p className="mt-1 text-white">13 000 dollarlik (1821-yil narxida)</p>
        </div>
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">Taqqoslash uchun</p>
          <p className="mt-1 text-white">Oltinning o‘zi bitta yengil avtomobildan og‘irroq</p>
        </div>
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">Kitob yozilgan paytdagi bahosi</p>
          <p className="mt-1 text-white">kamida 20 million dollar</p>
        </div>
      </div>
    </div>
  );
}
