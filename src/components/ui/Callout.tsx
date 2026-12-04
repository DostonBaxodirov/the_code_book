import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Kind = "life" | "fact" | "term" | "uz";

const META: Record<Kind, { label: string; ring: string; bg: string; icon: ReactNode }> = {
  life: {
    label: "Hayotiy misol",
    ring: "border-emerald-700/30",
    bg: "bg-emerald-50/70",
    icon: (
      <path
        d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6V17h5.6v-1.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3Zm-2.6 16h5.2M10.5 21.5h3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  fact: {
    label: "Qiziq fakt",
    ring: "border-gold/40",
    bg: "bg-amber-50/70",
    icon: (
      <path
        d="M12 2.8 14.6 9l6.6.5-5 4.3 1.6 6.4L12 16.7l-5.8 3.5 1.6-6.4-5-4.3L9.4 9 12 2.8Z"
        strokeLinejoin="round"
      />
    ),
  },
  term: {
    label: "Atama",
    ring: "border-crimson/30",
    bg: "bg-rose-50/60",
    icon: (
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Zm0 15A2.5 2.5 0 0 0 6.5 23H20v-5"
        strokeLinejoin="round"
      />
    ),
  },
  uz: {
    label: "Bizning yurt bilan aloqasi",
    ring: "border-sky-700/30",
    bg: "bg-sky-50/70",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
      </>
    ),
  },
};

export function Callout({
  kind = "life",
  title,
  children,
}: {
  kind?: Kind;
  title?: string;
  children: ReactNode;
}) {
  const m = META[kind];
  return (
    <Reveal>
      <aside
        className={`my-8 rounded-xl border ${m.ring} ${m.bg} px-5 py-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]`}
      >
        <div className="mb-1.5 flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-ink-soft uppercase">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            {m.icon}
          </svg>
          {m.label}
          {title && <span className="font-normal tracking-normal normal-case">· {title}</span>}
        </div>
        <div className="text-[1.02rem] leading-relaxed [&_p]:my-2">{children}</div>
      </aside>
    </Reveal>
  );
}
