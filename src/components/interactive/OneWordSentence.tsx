"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const UZ_PARTS = [
  { m: "o‘qi", en: "read", note: "o‘zak: o‘qimoq" },
  { m: "t", en: "make (someone) read", note: "orttirma nisbat: o‘qitmoq" },
  { m: "uvchi", en: "teacher", note: "kasb-egasi: o‘qituvchi" },
  { m: "lar", en: "teachers", note: "ko‘plik" },
  { m: "imiz", en: "our teachers", note: "egalik: bizning" },
  { m: "dan", en: "from our teachers", note: "chiqish kelishigi" },
  { m: "mi", en: "is it from our teachers?", note: "so‘roq yuklamasi" },
];
const COLORS = ["bg-sky-500/25 text-sky-200", "bg-amber/25 text-amber", "bg-neon/20 text-neon", "bg-rose-500/25 text-rose-200", "bg-violet-500/25 text-violet-200", "bg-emerald-500/25 text-emerald-200", "bg-orange-500/25 text-orange-200"];

const OBJECTS = [
  { id: "long", icon: "✏️", label: "qalam", cat: "uzun, qattiq narsa", acc: "qalamni" },
  { id: "flex", icon: "🐍", label: "ilon / tasma", cat: "ingichka, egiluvchan narsa", acc: "tasmani" },
  { id: "grain", icon: "🧂", label: "tuz / shakar", cat: "donador narsa", acc: "tuzni" },
  { id: "bundle", icon: "🌾", label: "pichan", cat: "bog‘lam", acc: "pichan bog‘ini" },
  { id: "mud", icon: "🟤", label: "loy", cat: "quyuq, yopishqoq narsa", acc: "loyni" },
];

/** Bitta so‘z — butun gap: o‘zbek tilidagi qo‘shimchalar va navaxo fe’lining g‘oyasi. */
export function OneWordSentence() {
  const [n, setN] = useState(1);
  const [obj, setObj] = useState("long");
  const [seen, setSeen] = useState(true);
  const [alien, setAlien] = useState(false);

  const parts = UZ_PARTS.slice(0, n);
  const o = OBJECTS.find((x) => x.id === obj) ?? OBJECTS[0];
  const enWords = parts[parts.length - 1].en.split(" ").length;

  const slots = [
    { k: "Kim → kimga", v: "u → menga", c: "bg-sky-500/25 text-sky-200" },
    { k: "Narsaning turi", v: o.cat, c: "bg-amber/25 text-amber" },
    { k: "Harakat", v: "berdi", c: "bg-neon/20 text-neon" },
    { k: "Manba", v: seen ? "o‘zim ko‘rdim" : "eshitganman", c: "bg-rose-500/25 text-rose-200" },
  ];

  return (
    <div className="space-y-6">
      {/* 1. O‘zbek tili */}
      <div className="rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-amber uppercase">1. O‘zbek tilida ham bir so‘z ko‘p narsani sig‘diradi</p>
        <div className="mt-3 flex min-h-14 flex-wrap items-center font-mono text-2xl sm:text-3xl">
          <AnimatePresence>
            {parts.map((p, i) => (
              <motion.span key={p.m + i} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`rounded px-1 py-0.5 ${COLORS[i]}`} title={p.note}>
                {p.m}
              </motion.span>
            ))}
          </AnimatePresence>
          {n === UZ_PARTS.length && <span className="ml-1 text-slate-400">?</span>}
        </div>
        <p className="mt-2 text-sm text-slate-300">
          Inglizchasi: <b className="text-white">«{parts[parts.length - 1].en}»</b> —{" "}
          <span className="text-amber">
            1 so‘z = {enWords} inglizcha so‘z
          </span>
        </p>
        <p className="mt-1 text-xs text-slate-500">Oxirgi qo‘shimcha: {parts[parts.length - 1].note}</p>
        <div className="mt-3 flex gap-2">
          <LabButton variant="ghost" onClick={() => setN((x) => Math.max(1, x - 1))} disabled={n === 1}>
            − qo‘shimcha
          </LabButton>
          <LabButton onClick={() => setN((x) => Math.min(UZ_PARTS.length, x + 1))} disabled={n === UZ_PARTS.length}>
            + qo‘shimcha
          </LabButton>
        </div>
      </div>

      {/* 2. Navaxo fe’li g‘oyasi */}
      <div className="rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-neon uppercase">2. Navaxo fe’li bundan ham ko‘proq narsani bitta so‘zga joylaydi</p>
        <p className="mt-2 text-sm text-slate-400">«Bermoq» fe’lining shakli nimani berayotganingizga qarab o‘zgaradi. Narsani tanlang:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {OBJECTS.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setObj(x.id)}
              className={`rounded-full border px-3 py-1 text-sm transition ${obj === x.id ? "border-amber bg-amber/15 text-white" : "border-lab-3 text-slate-400 hover:text-white"}`}
            >
              {x.icon} {x.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span>Buni qayerdan bilasiz?</span>
          <button type="button" onClick={() => setSeen(true)} className={`rounded-full border px-3 py-1 text-xs ${seen ? "border-rose-300 bg-rose-500/15 text-rose-200" : "border-lab-3"}`}>
            o‘z ko‘zim bilan ko‘rdim
          </button>
          <button type="button" onClick={() => setSeen(false)} className={`rounded-full border px-3 py-1 text-xs ${!seen ? "border-rose-300 bg-rose-500/15 text-rose-200" : "border-lab-3"}`}>
            boshqalardan eshitdim
          </button>
        </div>

        <div className="mt-4">
          <AnimatePresence mode="wait">
            {!alien ? (
              <motion.div key="slots" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap gap-1">
                {slots.map((s) => (
                  <motion.div key={s.k + s.v} layout initial={{ scale: 0.9 }} animate={{ scale: 1 }} className={`rounded-md px-2.5 py-1.5 ${s.c}`}>
                    <p className="text-[0.6rem] tracking-wider uppercase opacity-70">{s.k}</p>
                    <p className="text-sm font-semibold">{s.v}</p>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="alien" initial={{ opacity: 0, scaleX: 0.8 }} animate={{ opacity: 1, scaleX: 1 }} exit={{ opacity: 0 }} className="rounded-md bg-slate-600/40 px-3 py-3 text-center font-mono text-sm tracking-[0.4em] text-slate-300">
                ≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋≋
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-2 text-sm text-slate-300">
            Bitta fe’l, ma’nosi: <b className="text-white">«U menga {o.acc} berdi — {seen ? "buni o‘z ko‘zim bilan ko‘rdim" : "shunday deb eshitdim"}»</b>
          </p>
          <p className="mt-1 text-xs text-slate-500">Sxema soddalashtirilgan: qismlar haqiqiy navaxo qo‘shimchalari emas, balki fe’l nimalarni o‘z ichiga olishini ko‘rsatadi.</p>
        </div>
        <div className="mt-3">
          <LabButton variant="ghost" onClick={() => setAlien((v) => !v)}>
            {alien ? "Qismlarni ko‘rsatish" : "👂 Begona quloq bilan eshitish"}
          </LabButton>
        </div>
        {alien && <p className="mt-2 text-xs text-slate-400">Tilni bilmagan odam uchun bu bitta uzun, bo‘linmaydigan tovushlar oqimi: qayerda bir qism tugab, boshqasi boshlanishini bilib bo‘lmaydi.</p>}
      </div>
    </div>
  );
}
