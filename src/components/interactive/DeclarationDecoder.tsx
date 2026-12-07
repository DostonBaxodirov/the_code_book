"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BEALE_2_BEYOND, BEALE_2_START, DECLARATION } from "@/lib/ch2data";
import { LabButton } from "@/components/ui/Lab";

const WORDS = DECLARATION.replace(/-/g, "- ").split(/\s+/);
const letterOf = (n: number) =>
  n <= WORDS.length ? WORDS[n - 1].replace(/[^A-Za-z]/g, "")[0].toLowerCase() : BEALE_2_BEYOND[n] ?? "?";

/** 2-Beyl shifrini Mustaqillik deklaratsiyasi bilan ochish. */
export function DeclarationDecoder() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const n = BEALE_2_START.length;
  const cur = step > 0 ? BEALE_2_START[step - 1] : null;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (step >= n) setPlaying(false);
      else setStep((s) => s + 1);
    }, 900);
    return () => clearTimeout(t);
  }, [playing, step, n]);

  // joriy so‘zni ko‘rinadigan joyga suramiz (faqat matn qutisi ichida)
  useEffect(() => {
    if (cur === null || cur > WORDS.length) return;
    const el = box.current?.querySelector<HTMLElement>(`[data-n="${cur}"]`);
    if (el && box.current) {
      box.current.scrollTo({ top: el.offsetTop - box.current.clientHeight / 2, behavior: "smooth" });
    }
  }, [cur]);

  const decoded = BEALE_2_START.slice(0, step).map(letterOf).join("");

  return (
    <div>
      <div className="flex flex-wrap gap-1.5 font-mono text-sm">
        {BEALE_2_START.map((num, i) => (
          <span
            key={i}
            className={`rounded px-1.5 py-0.5 transition ${
              i === step - 1 ? "bg-amber text-lab" : i < step ? "bg-amber/15 text-amber" : "bg-lab-2 text-slate-400"
            }`}
          >
            {num}
          </span>
        ))}
        <span className="px-1 text-slate-500">…</span>
      </div>

      <div
        ref={box}
        className="relative mt-4 max-h-56 overflow-y-auto rounded-xl bg-paper p-4 font-serif text-[0.95rem] leading-7 text-ink"
      >
        {WORDS.map((w, i) => {
          const num = i + 1;
          const hit = num === cur;
          const used = BEALE_2_START.slice(0, step).includes(num);
          return (
            <span key={i}>
              {num % 10 === 0 && <sup className="mr-0.5 font-sans text-[0.6rem] font-bold text-crimson/80">{num}</sup>}
              <span
                data-n={num}
                className={`rounded px-0.5 transition-colors duration-300 ${
                  hit ? "bg-crimson text-paper" : used ? "bg-gold/30" : ""
                }`}
              >
                {w}
              </span>{" "}
            </span>
          );
        })}
        <span className="text-ink-soft italic">… (matn davom etadi)</span>
      </div>

      <p className="mt-3 min-h-12 text-sm text-slate-300">
        {cur === null ? (
          "«Ochish» tugmasini bosing: har bir son deklaratsiyadagi so‘zning tartib raqami."
        ) : cur <= WORDS.length ? (
          <>
            <b className="font-mono text-amber">{cur}</b>-so‘z — «{WORDS[cur - 1].replace(/[^A-Za-z’-]/g, "")}», bosh harfi{" "}
            <b className="font-mono text-neon">{letterOf(cur)}</b>.
          </>
        ) : (
          <>
            <b className="font-mono text-amber">{cur}</b>-so‘z matnning bu yerda ko‘rsatilmagan davomida; u{" "}
            <b className="font-mono text-neon">{letterOf(cur)}</b> harfini beradi.
          </>
        )}
      </p>

      <div className="rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Ochilgan matn</p>
        <p className="mt-1 min-h-8 font-mono text-xl tracking-[0.15em] text-neon">
          {decoded.split("").map((ch, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              {ch}
            </motion.span>
          ))}
        </p>
        {step >= n && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-sm text-slate-300">
            «I have deposited in the co[unty of Bedford]…» — «Men Bedford okrugiga … ko‘mdim». Shu tarzda butun ikkinchi varaq
            ochilgan.
          </motion.p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <LabButton onClick={() => setPlaying((p) => !p)} disabled={step >= n && !playing}>
          {playing ? "❚❚ To‘xtatish" : "▶ Ochish"}
        </LabButton>
        <LabButton variant="ghost" onClick={() => setStep((s) => Math.min(n, s + 1))} disabled={step >= n}>
          Bitta son →
        </LabButton>
        <LabButton
          variant="ghost"
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
        >
          Boshidan
        </LabButton>
      </div>
    </div>
  );
}
