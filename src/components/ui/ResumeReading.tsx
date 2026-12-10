"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { chapterHref, claimSessionStart, parseReading, readReading, readReadingRaw, subscribeReading } from "@/lib/reading";
import { TOCS } from "@/lib/toc";

const serverSnapshot = () => null;

/**
 * Bosh sahifadagi «Davom ettirish» kartasi. Bu tabda saytga birinchi marta kirilganda
 * (sessiya boshida) o‘quvchini to‘g‘ridan-to‘g‘ri to‘xtagan bobiga olib o‘tadi.
 */
export function ResumeReading({ chapters }: { chapters: readonly { n: string; title: string }[] }) {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribeReading, readReadingRaw, serverSnapshot);
  const state = useMemo(() => parseReading(raw), [raw]);

  useEffect(() => {
    if (!claimSessionStart()) return;
    const last = readReading()?.last;
    const href = last ? chapterHref(last) : null;
    if (href) router.replace(href, { scroll: false });
  }, [router]);

  if (!state) return null;
  const href = chapterHref(state.last);
  const spot = state.chapters[state.last];
  if (!href || !spot) return null;

  const chapterTitle = chapters.find((c) => c.n === state.last)?.title;
  const sectionTitle = spot.section ? TOCS[state.last]?.find((t) => t.id === spot.section)?.title : null;
  const pct = Math.round(spot.percent * 100);

  return (
    <Link
      href={href}
      scroll={false}
      className="group mx-auto mt-12 flex max-w-3xl flex-col gap-5 rounded-2xl border border-neon/40 bg-lab-2/80 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:border-neon/70 hover:shadow-[0_20px_60px_-25px_rgba(94,234,212,0.45)] sm:flex-row sm:items-center sm:p-7"
    >
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs tracking-[0.25em] text-neon uppercase">Siz to‘xtagan joy · {state.last}-bob</p>
        {chapterTitle && (
          <p className="mt-2 font-display text-2xl leading-tight font-bold text-white">{chapterTitle}</p>
        )}
        <p className="mt-1.5 font-serif text-slate-300">
          {sectionTitle ? `Bo‘lim: ${sectionTitle}` : "Bob boshi"} · {pct}% o‘qildi
        </p>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-lab-3">
          <div className="h-full rounded-full bg-gradient-to-r from-neon to-amber" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-medium text-neon">
        Davom ettirish
        <span className="transition group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
