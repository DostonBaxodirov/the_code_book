"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Ev = { y: number; date: string; t: string };

const SECRET: Ev[] = [
  { y: 1965.3, date: "1965", t: "Jeyms Ellis Cheltenxemdagi CESG bo‘limiga ishga keladi." },
  { y: 1969.5, date: "1969", t: "Ellis: kalit almashmasdan shifrlash mumkin — «maxfiy bo‘lmagan shifrlash» uchun mavjudlik teoremasi." },
  { y: 1973.75, date: "1973", t: "Klifford Koks yarim soatda tub sonlarga asoslangan qulfni topadi — RSA ning o‘zi." },
  { y: 1974.2, date: "1974", t: "Malkolm Uilyamson xatoni izlab, kalit almashuvi usulini kashf etadi." },
  { y: 1987, date: "1987", t: "Ellis ochiq kalit kashfiyoti tarixini hujjatga yozadi." },
  { y: 1997.9, date: "1997, 25-noyabr", t: "Jeyms Ellis vafot etadi — e’tirofni ko‘rmay." },
  { y: 1997.96, date: "1997, 18-dekabr", t: "Koks ma’ruzasi: GCHQ o‘z hissasini ilk bor ochiq aytadi." },
];

const PUBLIC: Ev[] = [
  { y: 1974.7, date: "1974", t: "Diffi Hellmanni topib boradi; tez orada Merkle qo‘shiladi." },
  { y: 1975.5, date: "1975", t: "Diffi: asimmetrik kalit — ochiq va yopiq kalit g‘oyasi." },
  { y: 1976.85, date: "1976", t: "Diffi va Hellman kalit almashuvi usulini ochiq maqolada e’lon qiladi." },
  { y: 1977.3, date: "1977, aprel", t: "Rivest, Shamir va Adleman RSA ni ixtiro qiladi." },
  { y: 1977.6, date: "1977, avgust", t: "Martin Gardner «Scientific American»da RSA chaqirig‘ini e’lon qiladi." },
  { y: 1994.3, date: "1994", t: "600 ko‘ngilli Gardnerning 129 xonali sonini ajratadi." },
];

const MIN = 1965;
const MAX = 1998;
const pct = (y: number) => ((y - MIN) / (MAX - MIN)) * 100;

/** Ikki yo‘l: GCHQ dagi maxfiy kashfiyotlar va ochiq ilmiy dunyo. */
export function TwoTracks() {
  const [year, setYear] = useState(1980);
  const [peek, setPeek] = useState(false);

  const declassified = year >= MAX;
  const hidden = !declassified && !peek;
  const vis = (e: Ev) => e.y < year + 1;
  const sec = SECRET.filter(vis);
  const pub = PUBLIC.filter(vis);

  return (
    <div>
      <label className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
        Yil:
        <input type="range" min={MIN} max={MAX} value={year} onChange={(e) => setYear(+e.target.value)} className="min-w-40 flex-1 accent-neon" />
        <b className="font-mono text-base text-white">{declassified ? "1997 dan keyin" : year}</b>
      </label>

      <div className="mt-4 space-y-3">
        {(
          [
            ["GCHQ (maxfiy)", SECRET, "bg-rose-400", "text-rose-300"],
            ["Ochiq ilmiy dunyo", PUBLIC, "bg-neon", "text-neon"],
          ] as const
        ).map(([label, evs, dot, txt]) => (
          <div key={label}>
            <p className={`text-[11px] ${txt}`}>{label}</p>
            <div className="relative mt-1 h-5">
              <div className="absolute top-1/2 right-0 left-0 h-px bg-lab-3" />
              <motion.div className="absolute top-1/2 left-0 h-px bg-slate-400" animate={{ width: `${pct(Math.min(year + 1, MAX))}%` }} />
              {evs.map((e) => (
                <motion.span
                  key={e.date + e.t}
                  className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${vis(e) ? dot : "bg-lab-3"}`}
                  style={{ left: `${pct(e.y)}%` }}
                  animate={{ scale: vis(e) ? 1 : 0.6 }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="relative h-4 font-mono text-[10px] text-slate-500">
          {[1965, 1970, 1975, 1980, 1985, 1990, 1995].map((y) => (
            <span key={y} className={`absolute ${y === MIN ? "" : "-translate-x-1/2"}`} style={{ left: `${pct(y)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-rose-400/30 bg-rose-500/5 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-rose-300">🔒 GCHQ, Cheltenxem</p>
            {!declassified && (
              <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <input type="checkbox" checked={peek} onChange={(e) => setPeek(e.target.checked)} className="accent-rose-400" />
                maxfiy papkaga qarash
              </label>
            )}
          </div>
          <ul className="mt-2 space-y-1.5 text-xs">
            <AnimatePresence initial={false}>
              {sec.map((e) => (
                <motion.li key={e.t} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="leading-snug">
                  <span className="font-mono text-slate-500">{e.date}: </span>
                  {hidden ? (
                    <span className="rounded-sm bg-slate-950 text-transparent select-none" aria-label="maxfiy">
                      {e.t}
                    </span>
                  ) : (
                    <span className="text-slate-200">{e.t}</span>
                  )}
                </motion.li>
              ))}
            </AnimatePresence>
            {sec.length === 0 && <li className="text-slate-500">Hali hech narsa yo‘q.</li>}
          </ul>
        </div>
        <div className="min-w-0 rounded-xl border border-neon/30 bg-neon/5 p-3">
          <p className="text-xs font-semibold text-neon">📰 Stenford va MIT</p>
          <ul className="mt-2 space-y-1.5 text-xs">
            <AnimatePresence initial={false}>
              {pub.map((e) => (
                <motion.li key={e.t} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="leading-snug">
                  <span className="font-mono text-slate-500">{e.date}: </span>
                  <span className="text-slate-200">{e.t}</span>
                </motion.li>
              ))}
            </AnimatePresence>
            {pub.length === 0 && <li className="text-slate-500">Ochiq dunyo hali kalit taqsimlash muammosini yechib bo‘lmaydi deb hisoblaydi.</li>}
          </ul>
        </div>
      </div>

      <p className="mt-3 rounded-lg bg-lab-2 p-3 text-xs leading-relaxed text-slate-400">
        {declassified
          ? "Endi hamma biladi: ochiq kalitli shifrlashning barcha asosiy g‘oyalari Cheltenxemda Stenford va MIT dan bir necha yil oldin topilgan edi."
          : `${year}-yilda jamoatchilik biladi: ochiq dunyoda ${pub.length} ta voqea. GCHQ dagi ${sec.length} ta kashfiyot haqida esa hech kim bilmaydi.`}
      </p>
    </div>
  );
}
