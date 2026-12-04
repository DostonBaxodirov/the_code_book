"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

const EVENTS: { year: string; title: string; text: string; tone?: "dark" | "gold" }[] = [
  { year: "1542", title: "Chaqaloq qirolicha", text: "Solvey-Moss jangidagi mag‘lubiyatdan so‘ng Jeyms V vafot etadi. Uning bir haftalik qizi Meri Shotlandiya qirolichasiga aylanadi." },
  { year: "1543", title: "To‘qqiz oylik toj", text: "Stirling qasrida go‘dak Meriga toj kiydiriladi." },
  { year: "1548", title: "Fransiyaga", text: "Angliyaning «qo‘pol sovchiligi»dan himoyalash uchun 6 yoshli Meri Fransiyaga jo‘natiladi." },
  { year: "1558–59", title: "Fransiya qirolichasi", text: "16 yoshida dofin Frantsiskka turmushga chiqadi, bir yildan so‘ng ular Fransiya qiroli va qirolichasiga aylanishadi.", tone: "gold" },
  { year: "1560", title: "Beva", text: "Frantsisk og‘ir kasallikdan vafot etadi. Merining baxtli yillari shu bilan tugaydi.", tone: "dark" },
  { year: "1561", title: "Vatanga qaytish", text: "Meri protestantlikka o‘tgan Shotlandiyaga qaytadi — o‘zi esa katolik bo‘lib qolgan." },
  { year: "1565–67", title: "Fojialar zanjiri", text: "Darnliga turmush, kotibi Ritsioning o‘ldirilishi, Darnlining sirli o‘limi, Botvellga nikoh. Zodagonlar Merini qamoqqa olib, taxtdan voz kechishga majbur qilishadi.", tone: "dark" },
  { year: "1568", title: "Angliyaga qochish", text: "Langsayd jangida yengilgan Meri amakivachchasi Yelizavetadan panoh so‘raydi — lekin yana qamoqqa tushadi." },
  { year: "1568–86", title: "18 yillik asirlik", text: "Qasrdan qasrga ko‘chiriladi. Sog‘lig‘i yomonlashadi, imtiyozlari birin-ketin olib qo‘yiladi, maktublari musodara qilinadi." },
  { year: "1586", title: "Babington fitnasi", text: "Shifrlangan maktublar, ikki tomonlama ayg‘oqchi va Felippesning chastotalar tahlili.", tone: "gold" },
  { year: "1587", title: "Fotheringey", text: "8-fevral kuni Meri qatl etiladi.", tone: "dark" },
];

export function MaryTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="relative my-10 pl-8 font-sans sm:pl-10">
      <div className="absolute top-0 bottom-0 left-[11px] w-0.5 bg-ink/10 sm:left-[15px]" />
      <motion.div
        className="absolute top-0 bottom-0 left-[11px] w-0.5 origin-top bg-crimson sm:left-[15px]"
        style={{ scaleY }}
      />
      <ol className="space-y-6">
        {EVENTS.map((e) => (
          <motion.li
            key={e.year}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <span
              className={`absolute top-1.5 -left-[26px] h-3.5 w-3.5 rounded-full border-2 sm:-left-[30px] ${
                e.tone === "dark"
                  ? "border-ink bg-ink"
                  : e.tone === "gold"
                    ? "border-gold bg-gold"
                    : "border-crimson bg-paper"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-display text-lg font-bold text-crimson">{e.year}</span>
              <span className="font-semibold text-ink">{e.title}</span>
            </div>
            <p className="mt-0.5 text-[0.95rem] leading-relaxed text-ink-soft">{e.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
