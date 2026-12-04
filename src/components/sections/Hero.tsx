import { ScrambleText } from "@/components/interactive/ScrambleText";
import { mulberry32 } from "@/lib/cipher";

const FLOAT_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ§¶∆ΦΨΩ‡†◊∑";

function floating() {
  const rnd = mulberry32(1586);
  return Array.from({ length: 46 }, (_, i) => ({
    ch: FLOAT_GLYPHS[Math.floor(rnd() * FLOAT_GLYPHS.length)],
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 100).toFixed(2)}%`,
    size: 14 + Math.round(rnd() * 34),
    delay: `${(rnd() * -16).toFixed(2)}s`,
    dur: `${(12 + rnd() * 12).toFixed(1)}s`,
    opacity: 0.06 + rnd() * 0.16,
    key: i,
  }));
}

export function Hero() {
  const glyphs = floating();
  return (
    <header className="relative isolate overflow-hidden bg-lab text-paper">
      {/* Suzuvchi shifr belgilar */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {glyphs.map((g) => (
          <span
            key={g.key}
            className="absolute animate-float font-mono text-neon"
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

      <div className="mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="mb-6 font-mono text-xs tracking-[0.35em] text-neon/80 uppercase">
          Saymon Singx · «The Code Book» asosida
        </p>
        <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-7xl">
          <ScrambleText text="SHIFRLAR KITOBI" className="tracking-wide" />
        </h1>
        <div className="my-8 flex items-center gap-4 text-gold">
          <span className="h-px w-16 bg-gold/60" />
          <span className="font-display text-lg italic">1-bob</span>
          <span className="h-px w-16 bg-gold/60" />
        </div>
        <h2 className="font-display text-3xl leading-tight font-semibold text-paper sm:text-5xl">
          <ScrambleText text="Shotlandiya qirolichasi Meri shifri" delay={700} duration={2200} />
        </h2>
        <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-slate-300">
          Kriptografiyaning tug‘ilishi, almashtirish shifri va chastotalar tahlili yordamida shifrni
          buzish san’atining ixtiro qilinishi haqida — o‘zbek tilida, hayotiy misollar va interaktiv
          tajribalar bilan.
        </p>

        <a
          href="#prolog"
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-neon/40 px-6 py-3 font-sans text-sm text-neon transition hover:bg-neon hover:text-lab"
        >
          O‘qishni boshlash
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14m0 0-6-6m6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <p className="mt-16 max-w-xl font-sans text-xs leading-relaxed text-slate-500">
          Diqqat: bu sahifa kitobning so‘zma-so‘z tarjimasi emas. Bu — 1-bob mazmunining o‘quv
          maqsadida o‘z so‘zlarimiz bilan qayta hikoya qilingan, izohlar va tajribalar bilan
          boyitilgan o‘zbekcha bayoni.
        </p>
      </div>
    </header>
  );
}
