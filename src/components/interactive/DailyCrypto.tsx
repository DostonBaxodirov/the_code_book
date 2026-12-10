"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Moment = {
  time: string;
  hour: number;
  t: string;
  what: string;
  how: string;
  eve: string;
  root: string;
};

const MOMENTS: Moment[] = [
  {
    time: "06:30",
    hour: 6.5,
    t: "Telefon qulfini ochish",
    what: "Telefon xotirasidagi rasmlar, xabarlar va hujjatlar.",
    how: "Xotira simmetrik shifr bilan shifrlangan. Kalit telefon ichidagi maxsus chipda saqlanadi, PIN-kod yoki barmoq izi uni faqat «uyg‘otadi».",
    eve: "Telefonni o‘g‘irlagan odam xotira chipini sug‘urib olsa ham, faqat ma’nosiz baytlarni ko‘radi.",
    root: "Simmetrik shifr — 1–3-boblardagi shifrlarning zamonaviy avlodi.",
  },
  {
    time: "07:45",
    hour: 7.75,
    t: "Messenjerda «Xayrli tong!»",
    what: "Siz bilan do‘stingiz o‘rtasidagi yozishma.",
    how: "Uchidan-uchigacha shifrlash: telefonlar avval ochiq kanal orqali kalit kelishib oladi, keyin har bir xabar tez simmetrik shifr bilan yopiladi.",
    eve: "Messenjer serverining o‘zi ham faqat shifrmatnni ko‘radi — kalitlar faqat ikki telefonda.",
    root: "Kalit almashuvi (5-bob) + gibrid sxema (shu bob, PGP).",
  },
  {
    time: "09:00",
    hour: 9,
    t: "Kartani terminalga tekkizish",
    what: "To‘lov ma’lumotlari va karta haqiqiyligi.",
    how: "Karta chipidagi yashirin kalit har bir to‘lov uchun bir martalik kriptografik kod yaratadi. Bank uni tekshirib, kartaning nusxa emasligiga ishonch hosil qiladi.",
    eve: "Terminalni «tinglagan» firibgar kodni qayta ishlata olmaydi: u faqat bir marta yaraydi.",
    root: "Yashirin kalit va bir tomonlama hisoblash (5-bob).",
  },
  {
    time: "10:30",
    hour: 10.5,
    t: "Brauzerda qulf belgisi",
    what: "Sayt bilan almashilayotgan parollar, formalar, sahifalar.",
    how: "Brauzer saytning ochiq kalitini oladi, u bilan seans kalitini kelishadi, so‘ng hamma narsa tez simmetrik shifrda ketadi.",
    eve: "Kafe Wi-Fi’sini tinglagan Eva faqat qaysi saytga kirganingizni biladi, ichidagini emas.",
    root: "Ochiq kalit (5-bob) + aynan Zimmermannning gibrid hiylasi (shu bob).",
  },
  {
    time: "13:00",
    hour: 13,
    t: "Wi-Fi’ga ulanish",
    what: "Telefon va router orasidagi barcha radio to‘lqinlar.",
    how: "Wi-Fi paroli asosida ikki qurilma umumiy kalitga keladi va havodagi har bir paket shifrlanadi.",
    eve: "Qo‘shni xonadagi antenna paketlarni ushlaydi, lekin parolni bilmasa, ularni o‘qiy olmaydi.",
    root: "Radio va shifr — Markoni davridan beri ajralmas juftlik (3-bob).",
  },
  {
    time: "18:20",
    hour: 18.33,
    t: "Bank ilovasida pul o‘tkazish",
    what: "Hisob raqamlari, summa va tasdiqlash kodi.",
    how: "Ilova bank serveri bilan shifrlangan kanal ochadi va har bir buyruqni raqamli imzo bilan tasdiqlaydi.",
    eve: "Eva summani o‘zgartirsa, imzo buziladi va bank buyruqni rad etadi.",
    root: "Ochiq kalitli kriptografiya: shifrlash va imzo (5-bob).",
  },
  {
    time: "22:00",
    hour: 22,
    t: "Tungi yangilanish",
    what: "Telefonga o‘rnatiladigan yangi dastur kodi.",
    how: "Yangilanishni ishlab chiqaruvchi yopiq kaliti bilan imzolaydi, telefon esa uning ochiq kaliti bilan tekshiradi.",
    eve: "Soxta «yangilanish» tarqatmoqchi bo‘lgan buzg‘unchi imzoni qalbakilashtira olmaydi.",
    root: "Yopiq kalit bilan imzolash — RSA ning ikkinchi yuzi (5-bob).",
  },
];

/** Bir kunda necha marta shifrdan foydalanamiz: kun chizig‘idagi lahzalar. */
export function DailyCrypto() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const [eveView, setEveView] = useState(false);
  const m = MOMENTS[i];

  const pick = (k: number) => {
    setI(k);
    setSeen((s) => new Set(s).add(k));
  };

  return (
    <div>
      <div className="relative h-20 rounded-xl border border-lab-3 bg-gradient-to-r from-[#0b1020] via-[#3a2f1a] to-[#0b1020]">
        <div className="absolute inset-x-3 bottom-1.5 flex justify-between font-mono text-[10px] text-slate-500">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{String(h).padStart(2, "0")}:00</span>
          ))}
        </div>
        {MOMENTS.map((mo, k) => (
          <button
            key={mo.time}
            type="button"
            onClick={() => pick(k)}
            aria-label={`${mo.time} — ${mo.t}`}
            className={`absolute -translate-x-1/2 ${k % 2 ? "top-9" : "top-2"}`}
            style={{ left: `calc(0.75rem + (100% - 1.5rem) * ${(mo.hour / 24).toFixed(4)})` }}
          >
            <motion.span
              animate={{ scale: k === i ? 1.2 : 1 }}
              className={`grid h-7 w-7 place-items-center rounded-full border ${
                k === i ? "border-neon bg-neon text-lab" : seen.has(k) ? "border-neon/60 bg-lab-2 text-neon" : "border-slate-500 bg-lab-2 text-slate-300"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </motion.span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>
          Ko‘rilgan lahzalar: <b className="font-mono text-neon">{seen.size}</b> / {MOMENTS.length}
        </span>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={eveView} onChange={(e) => setEveView(e.target.checked)} className="accent-rose-400" />
          Eva nimani ko‘radi?
        </label>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="mt-3 rounded-xl border border-lab-3 bg-lab-2 p-4"
        >
          <p className="font-mono text-xs text-amber">{m.time}</p>
          <p className="mt-0.5 text-lg font-semibold text-white">{m.t}</p>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[11px] tracking-wide text-slate-500 uppercase">Nima himoyalanadi</dt>
              <dd className="mt-0.5 text-slate-200">{m.what}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-wide text-slate-500 uppercase">Qanday</dt>
              <dd className="mt-0.5 text-slate-300">{m.how}</dd>
            </div>
          </dl>
          {eveView && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 p-2.5 text-xs leading-relaxed text-rose-200">
              <b>Eva:</b> {m.eve}
            </motion.p>
          )}
          <p className="mt-3 border-t border-lab-3 pt-2 text-xs text-slate-400">
            <span className="text-neon">Kitobdagi ildizi:</span> {m.root}
          </p>
        </motion.div>
      </AnimatePresence>

      {seen.size === MOMENTS.length && (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg border border-neon/30 bg-neon/5 p-3 text-sm text-slate-300">
          Bir oddiy kunda kamida yetti marta shifrdan foydalandingiz — va birortasini ham sezmadingiz. Ikki ming yil davomida shifr faqat shohlar va generallarniki
          edi. Endi u har birimizning cho‘ntagimizda.
        </motion.p>
      )}
    </div>
  );
}
