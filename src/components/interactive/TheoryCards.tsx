"use client";

import { motion } from "motion/react";
import { useState } from "react";

const THEORIES = [
  {
    front: "Kalit matnni Beylning o‘zi yozgan",
    icon: "✍️",
    back: "Agar 1- va 3-varaqning kaliti chop etilgan kitob emas, balki Beyl yozgan yagona qo‘lyozma (masalan, bizon ovi haqidagi insho) bo‘lsa, uni hech qaysi kutubxonadan topib bo‘lmaydi. Kalit Sent-Luisdagi do‘stda yo‘qolgan bo‘lsa — shifr abadiy sir qoladi.",
  },
  {
    front: "Xazina allaqachon topilgan",
    icon: "⛏️",
    back: "Kimdir uni ko‘p yillar oldin topib, jimgina olib ketgan bo‘lishi mumkin. Fitna nazariyasi muxlislari hatto AQSh Milliy xavfsizlik agentligini (NSA) gumon qilishadi — bu idora sirlarni oshkor qilmasligi bilan mashhur.",
  },
  {
    front: "Hammasi — uydirma",
    icon: "🎭",
    back: "Shubhachilar fikricha, risola muallifi Poning «Oltin qo‘ng‘iz» hikoyasidan ilhomlanib, butun voqeani o‘ylab topgan va odamlarning ochko‘zligidan foyda ko‘rmoqchi bo‘lgan. Kriptograf Lui Krux matnlarning uslubini solishtirib, «Beyl» maktublarini muallifning o‘zi yozganiga ishora topgan.",
  },
  {
    front: "Beyl haqiqatan yashagan",
    icon: "📜",
    back: "Tarixchi Piter Vimeyster 1790-yilgi aholi ro‘yxatida bir nechta Tomas Beyllarni topgan; 1820-yilgi Sent-Luis pochta ro‘yxatida «Thomas Beall» ismi bor; g‘arbdan oltin olib kelinib, sharqiy tog‘larga ko‘milgani haqida shayenlarning rivoyati ham uchraydi.",
  },
];

/** Beyl sirining to‘rt talqini: kartochkani bosib, dalilni o‘qing. */
export function TheoryCards() {
  const [flipped, setFlipped] = useState<boolean[]>(THEORIES.map(() => false));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {THEORIES.map((t, i) => (
        <button
          key={t.front}
          type="button"
          onClick={() => setFlipped((f) => f.map((v, k) => (k === i ? !v : v)))}
          className="h-56 text-left [perspective:1000px]"
          aria-pressed={flipped[i]}
        >
          <motion.div
            className="relative h-full w-full [transform-style:preserve-3d]"
            animate={{ rotateY: flipped[i] ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
          >
            <div className="absolute inset-0 flex flex-col justify-between rounded-xl border border-lab-3 bg-lab-2 p-5 [backface-visibility:hidden]">
              <span className="text-3xl">{t.icon}</span>
              <div>
                <p className="font-display text-xl font-bold text-white">{t.front}</p>
                <p className="mt-1 text-xs text-neon">Dalilni ko‘rish uchun bosing ↻</p>
              </div>
            </div>
            <div className="absolute inset-0 overflow-y-auto rounded-xl border border-amber/40 bg-amber/10 p-5 text-sm leading-relaxed text-slate-200 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              {t.back}
            </div>
          </motion.div>
        </button>
      ))}
    </div>
  );
}
