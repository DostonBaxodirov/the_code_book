"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const CLUES = [
  { t: "Otkritkaning orqasi bo‘m-bo‘sh", d: "O‘g‘il asirlikdan xat yozgan, lekin birorta so‘z yo‘q. Demak, xabar boshqa joyda — manzilning o‘zida." },
  { t: "Taynabruich — juda kichik qishloq", d: "U yerdagi uylarda raqam ham yo‘q, «King’s Road» degan ko‘cha ham yo‘q. Manzil ataylab «noto‘g‘ri» yozilgan." },
  { t: "King’s → «Kings» — Shohlar kitobi", d: "Ruhoniy Montgomeri ilohiyot matnlarini tarjima qilgan va Injilni yaxshi bilardi: «Kings» — Tavrotdagi «Shohlar» kitobi." },
  { t: "184 → 18-bob, 4-oyat", d: "«Shohlar» 1-kitobi, 18:4 — Obadiyo yuzta payg‘ambarni ellik-elliktadan g‘orga yashirib, ularni non va suv bilan boqqani haqida." },
];

/** Montgomeri ochgan otkritka: manzil ichiga yashirilgan Injil havolasi. */
export function PostcardRiddle() {
  const [step, setStep] = useState(0);
  const [flip, setFlip] = useState(false);

  return (
    <div className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
      <div className="[perspective:1000px]">
        <motion.div animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.7 }} className="relative h-56 w-full [transform-style:preserve-3d]">
          {/* old tomoni: manzil */}
          <div className="absolute inset-0 rounded-lg border border-[#c8b48a] bg-[#f6ecd2] p-4 text-ink shadow-xl [backface-visibility:hidden]">
            <div className="flex h-full">
              <div className="flex w-1/2 flex-col justify-between border-r border-dashed border-ink/20 pr-3">
                <p className="font-mono text-[0.6rem] tracking-widest text-ink-soft uppercase">Post card · Turkiya</p>
                <p className="text-xs text-ink-soft italic">Harbiy asirlar pochtasi</p>
              </div>
              <div className="relative w-1/2 pl-4 font-serif text-[0.95rem] leading-7">
                <span className="absolute top-0 right-0 flex h-12 w-10 items-center justify-center border-2 border-dotted border-crimson/50 text-[0.55rem] text-crimson/70">MARKA</span>
                <p className="mt-12">Sir Henry Jones,</p>
                <p>
                  <motion.span animate={{ backgroundColor: step >= 4 ? "rgba(141,28,34,0.15)" : "rgba(0,0,0,0)" }} className="rounded px-0.5">
                    184
                  </motion.span>{" "}
                  <motion.span animate={{ backgroundColor: step >= 3 ? "rgba(176,132,51,0.25)" : "rgba(0,0,0,0)" }} className="rounded px-0.5">
                    King’s
                  </motion.span>{" "}
                  Road,
                </p>
                <p>
                  <motion.span animate={{ backgroundColor: step >= 2 ? "rgba(16,185,129,0.15)" : "rgba(0,0,0,0)" }} className="rounded px-0.5">
                    Tighnabruaich
                  </motion.span>
                  ,
                </p>
                <p>Scotland</p>
              </div>
            </div>
          </div>
          {/* orqa tomoni: bo‘sh */}
          <div className="absolute inset-0 flex items-center justify-center rounded-lg border border-[#c8b48a] bg-[#f6ecd2] text-ink-soft shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="font-serif italic">( hech narsa yozilmagan )</p>
          </div>
        </motion.div>
        <div className="mt-3 flex gap-2">
          <LabButton variant="ghost" onClick={() => setFlip((f) => !f)}>
            ↻ Otkritkani aylantirish
          </LabButton>
        </div>
      </div>

      <div>
        <ol className="space-y-2">
          <AnimatePresence initial={false}>
            {CLUES.slice(0, step).map((c, i) => (
              <motion.li key={c.t} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="rounded-lg bg-lab-2 p-3">
                <p className="text-sm font-semibold text-white">
                  <span className="mr-2 font-mono text-amber">{i + 1}.</span>
                  {c.t}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{c.d}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        {step < CLUES.length ? (
          <div className="mt-3">
            <LabButton
              onClick={() => {
                setStep(step + 1);
                if (step === 0) setFlip(true);
                if (step === 1) setFlip(false);
              }}
            >
              {step === 0 ? "Tahlilni boshlash" : "Keyingi ishora"}
            </LabButton>
          </div>
        ) : (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg border border-neon/40 bg-neon/10 p-3 text-sm text-slate-200">
            Yechim: «Meni ham yashirib, non-suv bilan boqishyapti». O‘g‘il oilasini asirlikda unga yaxshi qarashayotganiga ishontirmoqchi bo‘lgan.
          </motion.p>
        )}
      </div>
    </div>
  );
}
