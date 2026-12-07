"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits } from "@/lib/cipher";
import { AZ, BOOK_DAY_KEY, SIX_ORDERS, fingerprint, orderName, type Pos } from "@/lib/enigma";

const TOTAL = 26 * 26 * 26;
const CHUNK = 400;
const TARGET = fingerprint(BOOK_DAY_KEY.order, BOOK_DAY_KEY.pos);
const TRUE_ORDER = SIX_ORDERS.findIndex((o) => o.join() === BOOK_DAY_KEY.order.join());
const TRUE_IDX = BOOK_DAY_KEY.pos[0] * 676 + BOOK_DAY_KEY.pos[1] * 26 + BOOK_DAY_KEY.pos[2];

const posOf = (i: number): Pos => [Math.floor(i / 676), Math.floor(i / 26) % 26, i % 26];
const name = (i: number) => posOf(i).map((x) => AZ[x]).join("");

/** Reyevski bombalari: oltita mashina 17 576 holatni parallel tekshirib, «barmoq izi» mosini qidiradi. */
export function BombeSearch() {
  const [running, setRunning] = useState(false);
  const [idx, setIdx] = useState(0);
  const [found, setFound] = useState<{ o: number; i: number }[]>([]);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      const t0 = performance.now();
      const end = Math.min(TOTAL, idx + CHUNK);
      const hits: { o: number; i: number }[] = [];
      for (let i = idx; i < end; i++) {
        const p = posOf(i);
        SIX_ORDERS.forEach((o, oi) => {
          if (fingerprint(o, p) === TARGET) hits.push({ o: oi, i });
        });
      }
      const dt = performance.now() - t0;
      if (hits.length) setFound((f) => [...f, ...hits]);
      setElapsed((e) => e + dt);
      setIdx(end);
      if (end >= TOTAL) setRunning(false);
    }, 16);
    return () => clearTimeout(t);
  }, [running, idx]);

  const done = idx >= TOTAL;

  return (
    <div>
      <div className="rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Bugungi «barmoq izi» (zanjir uzunliklari)</p>
        <p className="mt-1 font-mono text-sm text-amber">{TARGET.replaceAll(",", " · ")}</p>
        <p className="mt-1 text-xs text-slate-500">1–4 | 2–5 | 3–6 munosabatlari. Plata bu sonlarga ta’sir qilmaydi, shuning uchun faqat rotorlarni tekshirish kifoya.</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <LabButton onClick={() => setRunning(true)} disabled={running || done}>
          ▶ Bombalarni ishga tushirish
        </LabButton>
        <LabButton
          variant="ghost"
          onClick={() => {
            setRunning(false);
            setIdx(0);
            setFound([]);
            setElapsed(0);
          }}
        >
          Qayta
        </LabButton>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SIX_ORDERS.map((o, oi) => {
          const hits = found.filter((f) => f.o === oi);
          const cur = name(Math.min(idx, TOTAL - 1));
          return (
            <div key={oi} className={`rounded-xl border p-3 transition ${hits.length ? "border-amber/60 bg-amber/5" : "border-lab-3 bg-lab-2"}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-white">{orderName(o)}</span>
                <span className="text-[0.65rem] text-slate-500">{oi + 1}-bomba</span>
              </div>
              <div className="mt-2 flex gap-1.5">
                {cur.split("").map((c, j) => (
                  <motion.span
                    key={j}
                    animate={running ? { rotate: [0, 360] } : { rotate: 0 }}
                    transition={running ? { repeat: Infinity, duration: 0.6 + j * 0.4, ease: "linear" } : { duration: 0.3 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-dashed border-slate-500 bg-lab font-mono text-sm text-slate-200"
                  >
                    {c}
                  </motion.span>
                ))}
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-lab-3">
                <div className="h-full bg-neon" style={{ width: `${(idx / TOTAL) * 100}%` }} />
              </div>
              <div className="mt-2 flex min-h-6 flex-wrap gap-1">
                {hits.map((h) => (
                  <motion.span key={h.i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="rounded bg-amber px-1.5 py-0.5 font-mono text-xs font-bold text-lab">
                    {name(h.i)}
                  </motion.span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-center font-mono text-xs text-slate-500">
        Tekshirildi: {groupDigits(Math.min(idx, TOTAL) * 6)} / {groupDigits(TOTAL * 6)} rotor sozlamasi
      </p>

      {done && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-lab-3 p-4 text-sm text-slate-300">
          <p className="font-semibold text-white">Mos keldi: {found.length} ta nomzod</p>
          <ul className="mt-2 space-y-1">
            {found.map((f) => {
              const real = f.o === TRUE_ORDER && f.i === TRUE_IDX;
              return (
                <li key={`${f.o}-${f.i}`} className="font-mono text-xs">
                  {orderName(SIX_ORDERS[f.o])}, {name(f.i)} —{" "}
                  {real ? <span className="text-neon">✓ plata tekshirilganda ma’noli matn chiqdi: bu bugungi kun kaliti!</span> : <span className="text-rose-300">✗ plata tekshiruvida matn ma’nosiz chiqdi</span>}
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg bg-lab-2 p-3">
              <p className="text-xs text-slate-500">Qo‘lda, daqiqasiga 1 sozlama</p>
              <p className="font-mono text-white">≈ 73 kun</p>
            </div>
            <div className="rounded-lg bg-lab-2 p-3">
              <p className="text-xs text-slate-500">Reyevskining 6 bombasi</p>
              <p className="font-mono text-white">≈ 2 soat</p>
            </div>
            <div className="rounded-lg bg-lab-2 p-3">
              <p className="text-xs text-slate-500">Sizning brauzeringiz</p>
              <p className="font-mono text-neon">{(elapsed / 1000).toFixed(1).replace(".", ",")} soniya</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
