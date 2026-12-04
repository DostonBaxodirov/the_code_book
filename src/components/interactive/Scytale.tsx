"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";

const MESSAGE = "FARNABAZSENGAHUJUMQILADI"; // 24 harf
const ROWS = 4; // asl tayoq "yo‘g‘onligi"

function encode(msg: string, k: number) {
  const cols = Math.ceil(msg.length / k);
  let out = "";
  for (let j = 0; j < cols; j++) for (let r = 0; r < k; r++) out += msg[r * cols + j] ?? "";
  return out;
}

/** Spartaliklarning skitalasi: tasma faqat to‘g‘ri yo‘g‘onlikdagi tayoqqa o‘ralganda xabar o‘qiladi. */
export function Scytale() {
  const strip = useMemo(() => encode(MESSAGE, ROWS), []);
  const [k, setK] = useState(3);
  const cols = Math.ceil(strip.length / k);
  const ok = k === ROWS;

  // tasmadagi i-harf: ustun = floor(i/k), qator = i%k
  const cells = strip.split("").map((ch, i) => ({ ch, i, col: Math.floor(i / k), row: i % k }));
  const rowsText = Array.from({ length: k }, (_, r) =>
    cells
      .filter((c) => c.row === r)
      .sort((a, b) => a.col - b.col)
      .map((c) => c.ch)
      .join(""),
  ).join(" · ");

  return (
    <div>
      <p className="text-sm text-slate-400">Choparning kamari (tasma) — ochilgan holda:</p>
      <div className="no-scrollbar mt-2 flex gap-0.5 overflow-x-auto rounded-lg bg-[#3a2614] p-2">
        {strip.split("").map((ch, i) => (
          <span
            key={i}
            className="flex h-8 w-6 shrink-0 items-center justify-center rounded-sm bg-[#e9d9b5] font-mono text-sm font-bold text-[#3a2614]"
          >
            {ch}
          </span>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-500">Ma’nosiz harflar ketma-ketligi… Endi uni tayoqqa o‘raymiz.</p>

      <label className="mt-6 block text-sm text-slate-300">
        Tayoq yo‘g‘onligi (bir aylanadagi harflar soni): <b className="font-mono text-neon">{k}</b>
        <input
          type="range"
          min={2}
          max={8}
          value={k}
          onChange={(e) => setK(Number(e.target.value))}
          className="mt-2 w-full"
        />
      </label>

      <div className="relative mt-6 overflow-x-auto pb-2">
        <motion.div
          animate={{
            boxShadow: ok ? "0 0 40px 4px rgba(94,234,212,0.35)" : "0 0 0 0 rgba(0,0,0,0)",
          }}
          className="relative mx-auto w-max rounded-[2rem] px-8 py-3"
          style={{
            background:
              "linear-gradient(180deg,#3d2511 0%,#8b5a2b 30%,#b98048 50%,#8b5a2b 70%,#3d2511 100%)",
          }}
        >
          <LayoutGroup>
            <div
              className="grid gap-0.5"
              style={{
                gridTemplateColumns: `repeat(${cols}, 1.75rem)`,
                gridTemplateRows: `repeat(${k}, 2rem)`,
              }}
            >
              {cells.map((c) => {
                const shade = 1 - Math.abs((c.row + 0.5) / k - 0.5) * 0.9;
                return (
                  <motion.span
                    layoutId={`sc-${c.i}`}
                    key={c.i}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    style={{
                      gridColumn: c.col + 1,
                      gridRow: c.row + 1,
                      filter: `brightness(${0.62 + shade * 0.45})`,
                    }}
                    className={`flex items-center justify-center rounded-sm font-mono text-sm font-bold ${
                      ok ? "bg-[#f4e6c4] text-crimson" : "bg-[#e9d9b5] text-[#3a2614]"
                    }`}
                  >
                    {c.ch}
                  </motion.span>
                );
              })}
            </div>
          </LayoutGroup>
          {/* tayoq uchlari */}
          <span className="absolute top-1/2 -left-3 h-[70%] w-6 -translate-y-1/2 rounded-full bg-[#5a3517]" />
          <span className="absolute top-1/2 -right-3 h-[70%] w-6 -translate-y-1/2 rounded-full bg-[#5a3517]" />
        </motion.div>
      </div>

      <p className="mt-4 font-mono text-sm break-all text-slate-300">
        Qatorlar bo‘yicha o‘qiymiz: <span className={ok ? "text-neon" : "text-slate-400"}>{rowsText}</span>
      </p>
      <AnimatePresence>
        {ok && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 rounded-lg border border-neon/30 bg-neon/10 px-4 py-3 text-sm text-teal-100"
          >
            Xabar paydo bo‘ldi: <b>«FARNABAZ SENGA HUJUM QILADI»</b>. Lisandr aynan shu tarzda
            ogohlantirishni o‘qigan.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
