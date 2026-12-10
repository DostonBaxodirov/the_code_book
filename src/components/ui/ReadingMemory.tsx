"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { claimSessionStart, readReading, saveSpot, type ChapterSpot } from "@/lib/reading";
import type { TocItem } from "@/lib/toc";

/** Joriy bo‘lim shu chiziqdan (ekran balandligining ulushi) aniqlanadi. */
const ANCHOR = 0.3;

function docTop(id: string): number | null {
  const el = document.getElementById(id);
  return el ? el.getBoundingClientRect().top + window.scrollY : null;
}

/**
 * Bobda o‘quvchi qayerda turganini kuzatib, localStorage’ga yozadi va
 * keyingi kirishda shu joyni tiklaydi. URL’da #bo‘lim bo‘lsa, tiklamaydi.
 */
export function ReadingMemory({ chapter, items }: { chapter: string; items: readonly TocItem[] }) {
  const [toast, setToast] = useState<{ title: string | null } | null>(null);

  useEffect(() => {
    claimSessionStart();
    const saved: ChapterSpot | undefined = window.location.hash ? undefined : readReading()?.chapters[chapter];

    let restoring = Boolean(saved);
    let pending = 0;
    const timers: number[] = [];

    const save = () => {
      if (restoring) return;
      const anchor = window.scrollY + window.innerHeight * ANCHOR;
      let section: string | null = null;
      let base = 0;
      for (const t of items) {
        const top = docTop(t.id);
        if (top === null) continue;
        if (top > anchor) break;
        section = t.id;
        base = top;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      saveSpot(chapter, {
        section,
        offset: Math.round(window.scrollY - base),
        percent: max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0,
        at: Date.now(),
      });
    };

    const restore = () => {
      if (!saved || !restoring) return;
      let top = saved.offset;
      if (saved.section) {
        const base = docTop(saved.section);
        if (base === null) return;
        top += base;
      }
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    };

    // Foydalanuvchi o‘zi aylantira boshlasa — tiklashni to‘xtatamiz.
    const stopRestoring = () => {
      if (!restoring) return;
      restoring = false;
      save();
    };

    const onScroll = () => {
      if (pending) return;
      pending = window.setTimeout(() => {
        pending = 0;
        save();
      }, 250);
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") save();
    };

    const raf = window.requestAnimationFrame(() => {
      if (!saved) {
        save();
        return;
      }
      restore();
      if (saved.section || saved.offset > window.innerHeight / 2) {
        const title = items.find((t) => t.id === saved.section)?.title ?? null;
        setToast({ title });
        timers.push(window.setTimeout(() => setToast(null), 7000));
      }
      // Shriftlar va interaktiv bloklar joylashib bo‘lgach, joyni yana bir bor aniqlaymiz.
      timers.push(window.setTimeout(restore, 150));
      timers.push(
        window.setTimeout(() => {
          restore();
          stopRestoring();
        }, 600),
      );
    });

    const interactions = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    interactions.forEach((e) => window.addEventListener(e, stopRestoring, { passive: true }));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", onHide);

    return () => {
      window.cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(pending);
      interactions.forEach((e) => window.removeEventListener(e, stopRestoring));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", onHide);
      setToast(null);
    };
  }, [chapter, items]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 font-sans">
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border border-ink/10 bg-paper/95 py-2.5 pr-2.5 pl-4 text-sm text-ink shadow-2xl backdrop-blur"
          >
            <span className="min-w-0 flex-1 leading-snug">
              To‘xtagan joyingizdan davom etyapsiz
              {toast.title && (
                <span className="block truncate text-xs text-ink-soft">{toast.title}</span>
              )}
            </span>
            <button
              type="button"
              onClick={() => {
                setToast(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper transition hover:bg-crimson"
            >
              Boshidan o‘qish
            </button>
            <button
              type="button"
              aria-label="Yopish"
              onClick={() => setToast(null)}
              className="shrink-0 rounded-full p-1.5 text-ink-soft transition hover:bg-ink/5 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
