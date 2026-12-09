"use client";

import { motion } from "motion/react";
import { SIGNS, type Cartouche } from "@/lib/hieroglyphs";

/** Kartush (fir’avn ismi atrofidagi oval halqa). Belgilar guruhlarda ustma-ust joylashadi. */
export function CartoucheView({
  c,
  big = false,
  active,
  tone,
  onSign,
}: {
  c: Cartouche;
  big?: boolean;
  /** joriy belgi (yassilangan tartib bo‘yicha) */
  active?: number;
  /** har bir belgi uchun rang klassi */
  tone?: (i: number) => string | undefined;
  onSign?: (i: number) => void;
}) {
  const starts = c.groups.map((_, gi) => c.groups.slice(0, gi).reduce((n, g) => n + g.length, 0));
  const one = big ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl";
  const two = big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl";
  return (
    <div className="inline-flex max-w-full items-stretch">
      <div className="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden rounded-full border-[3px] border-amber/80 bg-amber/5 px-5 py-3 shadow-[inset_0_0_0_2px_rgba(16,19,26,0.6)] sm:gap-2.5 sm:px-7">
        {c.groups.map((g, gi) => (
          <div key={gi} className="flex shrink-0 flex-col items-center justify-center gap-1">
            {g.map((id, si) => {
              const i = starts[gi] + si;
              const isActive = active === i;
              return (
                <motion.button
                  key={i}
                  type="button"
                  disabled={!onSign}
                  onClick={() => onSign?.(i)}
                  animate={{ scale: isActive ? 1.15 : 1 }}
                  title={SIGNS[id].pic}
                  aria-label={SIGNS[id].pic}
                  className={`font-hiero leading-none transition-colors ${g.length > 1 ? two : one} ${
                    isActive ? "text-amber drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]" : (tone?.(i) ?? "text-slate-100")
                  } ${onSign ? "cursor-pointer hover:text-amber" : "cursor-default"}`}
                >
                  {SIGNS[id].g}
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>
      {/* kartush tugunchasi */}
      <div className="my-2 -ml-0.5 w-2 rounded-r-md border-[3px] border-l-0 border-amber/80" aria-hidden />
    </div>
  );
}
