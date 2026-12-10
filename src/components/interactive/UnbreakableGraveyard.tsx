"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

type Stone = {
  id: string;
  name: string;
  claim: string;
  born: number;
  died: number | null;
  by: string;
  how: string;
  ch: { href: string; label: string } | null;
  state: "dead" | "alive" | "retired";
};

const NOW = 2026;

const STONES: Stone[] = [
  {
    id: "mono",
    name: "Monoalfavit almashtirish",
    claim: "Kalitlar soni shunchalik ko‘pki, hammasini sinab chiqib bo‘lmaydi.",
    born: -50,
    died: 850,
    by: "Arab olimlari (al-Kindiy)",
    how: "Chastotalar tahlili: eng ko‘p uchraydigan belgi — eng ko‘p uchraydigan harf.",
    ch: { href: "/bob/1", label: "1-bob" },
    state: "dead",
  },
  {
    id: "vig",
    name: "Vijener shifri",
    claim: "«Le chiffre indéchiffrable» — buzib bo‘lmas shifr.",
    born: 1586,
    died: 1854,
    by: "Charlz Bebbij (keyin Kasiski)",
    how: "Takrorlanuvchi bo‘laklardan kalit uzunligi topiladi, so‘ng har bir ustun alohida chastotalar bilan ochiladi.",
    ch: { href: "/bob/2", label: "2-bob" },
    state: "dead",
  },
  {
    id: "enigma",
    name: "Enigma",
    claim: "10 kvadrillion kalit — hech kim buzolmaydi.",
    born: 1926,
    died: 1932,
    by: "Marian Reyevski, keyin Alan Tyuring",
    how: "Xabar kalitining takrori, zanjirlar, bombalar va kriblar.",
    ch: { href: "/bob/3", label: "3-bob" },
    state: "dead",
  },
  {
    id: "lorenz",
    name: "Lorents shifri",
    claim: "Gitlerning eng maxfiy aloqasi.",
    born: 1940,
    died: 1942,
    by: "Jon Tiltman, Bill Tatt, Colossus",
    how: "Operator xatosi tufayli mashina tuzilishi qog‘ozda tiklandi, keyin Colossus kunlik kalitlarni topdi.",
    ch: { href: "/bob/5", label: "5-bob" },
    state: "dead",
  },
  {
    id: "navajo",
    name: "Navaxo kodi",
    claim: "Dushman tilni bilmasa, kodni ham ocholmaydi.",
    born: 1942,
    died: null,
    by: "Hech kim",
    how: "Hech qachon buzilmagan — lekin u kod edi, shifr emas, va urush tugagach ishlatilmay qo‘ydi.",
    ch: { href: "/bob/4", label: "4-bob" },
    state: "retired",
  },
  {
    id: "rsa",
    name: "RSA",
    claim: "Katta N ni ko‘paytuvchilarga ajratish uchun koinot yoshidan ko‘p vaqt kerak.",
    born: 1977,
    died: null,
    by: "Hozircha hech kim",
    how: "Kalit kattalashib boryapti. Asosiy xavf — kelajakdagi kvant kompyuter (Shor algoritmi).",
    ch: { href: "/bob/5", label: "5-bob" },
    state: "alive",
  },
  {
    id: "quantum",
    name: "Kvant kriptografiya",
    claim: "Fizika qonunlari tufayli mutlaqo buzib bo‘lmaydi.",
    born: 1984,
    died: null,
    by: "—",
    how: "Agar u buzilsa, kvant fizikasining o‘zi noto‘g‘ri bo‘lib chiqadi.",
    ch: null,
    state: "alive",
  },
];

const lifespan = (s: Stone) => (s.died ?? NOW) - s.born;
const yearLabel = (y: number) => (y < 0 ? `mil. avv. ${-y}` : String(y));

/** «Buzib bo‘lmaydi» deb e’lon qilingan shifrlar qabristoni. */
export function UnbreakableGraveyard() {
  const [open, setOpen] = useState<string | null>("vig");
  const max = Math.log10(Math.max(...STONES.map(lifespan)));
  const sel = STONES.find((s) => s.id === open);

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {STONES.map((s) => {
          const on = s.id === open;
          return (
            <motion.button
              key={s.id}
              type="button"
              onClick={() => setOpen(s.id)}
              whileHover={{ y: -3 }}
              className={`relative flex min-h-36 flex-col items-center justify-end rounded-t-[2.5rem] border px-2 pt-6 pb-3 text-center transition ${
                s.state === "dead"
                  ? on
                    ? "border-slate-300 bg-slate-600/40"
                    : "border-slate-600 bg-slate-700/30"
                  : s.state === "retired"
                    ? on
                      ? "border-amber bg-amber/15"
                      : "border-amber/40 bg-amber/5"
                    : on
                      ? "border-neon bg-neon/15"
                      : "border-neon/40 bg-neon/5"
              }`}
            >
              <span className="absolute top-3 text-lg" aria-hidden>
                {s.state === "dead" ? "✝" : s.state === "retired" ? "🎖" : "?"}
              </span>
              <span className="text-xs leading-tight font-semibold text-slate-100">{s.name}</span>
              <span className="mt-1 font-mono text-[10px] text-slate-400">
                {yearLabel(s.born)} – {s.died ? s.died : s.state === "retired" ? "1945" : "…"}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {sel && (
          <motion.div key={sel.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="font-semibold text-white">{sel.name}</p>
            <p className="mt-1 text-sm text-slate-400 italic">«{sel.claim}»</p>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[11px] tracking-wide text-slate-500 uppercase">{sel.state === "dead" ? "Kim buzdi" : "Holati"}</dt>
                <dd className={sel.state === "dead" ? "text-rose-200" : sel.state === "retired" ? "text-amber" : "text-neon"}>{sel.by}</dd>
              </div>
              <div>
                <dt className="text-[11px] tracking-wide text-slate-500 uppercase">Qanday</dt>
                <dd className="text-slate-300">{sel.how}</dd>
              </div>
            </dl>
            {sel.ch && (
              <Link href={sel.ch.href} className="mt-3 inline-block text-xs text-neon underline-offset-2 hover:underline">
                Batafsil — {sel.ch.label} →
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5">
        <p className="text-xs text-slate-400">Har bir shifr qancha «yashadi» (logarifmik shkala):</p>
        <div className="mt-2 space-y-1.5">
          {STONES.map((s) => (
            <div key={s.id} className="grid grid-cols-[8.5rem_1fr_4.5rem] items-center gap-2 text-[11px]">
              <span className="truncate text-slate-400">{s.name}</span>
              <div className="h-2 rounded bg-lab-3">
                <motion.div
                  className={`h-2 rounded ${s.state === "dead" ? "bg-slate-400" : s.state === "retired" ? "bg-amber" : "bg-neon"}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(Math.log10(Math.max(2, s.state === "retired" ? 1945 - s.born : lifespan(s))) / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              </div>
              <span className="text-right font-mono text-slate-300">
                {s.state === "retired" ? 1945 - s.born : lifespan(s)} yil{s.state === "alive" ? "+" : ""}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
