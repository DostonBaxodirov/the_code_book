"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

/** Matn ichidagi atama: ustiga borilganda yoki bosilganda qisqa izoh chiqadi. */
export function Term({ children, def }: { children: ReactNode; def: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="term-btn"
        aria-describedby={open ? id : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        {children}
      </button>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 w-72 max-w-[80vw] -translate-x-1/2">
        <AnimatePresence>
          {open && (
            <motion.span
              role="tooltip"
              id={id}
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="block rounded-lg border border-gold/40 bg-lab px-3.5 py-2.5 font-sans text-[0.82rem] leading-snug text-paper shadow-xl"
            >
              {def}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
