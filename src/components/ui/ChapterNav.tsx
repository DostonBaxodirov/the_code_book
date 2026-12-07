import Link from "next/link";

type NavTarget = { href: string; label: string; title: string };

/** Bob oxiridagi «oldingi / keyingi bob» havolalari. */
export function ChapterNav({ prev, next }: { prev?: NavTarget; next?: NavTarget }) {
  return (
    <nav aria-label="Boblar" className="mx-auto grid max-w-3xl gap-3 px-6 pt-10 font-sans sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="group rounded-xl border border-ink/10 bg-paper/70 p-5 transition hover:border-crimson/40 hover:shadow-md"
        >
          <span className="text-xs tracking-wider text-ink-soft uppercase">← {prev.label}</span>
          <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-crimson">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group rounded-xl border border-ink/10 bg-paper/70 p-5 text-right transition hover:border-crimson/40 hover:shadow-md"
        >
          <span className="text-xs tracking-wider text-ink-soft uppercase">{next.label} →</span>
          <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-crimson">
            {next.title}
          </span>
        </Link>
      ) : (
        <Link
          href="/"
          className="group rounded-xl border border-dashed border-ink/15 p-5 text-right transition hover:border-crimson/40"
        >
          <span className="text-xs tracking-wider text-ink-soft uppercase">Mundarija →</span>
          <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-crimson">
            Barcha boblar
          </span>
        </Link>
      )}
    </nav>
  );
}
