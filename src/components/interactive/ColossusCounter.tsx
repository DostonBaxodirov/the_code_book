"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits, mulberry32 } from "@/lib/cipher";

const WHEEL = 41;
const TRUE_START = 17;
const MAX_LEN = 6000;
const LENGTHS = [600, 2400, 6000] as const;

// Takrorlanadigan "tasma": g‘ildirak bitlari, biroz notekis ochiq matn bitlari va shifrmatn.
const rnd = mulberry32(1943);
const CHI = Array.from({ length: WHEEL }, () => (rnd() < 0.5 ? 1 : 0));
const PLAIN = Array.from({ length: MAX_LEN }, () => (rnd() < 0.56 ? 0 : 1));
const CIPHER = PLAIN.map((b, i) => b ^ CHI[(i + TRUE_START) % WHEEL]);
const TAPE = CIPHER.slice(0, 160).join("");

function countsFor(len: number): number[] {
  return Array.from({ length: WHEEL }, (_, s) => {
    let c = 0;
    for (let i = 0; i < len; i++) if ((CIPHER[i] ^ CHI[(i + s) % WHEEL]) === 0) c++;
    return c;
  });
}

/** Colossus g‘oyasi: har bir boshlang‘ich holat uchun mosliklarni sanash va statistik cho‘qqini topish. */
export function ColossusCounter() {
  const [len, setLen] = useState<(typeof LENGTHS)[number]>(2400);
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);

  const counts = useMemo(() => countsFor(len), [len]);
  const half = len / 2;
  const sigma = Math.sqrt(len) / 2;
  const threshold = half + 3 * sigma;
  const scale = 120 / (0.075 * len);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      setDone(done + 1);
      if (done + 1 >= WHEEL) setRunning(false);
    }, 85);
    return () => clearTimeout(t);
  }, [running, done]);

  function start() {
    setDone(0);
    setRunning(true);
  }

  function pickLen(l: (typeof LENGTHS)[number]) {
    setLen(l);
    setDone(0);
    setRunning(false);
  }

  const finished = done >= WHEEL;
  const best = counts.indexOf(Math.max(...counts));
  const above = counts.filter((c) => c >= threshold).length;
  const clear = finished && best === TRUE_START && above === 1;
  const colossusSec = (len * WHEEL) / 5000;

  const W = 620;
  const base = 158;
  const bw = (W - 40) / WHEEL;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span>Ushlangan shifrmatn uzunligi:</span>
        {LENGTHS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => pickLen(l)}
            className={`rounded-md border px-2.5 py-1 font-mono transition ${l === len ? "border-neon bg-neon/10 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {l} belgi
          </button>
        ))}
      </div>

      {/* tasma */}
      <div className="relative mt-4 overflow-hidden rounded-lg border border-lab-3 bg-[#0b0e14] py-2">
        <motion.p
          className="font-mono text-xs tracking-[0.25em] whitespace-nowrap text-amber/80"
          animate={running ? { x: [0, -900] } : { x: 0 }}
          transition={running ? { repeat: Infinity, duration: 3.5, ease: "linear" } : { duration: 0.3 }}
        >
          {TAPE}
          {TAPE}
        </motion.p>
        <span className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0b0e14] to-transparent" />
        <span className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b0e14] to-transparent" />
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg viewBox={`0 0 ${W} 210`} className="w-full min-w-[520px]" role="img" aria-label="Har bir boshlang‘ich holat uchun mosliklar soni">
          <line x1={20} x2={W - 20} y1={base} y2={base} stroke="#334155" />
          <line x1={20} x2={W - 20} y1={base - (threshold - half) * scale} y2={base - (threshold - half) * scale} stroke="#fbbf24" strokeDasharray="5 5" strokeOpacity={0.6} />
          <text x={W - 22} y={base - (threshold - half) * scale - 5} textAnchor="end" className="fill-amber/80 font-mono text-[10px]">
            tasodif chegarasi (3σ)
          </text>
          <text x={22} y={14} className="fill-slate-500 font-mono text-[10px]">
            chiziq: ½ · {len} = {half} moslik (tasodifiy kutilma)
          </text>
          {counts.map((c, s) => {
            const shown = s < done;
            const h = Math.max((c - half) * scale, -28);
            const hit = c >= threshold;
            return (
              <g key={`bar${s}`}>
                {shown && (
                  <motion.rect
                    x={(20 + s * bw + 1).toFixed(1)}
                    width={(bw - 2).toFixed(1)}
                    initial={{ y: base, height: 0 }}
                    animate={{ y: h >= 0 ? base - h : base, height: Math.abs(h) }}
                    transition={{ duration: 0.25 }}
                    rx={1.5}
                    className={hit ? "fill-neon" : "fill-slate-500"}
                  />
                )}
                {s % 5 === 0 && (
                  <text x={(20 + s * bw + bw / 2).toFixed(1)} y={198} textAnchor="middle" className="fill-slate-500 font-mono text-[9px]">
                    {s}
                  </text>
                )}
              </g>
            );
          })}
          {running && done < WHEEL && (
            <rect x={(20 + done * bw).toFixed(1)} y={20} width={bw.toFixed(1)} height={170} className="fill-neon/10" />
          )}
        </svg>
      </div>
      <p className="-mt-1 text-center text-[11px] text-slate-500">g‘ildirakning boshlang‘ich holati (0 … 40)</p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <LabButton onClick={start} disabled={running}>
          {finished ? "↺ Qayta sanash" : "▶ Colossusni ishga tushirish"}
        </LabButton>
        <span className="font-mono text-xs text-slate-400">
          tekshirildi: {Math.min(done, WHEEL)} / {WHEEL} holat · {groupDigits(Math.min(done, WHEEL) * len)} taqqoslash
        </span>
      </div>

      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${clear ? "border-neon/40 bg-neon/5" : "border-amber/40 bg-amber/5"}`}
          >
            {clear ? (
              <p className="text-slate-200">
                <b className="text-neon">Topildi:</b> faqat <b className="text-white">{TRUE_START}-holat</b> tasodif chegarasidan yuqoriga chiqdi (
                {counts[TRUE_START]} moslik, kutilgani esa ~{half}). G‘ildirakning qolgan holatlari endi shu nuqtadan boshlab qidiriladi.
              </p>
            ) : (
              <p className="text-slate-200">
                <b className="text-amber">Aniq cho‘qqi yo‘q.</b> Eng baland ustun — {best}-holat, lekin chegaradan {above === 0 ? "hech biri" : `${above} ta ustun`} oshdi. Matn juda
                qisqa bo‘lsa, tasodifiy tebranish haqiqiy belgini ko‘mib yuboradi. Uzunroq shifrmatn tanlab ko‘ring.
              </p>
            )}
            <p className="mt-2 text-slate-400">
              Colossus soniyasiga taxminan 5000 belgi o‘qigan: bu sanash unga ~{Math.max(1, Math.round(colossusSec))} soniya oladi. Qo‘lda xuddi shu ish haftalab davom etardi.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
