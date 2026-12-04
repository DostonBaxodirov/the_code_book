"use client";

import { motion } from "motion/react";
import { useState } from "react";

// O‘zimiz tasodifiy tanlagan juftliklar
const PAIRS: [string, string][] = [
  ["A", "K"],
  ["B", "Q"],
  ["C", "X"],
  ["D", "M"],
  ["E", "T"],
  ["F", "W"],
  ["G", "L"],
  ["H", "Z"],
  ["I", "U"],
  ["J", "R"],
  ["N", "S"],
  ["O", "Y"],
  ["P", "V"],
];

const MAP: Record<string, string> = {};
for (const [a, b] of PAIRS) {
  MAP[a] = b;
  MAP[b] = a;
}

/** Qadimgi hind usuli: harflar juft-juft bog‘lanadi va bir-biri bilan almashtiriladi. */
export function PairCipher() {
  const [text, setText] = useState("ertaga bozorda uchrashamiz");
  const [hover, setHover] = useState<string | null>(null);
  const out = text.replace(/[A-Za-z]/g, (ch) => MAP[ch.toUpperCase()] ?? ch);

  return (
    <div>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-2">
        {PAIRS.map(([a, b], i) => {
          const on = hover === a || hover === b;
          return (
            <motion.div
              key={a}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`flex shrink-0 flex-col items-center rounded-lg px-2 py-1.5 font-mono text-lg font-bold transition ${
                on ? "bg-neon text-lab" : "bg-lab-2 text-slate-200"
              }`}
            >
              <span>{a}</span>
              <span className={`my-0.5 h-4 w-px ${on ? "bg-lab" : "bg-slate-500"}`} />
              <span>{b}</span>
            </motion.div>
          );
        })}
      </div>

      <label className="mt-4 block text-sm text-slate-400">
        Ochiq matn:
        <input
          value={text}
          maxLength={60}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
        />
      </label>
      <p className="mt-4 text-sm text-slate-400">Shifrmatn (harf ustiga boring):</p>
      <p className="mt-1 flex flex-wrap font-mono text-xl tracking-wider">
        {out.split("").map((ch, i) => (
          <span
            key={i}
            onMouseEnter={() => setHover(ch.toUpperCase())}
            onMouseLeave={() => setHover(null)}
            className={`cursor-default rounded px-[1px] ${
              /[A-Za-z]/.test(ch) ? "text-amber hover:bg-amber/20" : "text-slate-500"
            }`}
          >
            {ch === " " ? " " : ch.toUpperCase()}
          </span>
        ))}
      </p>
      <p className="mt-3 text-xs text-slate-500">
        Qiziq xususiyati: shifrlash va ochish bir xil amal — shifrmatnni yana bir bor «shifrlasangiz»,
        asl matn qaytadi.
      </p>
    </div>
  );
}
