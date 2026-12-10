"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { humanDuration, sci } from "@/lib/cipher";

const BITS = [40, 56, 64, 80, 128, 256] as const;

const NOTES: Record<(typeof BITS)[number], string> = {
  40: "1990-yillarda AQSh dan chetga faqat shunday «kuchsizlantirilgan» kalitli dasturni olib chiqishga ruxsat berilardi. 1995-yilda fransuz talabasi Damyen Doliges universitet kompyuterlari yordamida bunday kalitni taxminan 8 kunda topdi, 1997-yilda Ian Goldberg esa — 3,5 soatda.",
  56: "DES standartining kaliti. 1998-yilda EFF tashkilotining 250 ming dollarlik «Deep Crack» mashinasi uni 56 soatda topdi, bir yildan keyin internet ko‘ngillilari bilan birga — 22 soatda.",
  64: "Har bir qo‘shimcha bit vaqtni ikki baravar oshiradi: 64 bitli kalit 56 bitlidan 2⁸ = 256 marta qiyinroq.",
  80: "Uzoq vaqt «eng kami shuncha bo‘lsin» deb hisoblangan chegara. Bugun zaif deb topilgan.",
  128: "PGP ishlatgan IDEA shifrining kaliti — 128 bit. NSA rahbari o‘rinbosari Uilyam Krouell keltirgan hisob aynan shunday kalitga taalluqli.",
  256: "Bugungi eng kuchli simmetrik kalitlardan biri (AES-256). Hatto kvant kompyuter ham uni faqat 128 bitlik darajagacha «zaiflashtira» oladi — bu ham yetarli.",
};

const ATTACKERS = [
  { id: "pc", label: "Bitta shaxsiy kompyuter (1990-yillar)", rate: 1.25e5 },
  { id: "uni", label: "120 ta universitet kompyuteri (1995)", rate: 1.5e6 },
  { id: "deep", label: "«Deep Crack» mashinasi (1998)", rate: 9e10 },
  { id: "world", label: "Dunyodagi 260 mln kompyuter birga", rate: 260e6 * 1.25e5 },
  { id: "future", label: "Faraziy: soniyasiga 10¹⁸ kalit", rate: 1e18 },
] as const;

const YEAR = 365.25 * 86400;
const UNIVERSE_S = 1.38e10 * YEAR;
const LO = -3;
const HI = 42;
const pos = (sec: number) => Math.min(100, Math.max(0, ((Math.log10(Math.max(sec, 1e-3)) - LO) / (HI - LO)) * 100));

const MARKS = [
  { s: 1, t: "1 soniya" },
  { s: 86400, t: "1 kun" },
  { s: 80 * YEAR, t: "inson umri" },
  { s: UNIVERSE_S, t: "koinot yoshi" },
];

/** Kalit uzunligi va hammasini sinab chiqish vaqti: eksport cheklovlaridan Krouell hisobigacha. */
export function ExportKeyLength() {
  const [bits, setBits] = useState<(typeof BITS)[number]>(40);
  const [att, setAtt] = useState<(typeof ATTACKERS)[number]["id"]>("uni");
  const a = ATTACKERS.find((x) => x.id === att)!;
  const keys = Math.pow(2, bits);
  const sec = Math.pow(2, bits - 1) / a.rate;
  const universes = sec / UNIVERSE_S;

  return (
    <div>
      <p className="text-xs text-slate-400">Kalit uzunligi (bit):</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {BITS.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBits(b)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-sm transition ${b === bits ? "border-neon bg-neon text-lab" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {b}
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-400">Kim buzmoqchi:</p>
      <div className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
        {ATTACKERS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setAtt(x.id)}
            className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${x.id === att ? "border-amber bg-amber/10 text-amber" : "border-lab-3 text-slate-300 hover:border-amber/40"}`}
          >
            <span>{x.label}</span>
            <span className="font-mono text-[10px] text-slate-500">{sci(x.rate)}/s</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs text-slate-400">Mumkin bo‘lgan kalitlar</p>
          <p className="font-mono text-xl text-white">2<sup>{bits}</sup></p>
          <p className="text-[11px] text-slate-500">≈ {sci(keys)}</p>
        </div>
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3 sm:col-span-2">
          <p className="text-xs text-slate-400">O‘rtacha topish vaqti (kalitlarning yarmini sinash)</p>
          <motion.p key={`${bits}-${att}`} initial={{ scale: 1.08, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className={`font-mono text-2xl ${universes > 1 ? "text-neon" : sec < 30 * 86400 ? "text-rose-300" : "text-amber"}`}>
            {humanDuration(sec)}
          </motion.p>
          <p className="text-[11px] text-slate-500">
            {universes > 1 ? `koinot yoshidan ${sci(universes)} marta ko‘p` : sec < 30 * 86400 ? "bir oy ham chidamaydi" : "uzoq, lekin yetib boriladigan"}
          </p>
        </div>
      </div>

      <div className="relative mt-6 h-14">
        <div className="absolute top-5 right-0 left-0 h-1.5 rounded bg-gradient-to-r from-rose-500/60 via-amber/60 to-neon/60" />
        {MARKS.map((m) => (
          <div key={m.t} className="absolute top-3 -translate-x-1/2 text-center" style={{ left: `${pos(m.s)}%` }}>
            <div className="mx-auto h-5 w-px bg-slate-500" />
            <p className="mt-0.5 font-sans text-[9px] whitespace-nowrap text-slate-500">{m.t}</p>
          </div>
        ))}
        <motion.div className="absolute top-2 -translate-x-1/2" animate={{ left: `${pos(sec)}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }}>
          <div className="h-5 w-5 rounded-full border-2 border-white bg-lab shadow-[0_0_12px_rgba(94,234,212,0.6)]" />
        </motion.div>
      </div>

      <motion.p key={bits} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg border border-lab-3 bg-lab-2 p-3 text-sm leading-relaxed text-slate-300">
        <b className="font-mono text-amber">{bits} bit.</b> {NOTES[bits]}
      </motion.p>
      <p className="mt-2 text-[11px] text-slate-500">
        Tezliklar taxminiy. 1990-yillar kompyuterining tezligi Krouell hisobidan kelib chiqib olingan: 260 mln kompyuter 128 bitli kalitni o‘rtacha koinot yoshidan 12
        mln marta uzoq izlaydi.
      </p>
    </div>
  );
}
