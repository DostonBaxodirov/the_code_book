"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export type QuizQuestion = { q: string; options: string[]; answer: number; why: string };

export const QUESTIONS_1: QuizQuestion[] = [
  {
    q: "Demarat mum taxtacha ostiga xabar yozdi. Bu qaysi usul?",
    options: ["Kriptografiya", "Steganografiya", "Transpozitsiya", "Kod"],
    answer: 1,
    why: "Xabarning ma’nosi emas, borligining o‘zi yashirilgan — bu steganografiya.",
  },
  {
    q: "«KITOB» so‘zi «TOKIB» ga aylandi. Bu qaysi shifr turi?",
    options: ["Almashtirish", "Nomenklator", "Transpozitsiya", "Sezar shifri"],
    answer: 2,
    why: "Harflar o‘zgarmadi, faqat o‘rinlari almashdi — transpozitsiya.",
  },
  {
    q: "Sezar shifrida nechta turli kalit bor?",
    options: ["3 ta", "25 ta", "26! ta", "Cheksiz"],
    answer: 1,
    why: "Alifboni 1 dan 25 gacha siljitish mumkin, 26 ga siljitish esa hech narsani o‘zgartirmaydi.",
  },
  {
    q: "Kerkxofs tamoyiliga ko‘ra, tizim xavfsizligi nimaga tayanishi kerak?",
    options: ["Algoritmning sirligiga", "Kalitning sirligiga", "Choparning sodiqligiga", "Xabar uzunligiga"],
    answer: 1,
    why: "Dushman algoritmni bilishi mumkin — xavfsizlik faqat kalit sir saqlanishiga bog‘liq bo‘lishi kerak.",
  },
  {
    q: "Chastotalar tahlilini birinchi bo‘lib yozma ravishda kim tasvirlagan?",
    options: ["Yuliy Sezar", "Tomas Felippes", "Al-Kindiy", "Jovanni Soro"],
    answer: 2,
    why: "IX asrda yashagan «arablar faylasufi» al-Kindiy bu usulni o‘z risolasida bayon qilgan.",
  },
  {
    q: "Nullar shifrni qanday mustahkamlaydi?",
    options: [
      "Harflarni ikki marta shifrlaydi",
      "Chastotalar tahlilini chalg‘itadi",
      "Kalitni uzunroq qiladi",
      "Xabarni ko‘rinmas qiladi",
    ],
    answer: 1,
    why: "Ma’nosiz belgilar chastotalar jadvalini buzadi va kriptoanalitikni chalg‘itadi.",
  },
  {
    q: "Meri Styuartni nima halok qildi?",
    options: [
      "Maktublari umuman shifrlanmagan edi",
      "Uning shifri buzilgan, u esa unga qattiq ishongan edi",
      "Babington uni sotib qo‘ydi",
      "Maktublari yo‘lda yo‘qolib qoldi",
    ],
    answer: 1,
    why: "Kuchsiz shifr — yolg‘on xavfsizlik hissi. Meri ochiq yozmagan bo‘lardi, agar shifrga ishonmaganida.",
  },
];

export function Quiz({
  questions: QUESTIONS = QUESTIONS_1,
  perfect = "Ajoyib! Siz haqiqiy kriptoanalitiksiz — Felippes ham sizga havas qilardi.",
}: {
  questions?: QuizQuestion[];
  perfect?: string;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(QUESTIONS.map(() => null));
  const score = answers.filter((a, i) => a === QUESTIONS[i].answer).length;
  const finished = answers.every((a) => a !== null);

  return (
    <div className="space-y-5">
      {QUESTIONS.map((q, qi) => {
        const chosen = answers[qi];
        return (
          <div key={qi} className="rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="font-medium text-slate-100">
              <span className="mr-2 text-neon">{qi + 1}.</span>
              {q.q}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((o, oi) => {
                const isRight = oi === q.answer;
                const isChosen = chosen === oi;
                const show = chosen !== null;
                return (
                  <motion.button
                    key={oi}
                    type="button"
                    disabled={show}
                    whileTap={{ scale: 0.97 }}
                    animate={isChosen && !isRight ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                    onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                      show && isRight
                        ? "border-neon bg-neon/15 text-neon"
                        : show && isChosen
                          ? "border-rose-400 bg-rose-400/10 text-rose-300"
                          : "border-lab-3 bg-lab text-slate-300 hover:border-slate-500"
                    } ${show ? "cursor-default" : ""}`}
                  >
                    {o}
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence>
              {chosen !== null && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 overflow-hidden text-sm text-slate-400"
                >
                  {chosen === q.answer ? "✓ To‘g‘ri! " : "✗ Unchalik emas. "}
                  {q.why}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border border-amber/40 bg-amber/10 p-5 text-center"
          >
            <p className="font-display text-3xl font-bold text-amber">
              {score} / {QUESTIONS.length}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {score === QUESTIONS.length
                ? perfect
                : score >= QUESTIONS.length - 2
                  ? "Yaxshi natija! Bir-ikki bo‘limni qayta ko‘rib chiqsangiz, mukammal bo‘ladi."
                  : "Yomon emas! Laboratoriyalarni yana bir bor sinab ko‘ring — amaliyot eng yaxshi ustoz."}
            </p>
            <button
              type="button"
              onClick={() => setAnswers(QUESTIONS.map(() => null))}
              className="mt-3 text-sm text-neon underline underline-offset-4"
            >
              Qaytadan urinish
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
