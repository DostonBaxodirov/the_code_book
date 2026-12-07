"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { onlyLetters } from "@/lib/cipher";
import { BOOK_DAY_KEY, enigmaText, posFromString } from "@/lib/enigma";

const KEY = posFromString("IQK");
const PLAIN = "ANXWETTERVORHERSAGEBISKAYA";
/** Ushlangan shifrmatn: haqiqiy Enigma modeli bilan shu sahifa uchun yaratilgan. */
const CT = enigmaText(BOOK_DAY_KEY.order, KEY, BOOK_DAY_KEY.plugs, PLAIN).out;
const DEFAULT_CRIB = "WETTERVORHERSAGE";

/** «Krib» (taxmin qilingan ochiq matn parchasi)ni shifrmatn bo‘ylab surish: Enigma harfni o‘ziga shifrlay olmaydi. */
export function CribAligner() {
  const [crib, setCrib] = useState(DEFAULT_CRIB);
  const [offset, setOffset] = useState(0);
  const [scan, setScan] = useState(false);
  const [open, setOpen] = useState(false);

  const C = onlyLetters(crib).slice(0, CT.length);
  const max = Math.max(0, CT.length - C.length);
  const off = Math.min(offset, max);
  const conflicts = (o: number) => C.split("").filter((ch, i) => CT[o + i] === ch).length;
  const all = Array.from({ length: max + 1 }, (_, o) => conflicts(o));
  const here = all[off] ?? 0;
  const canOpen = C === DEFAULT_CRIB && off === 3;

  return (
    <div>
      <label className="block text-sm text-slate-400">
        Krib (taxmin qilingan so‘z):
        <input
          value={crib}
          maxLength={20}
          onChange={(e) => {
            setCrib(e.target.value);
            setOpen(false);
          }}
          className="mt-2 w-full max-w-sm rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-widest text-neon uppercase outline-none focus:border-neon/60"
        />
      </label>

      <div className="no-scrollbar mt-5 overflow-x-auto">
        <div className="w-max font-mono text-base">
          <div className="flex gap-0.5">
            <span className="w-24 shrink-0 self-center pr-2 text-right text-[0.65rem] text-slate-500">shifrmatn</span>
            {CT.split("").map((ch, i) => {
              const inC = i >= off && i < off + C.length;
              const bad = inC && C[i - off] === ch;
              return (
                <span key={i} className={`flex h-8 w-7 items-center justify-center rounded ${bad ? "bg-rose-500/30 font-bold text-rose-200" : inC ? "bg-lab-3 text-white" : "text-slate-500"}`}>
                  {ch}
                </span>
              );
            })}
          </div>
          <div className="mt-1 flex gap-0.5">
            <span className="w-24 shrink-0 self-center pr-2 text-right text-[0.65rem] text-slate-500">krib</span>
            <motion.div className="flex gap-0.5" animate={{ x: off * 30 }} transition={{ type: "spring", stiffness: 200, damping: 22 }}>
              {C.split("").map((ch, i) => {
                const bad = CT[off + i] === ch;
                return (
                  <span key={i} className={`relative flex h-8 w-7 items-center justify-center rounded border ${bad ? "border-rose-400 text-rose-200" : "border-neon/40 text-neon"}`}>
                    {ch.toLowerCase()}
                    {bad && <span className="absolute -bottom-4 text-[0.6rem] text-rose-300">!</span>}
                  </span>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <LabButton variant="ghost" onClick={() => setOffset(Math.max(0, off - 1))} disabled={off === 0}>
          ◀
        </LabButton>
        <LabButton variant="ghost" onClick={() => setOffset(Math.min(max, off + 1))} disabled={off >= max}>
          ▶
        </LabButton>
        <span className="text-sm text-slate-400">
          Siljish: <b className="font-mono text-white">{off}</b> ·{" "}
          {here === 0 ? <b className="text-neon">ziddiyat yo‘q — bu joy bo‘lishi mumkin</b> : <b className="text-rose-300">{here} ta harf o‘ziga shifrlangan bo‘lib chiqyapti — mumkin emas</b>}
        </span>
        <LabButton onClick={() => setScan(true)} disabled={scan}>
          Barcha holatlarni tekshirish
        </LabButton>
      </div>

      <AnimatePresence>
        {scan && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 overflow-hidden">
            <div className="flex items-end gap-1">
              {all.map((n, o) => (
                <button key={o} type="button" onClick={() => setOffset(o)} className="flex flex-col items-center gap-1" title={`siljish ${o}: ${n} ziddiyat`}>
                  <motion.span
                    initial={{ height: 0 }}
                    animate={{ height: n === 0 ? 8 : 8 + n * 14 }}
                    transition={{ delay: o * 0.05 }}
                    className={`w-6 rounded-t ${n === 0 ? "bg-neon" : "bg-rose-400/60"} ${o === off ? "ring-2 ring-white" : ""}`}
                  />
                  <span className={`font-mono text-[0.6rem] ${n === 0 ? "text-neon" : "text-slate-500"}`}>{o}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Qizil ustun — nechta harf «o‘ziga shifrlangan» bo‘lib chiqishi. Faqat nolga teng holatlargina haqiqiy bo‘lishi mumkin: {all.filter((n) => n === 0).length} ta.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {canOpen && (
        <div className="mt-4 rounded-xl border border-neon/40 bg-neon/5 p-4 text-sm text-slate-300">
          <p>
            Krib to‘g‘ri joyda bo‘lishi mumkin. Endi u bombaga beriladi: bomba shu taxminga mos keladigan rotor holatlarini qidiradi.
          </p>
          <div className="mt-3">
            <LabButton onClick={() => setOpen(true)} disabled={open}>
              Bomba kalitni topdi — xabarni ochish
            </LabButton>
          </div>
          <AnimatePresence>
            {open && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-mono">
                <p className="text-white">
                  <span className="text-slate-400">AN X</span> <b className="text-neon">WETTERVORHERSAGE</b> <span className="text-amber">BISKAYA</span>
                </p>
                <p className="mt-1 font-sans text-xs text-slate-400">
                  «AN» — «…ga», X — bo‘sh joy o‘rnida, «Wettervorhersage» — ob-havo ma’lumoti, «Biskaya» — Biskay ko‘rfazi.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
