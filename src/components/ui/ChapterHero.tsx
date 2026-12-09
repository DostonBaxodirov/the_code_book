import Link from "next/link";
import { ScrambleText } from "@/components/interactive/ScrambleText";
import { mulberry32 } from "@/lib/cipher";

const FLOAT_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ§¶∆ΦΨΩ‡†◊∑";

function floating(seed: number, glyphs: string) {
  const rnd = mulberry32(seed);
  const pool = [...glyphs];
  return Array.from({ length: 46 }, (_, i) => ({
    ch: pool[Math.floor(rnd() * pool.length)],
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 100).toFixed(2)}%`,
    size: 14 + Math.round(rnd() * 34),
    delay: `${(rnd() * -16).toFixed(2)}s`,
    dur: `${(12 + rnd() * 12).toFixed(1)}s`,
    opacity: 0.06 + rnd() * 0.16,
    key: i,
  }));
}

/** Har bir bob uchun umumiy bosh qism: suzuvchi shifr belgilari, sarlavha va «o‘qishni boshlash». */
export function ChapterHero({
  chapter,
  title,
  blurb,
  startId,
  seed,
  glyphColor = "text-neon",
  glyphs = FLOAT_GLYPHS,
}: {
  chapter: string;
  title: string;
  blurb: string;
  startId: string;
  seed: number;
  glyphColor?: string;
  /** Fonda suzib yuradigan belgilar to‘plami. */
  glyphs?: string;
}) {
  const floatingGlyphs = floating(seed, glyphs);
  return (
    <header className="relative isolate overflow-hidden bg-lab text-paper">
      <div aria-hidden className="absolute inset-0 -z-10">
        {floatingGlyphs.map((g) => (
          <span
            key={g.key}
            className={`absolute animate-float font-mono ${glyphColor}`}
            style={{
              left: g.left,
              top: g.top,
              fontSize: g.size,
              opacity: g.opacity,
              animationDelay: g.delay,
              animationDuration: g.dur,
            }}
          >
            {g.ch}
          </span>
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(16,19,26,0.75)_60%,#10131a_100%)]" />
      </div>

      <Link
        href="/"
        className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-lab/60 px-4 py-2 font-sans text-xs text-slate-300 backdrop-blur transition hover:border-neon/50 hover:text-neon"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18 9 12l6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Barcha boblar
      </Link>

      <div className="mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="mb-6 font-mono text-xs tracking-[0.35em] text-neon/80 uppercase">
          Saymon Singx · «The Code Book» asosida
        </p>
        <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-7xl">
          <ScrambleText text="SHIFRLAR KITOBI" className="tracking-wide" />
        </h1>
        <div className="my-8 flex items-center gap-4 text-gold">
          <span className="h-px w-16 bg-gold/60" />
          <span className="font-display text-lg italic">{chapter}</span>
          <span className="h-px w-16 bg-gold/60" />
        </div>
        <h2 className="font-display text-3xl leading-tight font-semibold text-paper sm:text-5xl">
          <ScrambleText text={title} delay={700} duration={2200} />
        </h2>
        <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-slate-300">{blurb}</p>

        <a
          href={`#${startId}`}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-neon/40 px-6 py-3 font-sans text-sm text-neon transition hover:bg-neon hover:text-lab"
        >
          O‘qishni boshlash
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 transition group-hover:translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14m0 0-6-6m6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <p className="mt-16 max-w-xl font-sans text-xs leading-relaxed text-slate-500">
          Diqqat: bu sahifa kitobning so‘zma-so‘z tarjimasi emas. Bu — {chapter} mazmunining o‘quv
          maqsadida o‘z so‘zlarimiz bilan qayta hikoya qilingan, izohlar va tajribalar bilan boyitilgan
          o‘zbekcha bayoni.
        </p>
      </div>
    </header>
  );
}
