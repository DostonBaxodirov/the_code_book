"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { mulberry32 } from "@/lib/cipher";
import { NAVAJO_LEXICON, type LexEntry } from "@/lib/navajo";

const PER_ROUND = 6;

function shuffle<T>(arr: readonly T[], seed: number): T[] {
  const rnd = mulberry32(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function deal(round: number): { left: LexEntry[]; right: LexEntry[] } {
  const pick = shuffle(NAVAJO_LEXICON, 1942 + round * 7).slice(0, PER_ROUND);
  return { left: pick, right: shuffle(pick, 77 + round) };
}

/** Navaxo harbiy lug‘ati: tabiatdagi so‘z → harbiy atama. */
export function NavajoLexicon() {
  const [round, setRound] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<{ l: string; r: string } | null>(null);
  const [misses, setMisses] = useState(0);

  const { left, right } = deal(round);
  const finished = done.length === PER_ROUND;

  useEffect(() => {
    if (!wrong) return;
    const t = setTimeout(() => setWrong(null), 650);
    return () => clearTimeout(t);
  }, [wrong]);

  function pickRight(id: string) {
    if (!sel || done.includes(id)) return;
    if (sel === id) {
      setDone((d) => [...d, id]);
      setSel(null);
    } else {
      setWrong({ l: sel, r: id });
      setMisses((m) => m + 1);
      setSel(null);
    }
  }

  function next() {
    setRound((r) => r + 1);
    setDone([]);
    setSel(null);
    setMisses(0);
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <div className="min-w-0 space-y-2">
          <p className="text-xs tracking-wider text-amber uppercase">Navaxo aytadi…</p>
          {left.map((e) => {
            const ok = done.includes(e.id);
            const bad = wrong?.l === e.id;
            return (
              <motion.button
                key={`${round}-${e.id}`}
                type="button"
                disabled={ok}
                onClick={() => setSel(e.id)}
                animate={bad ? { x: [0, -6, 6, -4, 0] } : { x: 0 }}
                className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${
                  ok ? "border-neon/50 bg-neon/10 text-neon" : sel === e.id ? "border-amber bg-amber/15 text-white" : bad ? "border-rose-400 bg-rose-500/15" : "border-lab-3 bg-lab-2 text-slate-200 hover:border-slate-500"
                }`}
              >
                <span className="text-xl">{e.icon}</span>
                <span className="min-w-0">
                  <span className="block">«{e.nature}»</span>
                  {ok && e.code && <span className="block font-mono text-[0.7rem] text-slate-400">{e.code}</span>}
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="min-w-0 space-y-2">
          <p className="text-xs tracking-wider text-neon uppercase">…qo‘mondon tushunadi</p>
          {right.map((e) => {
            const ok = done.includes(e.id);
            const bad = wrong?.r === e.id;
            return (
              <motion.button
                key={`${round}-r-${e.id}`}
                type="button"
                disabled={ok || !sel}
                onClick={() => pickRight(e.id)}
                animate={bad ? { x: [0, 6, -6, 4, 0] } : { x: 0 }}
                className={`flex min-h-[3.25rem] w-full items-center rounded-lg border px-3 py-2 text-left text-sm transition ${
                  ok ? "border-neon/50 bg-neon/10 text-neon" : bad ? "border-rose-400 bg-rose-500/15" : sel ? "border-lab-3 bg-lab-2 text-slate-200 hover:border-amber" : "border-lab-3 bg-lab-2 text-slate-400"
                }`}
              >
                {e.military}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-slate-400">
          {sel ? "Endi o‘ng ustundan ma’nosini tanlang." : finished ? "" : "Chap ustundan so‘zni tanlang."} Xatolar: <b className="font-mono text-white">{misses}</b>
        </p>
        <AnimatePresence>
          {finished && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-3">
              <span className="text-sm text-neon">{misses === 0 ? "Bexato! Siz lug‘atni navaxolardek bilasiz." : "Raund tugadi."}</span>
              <LabButton onClick={next}>Yangi so‘zlar →</LabButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
