"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const W = 640;
const MIN = -3200;
const MAX = 2000;
/** Bo‘lakli chiziqli shkala: qadimgi davr siqilgan, yangi davr kengroq. */
const STOPS: [number, number][] = [
  [MIN, 20],
  [0, 270],
  [1500, 450],
  [MAX, 620],
];
function x(year: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const [y0, x0] = STOPS[i - 1];
    const [y1, x1] = STOPS[i];
    if (year <= y1) return x0 + ((year - y0) / (y1 - y0)) * (x1 - x0);
  }
  return STOPS[STOPS.length - 1][1];
}
/** x() ga teskari: piksel → yil. */
function yearAt(px: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const [y0, x0] = STOPS[i - 1];
    const [y1, x1] = STOPS[i];
    if (px <= x1) return Math.round(y0 + ((px - x0) / (x1 - x0)) * (y1 - y0));
  }
  return MAX;
}

const BANDS = [
  { name: "Iyerogliflar", from: -3000, to: 394, color: "#fbbf24" },
  { name: "Ieratika", from: -2900, to: -600, color: "#f59e0b" },
  { name: "Demotika", from: -650, to: 450, color: "#fb923c" },
  { name: "Kopt yozuvi", from: 250, to: 1100, color: "#5eead4", fadeTo: 2000 },
  { name: "Misr tili (so‘ngra kopt tili)", from: -3000, to: 1100, color: "#94a3b8", fadeTo: 2000 },
  { name: "Arab tili", from: 641, to: 2000, color: "#a78bfa" },
];

const EVENTS = [
  { y: -3000, t: "Ilk iyerogliflar", d: "Ibodatxona devorlari uchun muhtasham yozuv paydo bo‘ladi. Kundalik ishlar uchun esa uning tez yoziladigan shakli — ieratika ishlatiladi." },
  { y: -600, t: "Demotika", d: "Taxminan mil. av. 600-yilda yanada soddaroq «xalq yozuvi» — demotika ieratikaning o‘rnini egallaydi." },
  { y: -196, t: "Rozetta toshidagi farmon", d: "Ruhoniylar kengashi fir’avn Ptolemey sharafiga farmon chiqaradi. U toshga uch xil yozuvda o‘yiladi." },
  { y: 394, t: "Oxirgi iyeroglif yozuv", d: "Fila orolidagi ibodatxonada o‘yilgan, sanasi aniq bo‘lgan oxirgi iyeroglif yozuv." },
  { y: 450, t: "Oxirgi demotik yozuv", d: "Fila orolidagi devorga tirnab yozilgan demotik matn. Shundan keyin qadimgi Misr yozuvlari butunlay jim bo‘ladi." },
  { y: 1100, t: "Kopt tili chekinadi", d: "XI asrga kelib arab tili kopt tilini kundalik hayotdan siqib chiqaradi. Qadimgi Misr bilan oxirgi til ko‘prigi uziladi." },
  { y: 1586, t: "Rimdagi obelisklar", d: "Papa Sikst V Misrdan keltirilgan obelisklarni Rim chorrahalariga o‘rnatadi. Olimlar ulardagi belgilarni o‘qishga urina boshlaydi." },
  { y: 1652, t: "Kirxerning «tarjimalari»", d: "Afanasiy Kirxer iyerogliflarni rasmli yozuv deb hisoblab, xayoliy tarjimalar e’lon qiladi." },
  { y: 1799, t: "Rozetta toshi topildi", d: "Napoleon askarlari Rashid (Rozetta) shahridagi qal’a devoridan uch tilli toshni topishadi." },
  { y: 1822, t: "Shampolyon: «Topdim!»", d: "O‘n to‘rt asrlik sukutdan keyin fir’avnlar yozuvi yana o‘qila boshlaydi." },
];

function fmtYear(y: number) {
  return y < 0 ? `mil. av. ${-y}` : `${y}`;
}

/** Misr yozuvlarining hayoti va o‘limi: yil shkalasi bo‘ylab yurish. */
export function ScriptLifespan() {
  const [year, setYear] = useState(-196);
  const readable = year <= 394 ? "yes" : year < 1822 ? "no" : "again";
  const nearest = EVENTS.reduce((a, b) => (Math.abs(x(b.y) - x(year)) < Math.abs(x(a.y) - x(year)) ? b : a));
  const showEvent = Math.abs(x(nearest.y) - x(year)) < 6;

  return (
    <div>
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} 250`} className="block w-full min-w-[34rem]">
          {/* unutilish davri */}
          <rect x={x(450)} y={8} width={x(1822) - x(450)} height={190} fill="#f43f5e" opacity={0.06} />
          <text x={(x(450) + x(1822)) / 2} y={22} textAnchor="middle" fill="#fda4af" fontSize={11} opacity={0.8}>
            hech kim o‘qiy olmaydi
          </text>

          {BANDS.map((b, i) => {
            const y = 34 + i * 26;
            return (
              <g key={b.name}>
                {b.fadeTo && <rect x={x(b.to)} y={y} width={x(b.fadeTo) - x(b.to)} height={14} rx={7} fill={b.color} opacity={0.15} />}
                <motion.rect
                  x={x(b.from)}
                  y={y}
                  height={14}
                  rx={7}
                  fill={b.color}
                  initial={{ width: 0 }}
                  whileInView={{ width: x(b.to) - x(b.from) }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: i * 0.12 }}
                  opacity={year >= b.from && year <= b.to ? 0.95 : 0.4}
                />
                <text x={x(b.from) + 6} y={y + 11} fontSize={10} fill="#10131a" fontWeight={600}>
                  {b.name}
                </text>
              </g>
            );
          })}

          {/* o‘q */}
          <line x1={20} x2={620} y1={200} y2={200} stroke="#475569" />
          {[-3000, -2000, -1000, 0, 500, 1000, 1500, 1800, 2000].map((t) => (
            <g key={`tick${t}`}>
              <line x1={x(t)} x2={x(t)} y1={196} y2={204} stroke="#475569" />
              <text x={x(t)} y={218} fontSize={9} fill="#64748b" textAnchor="middle">
                {t < 0 ? `${-t} m.a.` : t}
              </text>
            </g>
          ))}
          {EVENTS.map((e) => (
            <circle key={`ev${e.y}`} cx={x(e.y)} cy={200} r={3.5} fill={e === nearest && showEvent ? "#fbbf24" : "#cbd5e1"} />
          ))}

          {/* joriy yil */}
          <motion.g animate={{ x: x(year) }} transition={{ type: "spring", stiffness: 260, damping: 30 }}>
            <line x1={0} x2={0} y1={8} y2={204} stroke="#fff" strokeWidth={1.5} strokeDasharray="3 3" />
            <rect x={-34} y={226} width={68} height={18} rx={9} fill="#fff" />
            <text x={0} y={239} fontSize={10} textAnchor="middle" fill="#10131a" fontWeight={700}>
              {fmtYear(year)}
            </text>
          </motion.g>
        </svg>
      </div>

      <input
        type="range"
        min={STOPS[0][1]}
        max={STOPS[STOPS.length - 1][1]}
        step={0.5}
        value={x(year)}
        onChange={(e) => setYear(yearAt(Number(e.target.value)))}
        className="mt-2 w-full"
        aria-label="Yil"
        aria-valuetext={fmtYear(year)}
      />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {EVENTS.map((e) => (
          <button
            key={e.y}
            type="button"
            onClick={() => setYear(e.y)}
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] transition ${year === e.y ? "border-amber bg-amber/15 text-amber" : "border-lab-3 text-slate-400 hover:text-white"}`}
          >
            {fmtYear(e.y)}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_12rem]">
        <AnimatePresence mode="wait">
          <motion.div key={showEvent ? nearest.y : "none"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl bg-lab-2 p-4">
            {showEvent ? (
              <>
                <p className="font-mono text-xs text-amber">{fmtYear(nearest.y)}</p>
                <p className="mt-1 font-display text-lg font-bold text-white">{nearest.t}</p>
                <p className="mt-1 text-sm text-slate-300">{nearest.d}</p>
              </>
            ) : (
              <p className="text-sm text-slate-400">Shkalani suring yoki sanalardan birini bosing.</p>
            )}
          </motion.div>
        </AnimatePresence>
        <div className={`rounded-xl p-4 text-center ${readable === "no" ? "bg-rose-500/10" : "bg-neon/10"}`}>
          <p className="text-[0.65rem] tracking-wider text-slate-400 uppercase">Iyerogliflarni o‘qiy oladiganlar</p>
          <p className={`mt-1 font-display text-2xl font-bold ${readable === "no" ? "text-rose-300" : "text-neon"}`}>
            {readable === "yes" ? "Bor" : readable === "no" ? "Hech kim" : "Yana bor!"}
          </p>
          {readable === "no" && <p className="mt-1 font-mono text-xs text-slate-400">{Math.max(1, year - 394)} yildan beri</p>}
        </div>
      </div>
    </div>
  );
}
