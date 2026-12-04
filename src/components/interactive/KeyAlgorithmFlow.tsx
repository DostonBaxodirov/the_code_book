"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { caesar } from "@/lib/cipher";

const PLAIN = "soat beshda uchrashamiz";
const CIPHER = caesar(PLAIN, 3);

const PHASES = [
  { pos: 0, text: PLAIN, cls: "text-slate-100", note: "Ali ochiq matnni yozdi." },
  { pos: 0, text: CIPHER, cls: "text-amber", note: "Algoritm + kalit (3) → shifrmatn." },
  { pos: 1, text: CIPHER, cls: "text-amber", note: "Xabar yo‘lda. Ayg‘oqchi uni ushlab oldi…" },
  { pos: 1, text: "??? ?????? ???????????", cls: "text-rose-400", note: "…lekin kalitsiz hech narsa tushunmadi." },
  { pos: 2, text: CIPHER, cls: "text-amber", note: "Bobur xabarni oldi." },
  { pos: 2, text: PLAIN, cls: "text-neon", note: "Bobur ham o‘sha kalitni biladi → ochiq matn tiklandi." },
];

function Person({ name, role, active, icon }: { name: string; role: string; active: boolean; icon: string }) {
  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-3 text-center transition ${
        active ? "border-neon/60 bg-neon/10" : "border-lab-3 bg-lab-2"
      }`}
    >
      <span className="text-3xl" aria-hidden>
        {icon}
      </span>
      <span className="text-sm font-semibold text-slate-100">{name}</span>
      <span className="text-[0.7rem] text-slate-400">{role}</span>
    </div>
  );
}

/** Jo‘natuvchi → shifrmatn → qabul qiluvchi; o‘rtada kalitsiz ayg‘oqchi. */
export function KeyAlgorithmFlow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % PHASES.length), 2100);
    return () => clearInterval(id);
  }, []);
  const ph = PHASES[i];

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        <Person name="Ali" role="jo‘natuvchi · kalit: 3" icon="🧑‍💼" active={ph.pos === 0} />
        <Person name="Ayg‘oqchi" role="algoritmni biladi, kalitni — yo‘q" icon="🕵️" active={ph.pos === 1} />
        <Person name="Bobur" role="qabul qiluvchi · kalit: 3" icon="🧑‍🎓" active={ph.pos === 2} />
      </div>

      <div className="relative mt-5 h-20 rounded-xl bg-lab-2">
        <div className="absolute top-1/2 right-[16%] left-[16%] h-px bg-gradient-to-r from-neon/40 via-rose-400/40 to-neon/40" />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2"
          animate={{ left: ["4%", "34%", "64%"][ph.pos] }}
          transition={{ type: "spring", stiffness: 70, damping: 16 }}
          style={{ width: "32%" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className={`truncate rounded-lg border border-lab-3 bg-lab px-2 py-2 text-center font-mono text-xs sm:text-sm ${ph.cls}`}
            >
              {ph.text}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-4 text-center text-sm text-slate-300"
        >
          {ph.note}
        </motion.p>
      </AnimatePresence>
      <div className="mt-3 flex justify-center gap-1.5">
        {PHASES.map((_, k) => (
          <button
            key={k}
            type="button"
            aria-label={`${k + 1}-bosqich`}
            onClick={() => setI(k)}
            className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-neon" : "w-1.5 bg-slate-600"}`}
          />
        ))}
      </div>
    </div>
  );
}
