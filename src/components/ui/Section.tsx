import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  number,
  title,
  lead,
  children,
}: {
  id: string;
  number: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="chapter scroll-mt-20 pt-20">
      <Reveal>
        <div className="mb-8 flex items-center gap-4">
          <span className="font-display text-5xl leading-none font-bold text-gold/70">{number}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>
        <h2 className="font-display text-[2.1rem] leading-tight font-bold text-ink sm:text-[2.6rem]">
          {title}
        </h2>
        {lead && <p className="!mt-3 text-lg text-ink-soft italic">{lead}</p>}
      </Reveal>
      {children}
    </section>
  );
}
