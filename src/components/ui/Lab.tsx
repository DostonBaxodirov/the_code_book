import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Interaktiv tajriba uchun qorong‘i "laboratoriya" paneli. */
export function Lab({
  title,
  hint,
  children,
  wide = true,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Reveal className={`my-10 ${wide ? "lg:-mx-20" : ""}`}>
      <div className="overflow-hidden rounded-2xl border border-lab-3 bg-lab text-slate-200 shadow-[0_20px_60px_-25px_rgba(16,19,26,0.65)]">
        <div className="flex items-center gap-3 border-b border-lab-3 bg-lab-2 px-5 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-neon/70" />
          </span>
          <span className="font-mono text-[0.7rem] tracking-[0.2em] text-neon/80 uppercase">
            Laboratoriya
          </span>
          <span className="font-sans text-sm font-semibold text-slate-100">{title}</span>
        </div>
        <div className="p-5 font-sans sm:p-7">
          {hint && <p className="mb-5 text-sm leading-relaxed text-slate-400">{hint}</p>}
          {children}
        </div>
      </div>
    </Reveal>
  );
}

export function LabButton({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40";
  const styles =
    variant === "primary"
      ? "bg-neon text-lab hover:bg-teal-200"
      : "border border-lab-3 bg-lab-2 text-slate-200 hover:border-neon/50 hover:text-white";
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}
