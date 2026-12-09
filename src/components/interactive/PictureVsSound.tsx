"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CartoucheView } from "@/components/interactive/CartoucheView";
import { LabButton } from "@/components/ui/Lab";
import { flat, PTOLEMY, SIGNS } from "@/lib/hieroglyphs";

const SIGN_IDS = flat(PTOLEMY);
const KIRCHER = ["Taxt sohibi", "rizq-ro‘zni", "muqaddas arqon bilan bog‘lab,", "sherdek qudrat bilan", "yer yuzini", "Nil qamishzorlari kabi", "ilohiy libosga o‘raydi."];
const SOUNDS = ["p", "t", "o", "l", "m", "e", "s"];

type Mode = "kircher" | "champollion";

/** Bir kartush — ikki xil o‘qish: rasm sifatida (Kirxer) va tovush sifatida (Shampolyon). */
export function PictureVsSound() {
  const [mode, setMode] = useState<Mode>("kircher");
  const [step, setStep] = useState(-1); // -1 — boshlanmagan
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (step >= SIGN_IDS.length - 1) setPlaying(false);
      else setStep((s) => s + 1);
    }, step < 0 ? 200 : 750);
    return () => clearTimeout(t);
  }, [playing, step]);

  function play(m: Mode) {
    setMode(m);
    setStep(-1);
    setPlaying(true);
  }

  const shown = SIGN_IDS.slice(0, step + 1);
  const done = step === SIGN_IDS.length - 1 && !playing;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <LabButton variant={mode === "kircher" ? "primary" : "ghost"} onClick={() => play("kircher")}>
          🖼️ Kirxer kabi o‘qish (rasm)
        </LabButton>
        <LabButton variant={mode === "champollion" ? "primary" : "ghost"} onClick={() => play("champollion")}>
          🔊 Shampolyon kabi o‘qish (tovush)
        </LabButton>
      </div>

      <div className="mt-6 flex justify-center">
        <CartoucheView c={PTOLEMY} big active={playing || step >= 0 ? step : undefined} />
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1 text-center">
        {SIGN_IDS.map((id, i) => (
          <div key={i} className={`rounded-md px-0.5 py-1.5 transition ${i <= step ? "bg-lab-2" : "opacity-30"}`}>
            <p className="font-hiero text-2xl leading-none text-slate-200">{SIGNS[id].g}</p>
            <p className="mt-1 text-[0.6rem] leading-tight text-slate-400">{SIGNS[id].pic}</p>
            <AnimatePresence>
              {i <= step && (
                <motion.p key={mode} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className={`mt-1 font-mono text-sm font-bold ${mode === "kircher" ? "text-rose-300" : "text-neon"}`}>
                  {mode === "kircher" ? "🖼️" : SOUNDS[i]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className={`mt-5 min-h-24 rounded-xl border p-4 ${mode === "kircher" ? "border-rose-400/30 bg-rose-500/5" : "border-neon/30 bg-neon/5"}`}>
        <p className="text-xs tracking-wider text-slate-400 uppercase">{mode === "kircher" ? "Rasmli o‘qish natijasi" : "Tovushli o‘qish natijasi"}</p>
        {mode === "kircher" ? (
          <p className="mt-2 font-serif text-lg leading-relaxed text-rose-100 italic">
            {shown.map((_, i) => KIRCHER[i]).join(" ") || "…"}
          </p>
        ) : (
          <p className="mt-2 font-mono text-2xl tracking-[0.3em] text-neon">{shown.map((_, i) => SOUNDS[i]).join("").toUpperCase() || "…"}</p>
        )}
        {done && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-sm text-slate-300">
            {mode === "kircher"
              ? "Ulug‘vor, sirli — va mutlaqo noto‘g‘ri. Belgilar orasida hech qanday mantiqiy bog‘lanish yo‘q, lekin rasmga qarab istagancha «ma’no» to‘qish mumkin."
              : "P-T-O-L-M-E-S: unlilar tushib qolgan, lekin bu yunon matnidagi Ptolemaios ismi. Belgilar tovushni bildiradi!"}
          </motion.p>
        )}
      </div>
    </div>
  );
}
