"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ALPHABET, mulberry32 } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const PLAIN = "ELCHIGA ISHONMANG";

/** Nullar: hech narsani anglatmaydigan "chalg‘ituvchi" belgilar. */
export function Nulls() {
  const { tokens, nullSet } = useMemo(() => {
    const rnd = mulberry32(1506);
    // 1..99 orasidan 26 ta son harflarga, qolgan 73 tasi — null
    const nums = Array.from({ length: 99 }, (_, i) => i + 1);
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    const letterNum: Record<string, number> = {};
    ALPHABET.split("").forEach((l, i) => (letterNum[l] = nums[i]));
    const nullNums = nums.slice(26);
    const out: { n: number; letter?: string; id: number }[] = [];
    let id = 0;
    for (const ch of PLAIN.replace(/ /g, "")) {
      while (rnd() < 0.45) out.push({ n: nullNums[Math.floor(rnd() * nullNums.length)], id: id++ });
      out.push({ n: letterNum[ch], letter: ch, id: id++ });
    }
    out.push({ n: nullNums[3], id: id++ });
    return { tokens: out, nullSet: new Set(nullNums) };
  }, []);

  const [stage, setStage] = useState(0); // 0 — xom, 1 — belgilangan, 2 — olib tashlangan, 3 — ochilgan
  const visible = stage >= 2 ? tokens.filter((t) => t.letter) : tokens;

  return (
    <div>
      <div className="flex min-h-32 flex-wrap content-start gap-1.5 rounded-xl bg-lab-2 p-4">
        <AnimatePresence>
          {visible.map((t) => {
            const isNull = !t.letter;
            return (
              <motion.span
                layout
                key={t.id}
                exit={{ opacity: 0, scale: 0.3, y: -14 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className={`flex w-10 flex-col items-center rounded-md border py-1 font-mono text-sm ${
                  stage >= 1 && isNull
                    ? "border-dashed border-slate-600 text-slate-600 line-through"
                    : "border-lab-3 bg-lab text-amber"
                }`}
              >
                {String(t.n).padStart(2, "0")}
                {stage === 3 && <span className="text-xs font-bold text-neon">{t.letter?.toLowerCase()}</span>}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {stage === 0 && <LabButton onClick={() => setStage(1)}>Nullarni belgilash</LabButton>}
        {stage === 1 && <LabButton onClick={() => setStage(2)}>Nullarni olib tashlash</LabButton>}
        {stage === 2 && <LabButton onClick={() => setStage(3)}>Kalit bilan ochish</LabButton>}
        {stage > 0 && (
          <LabButton variant="ghost" onClick={() => setStage(0)}>
            Boshidan
          </LabButton>
        )}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {tokens.length} ta sondan {tokens.length - tokens.filter((t) => t.letter).length} tasi null (
        {nullSet.size} ta «bo‘sh» sondan tanlangan). Qabul qiluvchi ularni darhol tashlab yuboradi, dushman
        esa ularni ham harf deb sanab, chastotalar jadvalini buzib oladi.
        {stage === 3 && <b className="text-neon"> Xabar: «{PLAIN.toLowerCase()}».</b>}
      </p>
    </div>
  );
}
