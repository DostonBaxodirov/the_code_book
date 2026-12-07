"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";

function useActiveSection(items: readonly TocItem[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = items.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);
  return active;
}

function usePastHero() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return past;
}

export function Toc({ items }: { items: readonly TocItem[] }) {
  const active = useActiveSection(items);
  const past = usePastHero();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Katta ekran: chap tomonda doimiy mundarija (hero’dan keyin ko‘rinadi) */}
      <nav
        aria-label="Mundarija"
        className={`fixed top-24 left-6 z-30 hidden w-60 font-sans transition-opacity duration-500 2xl:block ${
          past ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.2em] text-ink-soft/70 uppercase">
          Mundarija
        </p>
        <ol className="space-y-0.5 border-l border-ink/10">
          {items.map((t, i) => {
            const on = t.id === active;
            return (
              <li key={t.id} className="relative">
                {on && (
                  <motion.span
                    layoutId="toc-active"
                    className="absolute top-0 -left-px h-full w-0.5 bg-crimson"
                  />
                )}
                <a
                  href={`#${t.id}`}
                  className={`block py-1.5 pl-4 text-[0.82rem] leading-snug transition ${
                    on ? "font-semibold text-crimson" : "text-ink-soft/80 hover:text-ink"
                  }`}
                >
                  <span className="mr-1.5 tabular-nums opacity-50">{i + 1}.</span>
                  {t.title}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Kichik ekran: suzuvchi tugma */}
      <div className="fixed right-4 bottom-4 z-40 font-sans 2xl:hidden">
        <AnimatePresence>
          {open && (
            <motion.ol
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              className="mb-3 max-h-[70vh] w-72 overflow-auto rounded-2xl border border-ink/10 bg-paper/95 p-3 shadow-2xl backdrop-blur"
            >
              {items.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2 text-sm ${
                      t.id === active ? "bg-crimson/10 font-semibold text-crimson" : "text-ink"
                    }`}
                  >
                    <span className="mr-2 opacity-50">{i + 1}.</span>
                    {t.title}
                  </a>
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="ml-auto flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-medium text-paper shadow-xl"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
          </svg>
          Mundarija
        </button>
      </div>
    </>
  );
}
