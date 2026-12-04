"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { ALPHABET, letterCounts } from "@/lib/cipher";
import { EN_FREQ, UZ_FREQ } from "@/lib/frequencies";

type Tab = "uz" | "en" | "own";

/** Harflar chastotasi: o‘zbek, ingliz va foydalanuvchining o‘z matni. */
export function FrequencyChart() {
  const [tab, setTab] = useState<Tab>("uz");
  const [sorted, setSorted] = useState(false);
  const [own, setOwn] = useState(
    "Bu yerga istalgan o‘zbekcha matnni yozing yoki joylashtiring: masalan, sevimli she’ringiz yoki gazetadan bir xatboshi. Matn qancha uzun bo‘lsa, chastotalar shuncha barqaror bo‘ladi.",
  );

  const data = useMemo(() => {
    let freq: Record<string, number>;
    if (tab === "uz") freq = UZ_FREQ;
    else if (tab === "en") freq = EN_FREQ;
    else {
      const c = letterCounts(own);
      const total = Object.values(c).reduce((a, b) => a + b, 0) || 1;
      freq = Object.fromEntries(ALPHABET.split("").map((l) => [l, (c[l] / total) * 100]));
    }
    const rows = ALPHABET.split("").map((l) => ({ l, v: freq[l] ?? 0 }));
    if (sorted) rows.sort((a, b) => b.v - a.v);
    return rows;
  }, [tab, sorted, own]);

  const max = Math.max(...data.map((d) => d.v), 1);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {(
            [
              ["uz", "O‘zbek tili"],
              ["en", "Ingliz tili"],
              ["own", "Sizning matningiz"],
            ] as [Tab, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`rounded-md px-3 py-1.5 transition ${tab === k ? "bg-neon text-lab" : "text-slate-300"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" checked={sorted} onChange={(e) => setSorted(e.target.checked)} className="accent-neon" />
          Chastota bo‘yicha saralash
        </label>
      </div>

      {tab === "own" && (
        <textarea
          value={own}
          onChange={(e) => setOwn(e.target.value)}
          rows={3}
          className="mt-4 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 text-sm text-slate-100 outline-none focus:border-neon/60"
        />
      )}

      <div className="no-scrollbar mt-6 overflow-x-auto">
        <div className="flex h-56 min-w-[640px] items-end gap-1">
          {data.map((d, i) => (
            <motion.div
              layout
              key={d.l}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              className="flex flex-1 flex-col items-center justify-end"
              style={{ height: "100%" }}
            >
              <span className="mb-1 font-mono text-[0.6rem] text-slate-400">{d.v.toFixed(1)}</span>
              <motion.div
                className={`w-full rounded-t ${i < 3 && sorted ? "bg-amber" : "bg-neon/70"}`}
                initial={{ height: 0 }}
                whileInView={{ height: `${(d.v / max) * 82}%` }}
                animate={{ height: `${(d.v / max) * 82}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.015 }}
              />
              <span className="mt-1 font-mono text-sm font-bold text-slate-200">{d.l.toLowerCase()}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {tab === "en" &&
          "Ingliz tili: gazeta va romanlardagi 100 mingdan ortiq harf asosida (H. Beker va F. Piper ma’lumotlari). Eng ko‘p — e, t, a."}
        {tab === "uz" &&
          "O‘zbek tili (lotin yozuvi): ushbu sahifadagi o‘zbekcha matn asosida hisoblandi. Soddalik uchun o‘ va g‘ — o va g, sh va ch — ikki alohida harf sifatida sanaldi. Eng ko‘p — a va i."}
        {tab === "own" && "Matn qisqa bo‘lsa, chastotalar «umumiy» tablitsadan sezilarli farq qilishi mumkin."}
      </p>
    </div>
  );
}
