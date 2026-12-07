"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { mulberry32 } from "@/lib/cipher";
import { AZ, BOOK_DAY_KEY, cycles, enigmaText } from "@/lib/enigma";

const rnd = mulberry32(1932);
const KEYS = Array.from({ length: 120 }, () => AZ[Math.floor(rnd() * 26)] + AZ[Math.floor(rnd() * 26)] + AZ[Math.floor(rnd() * 26)]);

const PLUGS = [
  { label: "Bugungi plata", plugs: BOOK_DAY_KEY.plugs },
  { label: "Bitta kabel o‘zgardi (O/Y → S/G)", plugs: ["AL", "PR", "TD", "BW", "KF", "SG"] },
  { label: "Butunlay boshqa plata", plugs: ["QE", "NM", "VX", "HU", "JC", "ZI"] },
  { label: "Platasiz", plugs: [] as string[] },
];

const PAIRS = ["1- va 4-harf", "2- va 5-harf", "3- va 6-harf"];
const COLORS = ["text-neon", "text-amber", "text-sky-300", "text-fuchsia-300", "text-lime-300", "text-orange-300", "text-rose-300", "text-violet-300"];
const BGS = ["bg-neon/15", "bg-amber/15", "bg-sky-300/15", "bg-fuchsia-300/15", "bg-lime-300/15", "bg-orange-300/15", "bg-rose-300/15", "bg-violet-300/15"];

function relations(ind: string[], count: number) {
  return [0, 1, 2].map((p) => {
    const m = new Array<number>(26).fill(-1);
    for (const x of ind.slice(0, count)) m[AZ.indexOf(x[p])] = AZ.indexOf(x[p + 3]);
    return m;
  });
}

const lengths = (m: number[]) =>
  cycles(m)
    .map((c) => c.length)
    .sort((a, b) => b - a);

/** Bugungi plata bilan to‘liq jadvallardagi zanjir uzunliklari (solishtirish uchun). */
const REF_LENGTHS = relations(
  KEYS.map((k) => enigmaText(BOOK_DAY_KEY.order, BOOK_DAY_KEY.pos, BOOK_DAY_KEY.plugs, k + k).out),
  KEYS.length,
).map(lengths);

/** Reyevski usuli: ushlangan xabar kalitlaridan munosabatlar jadvali va zanjirlar. */
export function RejewskiChains() {
  const [plugIdx, setPlugIdx] = useState(0);
  const [count, setCount] = useState(4);
  const [pair, setPair] = useState(0);

  const ind = useMemo(
    () => KEYS.map((k) => enigmaText(BOOK_DAY_KEY.order, BOOK_DAY_KEY.pos, PLUGS[plugIdx].plugs, k + k).out),
    [plugIdx],
  );
  const rel = relations(ind, count);
  const m = rel[pair];
  const known = m.filter((x) => x >= 0).length;
  const complete = rel.every((r) => r.every((x) => x >= 0));
  const pairComplete = known === 26;
  const chains = pairComplete ? cycles(m) : [];
  const chainOf = new Array<number>(26).fill(-1);
  chains.forEach((c, ci) => c.forEach((x) => (chainOf[x] = ci)));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-slate-400">Ushlangan xabarlar: <b className="font-mono text-white">{count}</b></span>
        <LabButton variant="ghost" onClick={() => setCount((c) => Math.min(KEYS.length, c + 1))} disabled={count >= KEYS.length}>
          +1
        </LabButton>
        <LabButton variant="ghost" onClick={() => setCount((c) => Math.min(KEYS.length, c + 10))} disabled={count >= KEYS.length}>
          +10
        </LabButton>
        <LabButton onClick={() => setCount(KEYS.length)} disabled={count >= KEYS.length}>
          Kun oxirigacha
        </LabButton>
        <LabButton variant="ghost" onClick={() => setCount(4)}>
          Qayta
        </LabButton>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[11rem_1fr]">
        <div className="no-scrollbar max-h-64 min-w-0 overflow-y-auto rounded-xl bg-lab-2 p-3">
          <p className="mb-2 text-[0.65rem] tracking-wider text-slate-500 uppercase">Xabar boshlari</p>
          <AnimatePresence initial={false}>
            {ind.slice(0, count).map((x, i) => (
              <motion.p key={`${plugIdx}-${i}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="font-mono text-sm tracking-[0.2em] text-slate-400">
                <span className="mr-2 text-[0.6rem] tracking-normal text-slate-600">{String(i + 1).padStart(3, "0")}</span>
                {x.split("").map((c, j) => (
                  <span key={j} className={j === pair || j === pair + 3 ? "font-bold text-amber" : ""}>
                    {c}
                  </span>
                ))}
              </motion.p>
            ))}
          </AnimatePresence>
        </div>

        <div className="min-w-0">
          <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
            {PAIRS.map((p, i) => (
              <button key={p} type="button" onClick={() => setPair(i)} className={`flex-1 rounded-md px-2 py-1.5 transition ${pair === i ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
                {p}
              </button>
            ))}
          </div>

          <div className="no-scrollbar mt-3 overflow-x-auto">
            <div className="grid w-max grid-cols-[4.5rem_repeat(26,1.4rem)] gap-y-1 font-mono text-sm">
              <span className="pr-2 text-right text-[0.65rem] text-slate-500">{pair + 1}-harf</span>
              {AZ.split("").map((ch, i) => (
                <span key={ch} className={`text-center ${chainOf[i] >= 0 ? COLORS[chainOf[i] % COLORS.length] : "text-slate-300"}`}>
                  {ch}
                </span>
              ))}
              <span className="pr-2 text-right text-[0.65rem] text-slate-500">{pair + 4}-harf</span>
              {m.map((v, i) => (
                <motion.span
                  key={`${i}-${v}-${plugIdx}`}
                  initial={v >= 0 ? { scale: 1.6, opacity: 0 } : false}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`rounded text-center ${v < 0 ? "text-slate-700" : chainOf[i] >= 0 ? `${COLORS[chainOf[i] % COLORS.length]} ${BGS[chainOf[i] % BGS.length]} font-bold` : "font-bold text-white"}`}
                >
                  {v < 0 ? "·" : AZ[v]}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-lab-3">
            <motion.div className="h-full bg-neon" animate={{ width: `${(known / 26) * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            26 harfdan {known} tasining jufti ma’lum.{!pairComplete && " Jadval to‘lishi uchun yana xabar kerak."}
          </p>

          {pairComplete && (
            <div className="mt-4 space-y-1.5">
              {chains.map((c, ci) => (
                <motion.div key={`${plugIdx}-${pair}-${ci}`} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: ci * 0.12 }} className="flex flex-wrap items-center gap-1 font-mono text-sm">
                  {[...c, c[0]].map((x, j) => (
                    <span key={j} className="flex items-center gap-1">
                      <span className={`rounded px-1 ${BGS[ci % BGS.length]} ${COLORS[ci % COLORS.length]}`}>{AZ[x]}</span>
                      {j < c.length && <span className="text-slate-600">→</span>}
                    </span>
                  ))}
                  <span className="ml-2 rounded-full bg-lab-3 px-2 py-0.5 text-xs text-slate-300">{c.length} bo‘g‘in</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-lab-3 p-4">
        <p className="text-sm font-semibold text-white">Reyevskining kashfiyoti: platani o‘zgartirib ko‘ring</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PLUGS.map((p, i) => (
            <button key={p.label} type="button" onClick={() => setPlugIdx(i)} className={`rounded-lg border px-3 py-1.5 text-xs transition ${plugIdx === i ? "border-amber bg-amber/15 text-amber" : "border-lab-3 bg-lab-2 text-slate-300 hover:text-white"}`}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="mt-2 font-mono text-xs text-slate-500">{PLUGS[plugIdx].plugs.map((p) => `${p[0]}/${p[1]}`).join(" ") || "kabelsiz"}</p>
        {complete ? (
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            {rel.map((r, i) => {
              const L = lengths(r);
              const same = L.join(",") === REF_LENGTHS[i].join(",");
              return (
                <div key={i} className="rounded-lg bg-lab-2 p-3">
                  <p className="text-xs text-slate-500">{PAIRS[i]}</p>
                  <p className="mt-1 font-mono text-white">{L.join(" · ")}</p>
                  <p className={`mt-1 text-xs ${same ? "text-neon" : "text-rose-300"}`}>{same ? "✓ uzunliklar o‘zgarmadi" : "farq bor"}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-3 text-xs text-slate-400">Avval «Kun oxirigacha» tugmasini bosib, uchala jadvalni ham to‘ldiring.</p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Plata o‘zgarsa, zanjirlardagi <b className="text-white">harflar</b> almashadi, lekin zanjirlar <b className="text-white">soni va uzunligi</b> bir xil qoladi. Ular faqat rotorlarning tartibi va holatiga bog‘liq. E’tibor bering: haqiqiy Enigmada bir xil uzunlikdagi zanjirlar doim juft-juft chiqadi.
        </p>
      </div>
    </div>
  );
}
