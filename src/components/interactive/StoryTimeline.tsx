"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

export type StoryEvent = { date: string; title: string; text: string; tone?: "neutral" | "bad" | "good" };

const TONE = {
  neutral: { dot: "bg-slate-300", text: "text-slate-300" },
  bad: { dot: "bg-rose-400", text: "text-rose-300" },
  good: { dot: "bg-neon", text: "text-neon" },
};

/** Qadamma-qadam xronologiya: nuqtalar chizig‘i va joriy voqea kartasi. */
export function StoryTimeline({ events }: { events: StoryEvent[] }) {
  const [i, setI] = useState(0);
  const e = events[i];
  const tone = TONE[e.tone ?? "neutral"];

  return (
    <div>
      <div className="relative px-2 pt-2 pb-8">
        <div className="absolute top-[1.15rem] right-4 left-4 h-0.5 bg-lab-3" />
        <motion.div className="absolute top-[1.15rem] left-4 h-0.5 bg-gradient-to-r from-amber to-neon" animate={{ width: `calc((100% - 2rem) * ${i / (events.length - 1)})` }} />
        <div className="relative flex justify-between">
          {events.map((ev, k) => (
            <button key={k} type="button" onClick={() => setI(k)} className="group relative flex flex-col items-center" aria-label={ev.date}>
              <motion.span
                animate={{ scale: k === i ? 1.35 : 1 }}
                className={`h-4 w-4 rounded-full border-2 border-lab ${k <= i ? TONE[ev.tone ?? "neutral"].dot : "bg-lab-3"} ${k === i ? "ring-2 ring-white/60" : ""}`}
              />
              <span className={`absolute top-6 hidden font-mono text-[0.6rem] whitespace-nowrap sm:block ${k === i ? "text-amber" : "text-slate-500 group-hover:text-slate-300"}`}>
                {k === i || k === 0 || k === events.length - 1 ? ev.date.split(",")[0] : ""}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="rounded-xl bg-lab-2 p-5">
          <p className={`font-mono text-xs ${tone.text}`}>{e.date}</p>
          <p className="mt-1 font-display text-xl font-bold text-white">{e.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{e.text}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex items-center gap-2">
        <LabButton variant="ghost" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>
          ← Oldingi
        </LabButton>
        <LabButton onClick={() => setI(Math.min(events.length - 1, i + 1))} disabled={i === events.length - 1}>
          Keyingi →
        </LabButton>
        <span className="ml-auto font-mono text-xs text-slate-500">
          {i + 1} / {events.length}
        </span>
      </div>
    </div>
  );
}
