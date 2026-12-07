"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, letterCounts, onlyLetters, sci, vigenereLetters } from "@/lib/cipher";

const SAMPLE = onlyLetters(
  `Qadimgi shaharlar orasida karvonlar yurar, ular bilan birga xatlar ham manzilga yetib borardi.
  Hukmdorlar, savdogarlar va olimlar o‘z sirlarini qog‘ozga ishonib topshirardi, ammo yo‘lda har xil
  odamlar uchrardi. Shuning uchun maktublar shifrlanar, kalit esa faqat ikki kishiga ma’lum bo‘lardi.
  Asrlar davomida shifr yaratuvchilar va shifr buzuvchilar o‘rtasida tinimsiz bellashuv davom etdi.
  Bir tomon yangi usul topsa, ikkinchi tomon unga qarshi yangi hiyla o‘ylab chiqardi. Arab olimlari
  harflarning chastotasini sanashni o‘rgatgach, oddiy almashtirish shifri o‘z kuchini yo‘qotdi. Endi
  kriptograflar har bir harfni turli alifbolar bilan shifrlashga, ya’ni chastotalarni tekislashga
  intila boshladilar. Bu fikr juda oddiy edi, lekin uni amalda qo‘llash ancha mehnat talab qilardi.`,
);

const KEY_SOURCE = "QVLHZXEOMJWCTRPKBUYSGFNDIA";
const PLAIN_COUNTS = letterCounts(SAMPLE);
const N = SAMPLE.length;

/** Kalit uzaygan sari shifrmatn chastotalari tekislanadi. */
export function FlatteningFrequencies() {
  const [len, setLen] = useState(1);
  const key = KEY_SOURCE.slice(0, len);
  const cipher = vigenereLetters(SAMPLE, key);
  const counts = letterCounts(cipher);
  const max = Math.max(...Object.values(PLAIN_COUNTS));
  const top = Math.max(...Object.values(counts));
  // a + siljish = kalit harfining o‘zi
  const aTargets = [...new Set(key.split(""))];

  return (
    <div>
      <label className="block text-sm text-slate-300">
        Kalit uzunligi: <b className="text-neon">{len} harf</b>{" "}
        <span className="font-mono text-amber">({key})</span>
        <input
          type="range"
          min={1}
          max={16}
          value={len}
          onChange={(e) => setLen(Number(e.target.value))}
          className="mt-3 w-full"
        />
      </label>
      <p className="mt-1 text-xs text-slate-500">
        {len === 1 ? "1 harfli kalit — bu oddiy Sezar shifri." : `${len} ta alifbo navbatma-navbat ishlatilmoqda.`}
      </p>

      <div className="mt-5 flex h-48 items-end gap-[3px]">
        {ALPHABET.split("").map((ch) => {
          const h = (counts[ch] / max) * 100;
          const ph = (PLAIN_COUNTS[ch] / max) * 100;
          return (
            <div key={ch} className="relative flex h-full flex-1 flex-col items-center justify-end">
              <span
                className="absolute bottom-5 w-full rounded-t border border-dashed border-slate-600/70"
                style={{ height: `calc(${ph}% - 1.25rem)` }}
                aria-hidden
              />
              <motion.span
                className={`w-full rounded-t ${counts[ch] === top ? "bg-rose-400" : "bg-neon/80"}`}
                animate={{ height: `calc(${h}% - 1.25rem)` }}
                transition={{ type: "spring", stiffness: 140, damping: 20 }}
              />
              <span className="mt-1 h-4 font-mono text-[0.6rem] text-slate-400">{ch}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-[0.7rem] text-slate-500">
        <span>
          <span className="mr-1 inline-block h-2 w-3 rounded-sm bg-neon/80" />
          shifrmatn chastotasi
        </span>
        <span>
          <span className="mr-1 inline-block h-2 w-3 rounded-sm border border-dashed border-slate-500" />
          ochiq matn (o‘zbekcha) chastotasi
        </span>
      </div>

      <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">Eng ko‘p uchragan shifr harfi</p>
          <p className="mt-1 font-mono text-lg text-white">
            {((top / N) * 100).toFixed(1).replace(".", ",")}%
            <span className="ml-2 text-xs text-slate-500">(ochiq matnda «a» — {((max / N) * 100).toFixed(1).replace(".", ",")}%)</span>
          </p>
        </div>
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">«a» harfi qaysi harflarga aylanadi</p>
          <p className="mt-1 font-mono text-lg break-all text-amber">{aTargets.join(" ")}</p>
        </div>
        <div className="rounded-lg bg-lab-2 p-3">
          <p className="text-xs text-slate-500">Shu uzunlikdagi kalitlar soni</p>
          <p className="mt-1 font-mono text-lg text-white">26<sup>{len}</sup> ≈ {sci(Math.pow(26, len))}</p>
        </div>
      </div>
    </div>
  );
}
