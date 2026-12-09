"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CartoucheView } from "@/components/interactive/CartoucheView";
import { LabButton } from "@/components/ui/Lab";
import { BERENIKA, PTOLEMY, SIGNS, type Cartouche, type SignId } from "@/lib/hieroglyphs";

type Grade = "exact" | "partial" | "wrong";
type Row = { signs: SignId[]; young: string; real: string; grade: Grade };

const TABLES: { key: string; title: string; where: string; c: Cartouche; rows: Row[] }[] = [
  {
    key: "ptolemy",
    title: "Ptolemey",
    where: "Rozetta toshi",
    c: PTOLEMY,
    rows: [
      { signs: ["stool"], young: "p", real: "p", grade: "exact" },
      { signs: ["bread"], young: "t", real: "t", grade: "exact" },
      { signs: ["lasso"], young: "ahamiyatsiz", real: "o", grade: "wrong" },
      { signs: ["lion"], young: "lo yoki ole", real: "l", grade: "partial" },
      { signs: ["m"], young: "ma yoki m", real: "m", grade: "partial" },
      { signs: ["reeds"], young: "i", real: "i yoki y", grade: "exact" },
      { signs: ["cloth"], young: "osh yoki os", real: "s", grade: "partial" },
    ],
  },
  {
    key: "berenika",
    title: "Berenika",
    where: "Karnak ibodatxonasi",
    c: BERENIKA,
    rows: [
      { signs: ["leg"], young: "bir", real: "b", grade: "partial" },
      { signs: ["mouth"], young: "e", real: "r", grade: "wrong" },
      { signs: ["water"], young: "n", real: "n", grade: "exact" },
      { signs: ["reed"], young: "i", real: "i", grade: "exact" },
      { signs: ["basket"], young: "ahamiyatsiz", real: "k", grade: "wrong" },
      { signs: ["vulture"], young: "ke yoki ken", real: "a", grade: "wrong" },
      { signs: ["bread", "egg"], young: "ayollik qo‘shimchasi", real: "ayollik qo‘shimchasi", grade: "exact" },
    ],
  },
];

const GRADE: Record<Grade, { label: string; cls: string; tone: string }> = {
  exact: { label: "to‘g‘ri", cls: "bg-neon/15 text-neon", tone: "text-neon" },
  partial: { label: "qisman", cls: "bg-amber/15 text-amber", tone: "text-amber" },
  wrong: { label: "xato", cls: "bg-rose-500/15 text-rose-300", tone: "text-rose-300" },
};

/** Tomas Yangning taxminlari va haqiqiy tovush qiymatlari. */
export function YoungTable() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const t = TABLES[tab];

  const key = (r: number) => `${t.key}-${r}`;
  const rowOfSign: number[] = t.rows.flatMap((r, ri) => r.signs.map(() => ri));
  const allOpen = t.rows.every((_, r) => open[key(r)]);

  const all = TABLES.flatMap((tb) => tb.rows.map((r, ri) => ({ ...r, k: `${tb.key}-${ri}` })));
  const opened = all.filter((r) => open[r.k]);
  const count = (g: Grade) => opened.filter((r) => r.grade === g).length;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TABLES.map((tb, i) => (
          <button
            key={tb.key}
            type="button"
            onClick={() => setTab(i)}
            className={`rounded-full border px-3 py-1 text-sm transition ${tab === i ? "border-neon bg-neon/15 text-neon" : "border-lab-3 text-slate-400 hover:text-white"}`}
          >
            {tb.title} <span className="text-xs text-slate-500">· {tb.where}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <CartoucheView
          c={t.c}
          tone={(i) => {
            const r = rowOfSign[i];
            return open[key(r)] ? GRADE[t.rows[r].grade].tone : undefined;
          }}
          onSign={(i) => setOpen((o) => ({ ...o, [key(rowOfSign[i])]: true }))}
        />
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[26rem] text-sm">
          <thead>
            <tr className="text-left text-xs tracking-wider text-slate-500 uppercase">
              <th className="py-2 pr-2 font-medium">Belgi</th>
              <th className="py-2 pr-2 font-medium">Yangning taxmini</th>
              <th className="py-2 pr-2 font-medium">Haqiqiy tovush</th>
              <th className="py-2 font-medium">Baho</th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, ri) => {
              const isOpen = open[key(ri)];
              return (
                <tr key={key(ri)} className="cursor-pointer border-t border-lab-3 hover:bg-white/5" onClick={() => setOpen((o) => ({ ...o, [key(ri)]: true }))}>
                  <td className="py-2 pr-2">
                    <span className="font-hiero text-2xl text-slate-100">{r.signs.map((s) => SIGNS[s].g).join("")}</span>
                    <span className="ml-2 text-xs text-slate-500">{r.signs.map((s) => SIGNS[s].pic).join(" + ")}</span>
                  </td>
                  <td className="py-2 pr-2 font-mono text-slate-200">{r.young}</td>
                  <td className="py-2 pr-2 font-mono">
                    <AnimatePresence mode="wait">
                      {isOpen ? (
                        <motion.span key="v" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-white">
                          {r.real}
                        </motion.span>
                      ) : (
                        <motion.span key="q" className="text-slate-600">
                          ?
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </td>
                  <td className="py-2">{isOpen && <span className={`rounded-full px-2 py-0.5 text-xs ${GRADE[r.grade].cls}`}>{GRADE[r.grade].label}</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <LabButton onClick={() => setOpen((o) => ({ ...o, ...Object.fromEntries(t.rows.map((_, r) => [key(r), true])) }))} disabled={allOpen}>
          Haqiqiy qiymatlarni ochish
        </LabButton>
        <p className="font-mono text-xs text-slate-400">
          ochildi {opened.length}/{all.length}: <span className="text-neon">to‘g‘ri {count("exact")}</span> · <span className="text-amber">qisman {count("partial")}</span> ·{" "}
          <span className="text-rose-300">xato {count("wrong")}</span>
        </p>
      </div>
      {opened.length === all.length && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg bg-lab-2 p-3 text-sm text-slate-300">
          Bir necha belgidan iborat ikki ism bo‘yicha bunday natija — ajoyib boshlanish. Ikkala kartushda ham qamish belgisi «i» chiqqani Yangga to‘g‘ri yo‘lda
          ekanini aytishi mumkin edi. Ammo u shu yerda to‘xtadi.
        </motion.p>
      )}
      <p className="mt-2 text-xs text-slate-500">Belgini yoki jadval qatorini bosib, haqiqiy qiymatni oching.</p>
    </div>
  );
}
