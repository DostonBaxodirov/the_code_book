"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ALPHABET, caesar } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const SIZE = 280;
const STEP = 360 / 26;

/** Aylanuvchi Sezar diski: tashqi halqa — ochiq alifbo, ichki halqa — shifr alifbosi. */
export function CaesarWheel() {
  const [shift, setShift] = useState(3);
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [text, setText] = useState(mode === "enc" ? "keldim, ko‘rdim, yengdim" : "");
  const [hi, setHi] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const output =
    mode === "enc" ? caesar(text, shift, true) : caesar(text, -shift, false);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const play = () => {
    if (timer.current) clearInterval(timer.current);
    const letters = text
      .toUpperCase()
      .split("")
      .map((c) => ALPHABET.indexOf(c))
      .filter((i) => i >= 0);
    let k = 0;
    timer.current = setInterval(() => {
      if (k >= letters.length) {
        if (timer.current) clearInterval(timer.current);
        setHi(null);
        return;
      }
      // deshifrlashda ichki halqadagi harfdan tashqi halqaga qaytamiz
      setHi(mode === "enc" ? letters[k] : (letters[k] - shift + 26) % 26);
      k++;
    }, 550);
  };

  const R_OUT = SIZE / 2 - 20;
  const R_IN = SIZE / 2 - 58;

  return (
    <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
      <div className="relative mx-auto" style={{ width: SIZE, height: SIZE }}>
        {/* tashqi disk: ochiq alifbo */}
        <div className="absolute inset-0 rounded-full border border-slate-600 bg-lab-2 shadow-inner" />
        {ALPHABET.split("").map((ch, i) => (
          <span
            key={`o-${ch}`}
            className={`absolute top-1/2 left-1/2 flex h-6 w-6 items-center justify-center rounded-full font-mono text-sm transition ${
              hi === i ? "bg-neon font-bold text-lab" : "text-slate-300"
            }`}
            style={{
              transform: `translate(-50%,-50%) rotate(${i * STEP}deg) translateY(-${R_OUT}px)`,
            }}
          >
            {ch.toLowerCase()}
          </span>
        ))}
        {/* ichki disk: shifr alifbosi */}
        <motion.div
          className="absolute rounded-full border border-amber/40 bg-lab"
          style={{ inset: 38 }}
          animate={{ rotate: -shift * STEP }}
          transition={{ type: "spring", stiffness: 90, damping: 16 }}
        >
          {ALPHABET.split("").map((ch, i) => (
            <span
              key={`i-${ch}`}
              className={`absolute top-1/2 left-1/2 flex h-6 w-6 items-center justify-center rounded-full font-mono text-sm font-bold transition ${
                hi !== null && (hi + shift) % 26 === i ? "bg-amber text-lab" : "text-amber"
              }`}
              style={{
                transform: `translate(-50%,-50%) rotate(${i * STEP}deg) translateY(-${R_IN}px)`,
              }}
            >
              {ch}
            </span>
          ))}
          <div className="absolute inset-[30%] flex items-center justify-center rounded-full border border-lab-3 bg-lab-2" />
        </motion.div>
        {/* markaz */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-3xl font-bold text-white">+{shift}</span>
          <span className="text-[0.65rem] tracking-widest text-slate-500 uppercase">kalit</span>
        </div>
        {/* ko‘rsatkich */}
        <div className="absolute -top-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[10px] border-x-transparent border-t-neon" />
      </div>

      <div>
        <div className="mb-4 inline-flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {(["enc", "dec"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setText(m === "enc" ? "keldim, ko‘rdim, yengdim" : caesar("keldim, ko‘rdim, yengdim", shift));
              }}
              className={`rounded-md px-3 py-1.5 transition ${
                mode === m ? "bg-neon text-lab" : "text-slate-300"
              }`}
            >
              {m === "enc" ? "Shifrlash" : "Deshifrlash"}
            </button>
          ))}
        </div>
        <label className="block text-sm text-slate-400">
          Siljish (kalit): <b className="font-mono text-neon">{shift}</b>
          <input
            type="range"
            min={1}
            max={25}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </label>
        <label className="mt-4 block text-sm text-slate-400">
          {mode === "enc" ? "Ochiq matn" : "Shifrmatn"}:
          <input
            value={text}
            maxLength={60}
            onChange={(e) => setText(e.target.value)}
            className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
          />
        </label>
        <p className="mt-4 text-sm text-slate-400">{mode === "enc" ? "Shifrmatn" : "Ochiq matn"}:</p>
        <p className="mt-1 min-h-8 font-mono text-xl tracking-wider break-all text-amber">{output}</p>
        <div className="mt-4">
          <LabButton onClick={play}>Harfma-harf ko‘rsatish ▶</LabButton>
        </div>
      </div>
    </div>
  );
}
