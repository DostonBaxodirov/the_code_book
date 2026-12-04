"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { onlyLetters } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const STEPS = [
  "1. Ochiq matn (bo‘sh joy va belgilar olib tashlandi)",
  "2. Harflar navbatma-navbat ikki qatorga yoziladi",
  "3. Avval yuqori qator, keyin pastki qator — shifrmatn tayyor",
];

/** Panjara (rail fence) shifri: harflar zigzag bo‘ylab ikki qatorga tushadi. */
export function RailFence() {
  const [text, setText] = useState("Xabarni hech kimga ko‘rsatma");
  const [step, setStep] = useState(0);
  const letters = onlyLetters(text).slice(0, 28).split("");
  const items = letters.map((ch, i) => ({ ch, i, row: i % 2 }));
  const top = items.filter((x) => x.row === 0);
  const bottom = items.filter((x) => x.row === 1);

  const cell = (x: (typeof items)[number]) => (
    <motion.span
      layoutId={`rf-${x.i}`}
      key={x.i}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`flex h-8 w-6 items-center justify-center rounded font-mono text-base font-bold sm:h-9 sm:w-7 ${
        step === 0
          ? "bg-lab-3 text-slate-200"
          : x.row === 0
            ? "bg-neon/15 text-neon"
            : "bg-amber/15 text-amber"
      }`}
    >
      {step === 2 ? x.ch : step === 0 ? x.ch.toLowerCase() : x.ch.toLowerCase()}
    </motion.span>
  );

  return (
    <div>
      <label className="block text-sm text-slate-400">
        Xabaringizni yozing:
        <input
          value={text}
          maxLength={40}
          onChange={(e) => {
            setText(e.target.value);
            setStep(0);
          }}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
        />
      </label>

      <p className="mt-5 text-sm font-medium text-slate-300">{STEPS[step]}</p>
      <div className="no-scrollbar mt-3 min-h-28 overflow-x-auto rounded-xl bg-lab-2 p-4">
        <LayoutGroup>
          {step === 0 && <div className="flex flex-wrap gap-1">{items.map(cell)}</div>}
          {step === 1 && (
            <div
              className="grid gap-x-0.5 gap-y-3"
              style={{ gridTemplateColumns: `repeat(${items.length}, minmax(1.5rem, 1.75rem))` }}
            >
              {items.map((x) => (
                <div key={x.i} style={{ gridColumn: x.i + 1, gridRow: x.row + 1 }}>
                  {cell(x)}
                </div>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="flex flex-wrap items-center gap-1">
              {top.map(cell)}
              <span className="mx-2 h-6 w-px bg-slate-600" />
              {bottom.map(cell)}
            </div>
          )}
        </LayoutGroup>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <LabButton onClick={() => setStep((s) => (s + 1) % 3)}>
          {step === 2 ? "Boshidan" : "Keyingi qadam →"}
        </LabButton>
        {step === 2 && (
          <span className="self-center font-mono text-sm text-amber">
            {top.map((x) => x.ch).join("")}
            {bottom.map((x) => x.ch).join("")}
          </span>
        )}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Qabul qiluvchi shifrmatnni o‘rtasidan ikkiga bo‘ladi va harflarni navbatma-navbat olib,
        asl xabarni tiklaydi.
      </p>
    </div>
  );
}
