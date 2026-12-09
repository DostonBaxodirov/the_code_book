"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET } from "@/lib/cipher";
import { ascii7 } from "@/lib/rsa";

const PRESETS = [
  { m: "HELLO", k: "DAVID", note: "kitobdagi misol" },
  { m: "SALOM", k: "ALISA", note: "" },
  { m: "TOSHKENT", k: "BOB", note: "kalit qisqa — takrorlanadi" },
];

const clean = (s: string) => s.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 10);
const xor = (a: string, b: string) => [...a].map((x, i) => (x === b[i] ? "0" : "1")).join("");

/** ASCII va XOR: harflarni bitlarga aylantirib, kalit bilan «qo‘shish». */
export function BinaryXor() {
  const [msg, setMsg] = useState("HELLO");
  const [key, setKey] = useState("DAVID");
  const [decrypt, setDecrypt] = useState(false);
  const [hover, setHover] = useState<{ i: number; b: number } | null>(null);
  const [table, setTable] = useState(false);

  const m = clean(msg);
  const k = clean(key) || "A";
  const cols = [...m].map((ch, i) => {
    const kc = k[i % k.length];
    const mb = ascii7(ch);
    const kb = ascii7(kc);
    const cb = xor(mb, kb);
    return { ch, kc, mb, kb, cb };
  });

  const top = decrypt ? "cb" : "mb";
  const bottom = decrypt ? "mb" : "cb";
  const fullTop = cols.map((c) => c[top]).join("");
  const fullKey = cols.map((c) => c.kb).join("");
  const fullBottom = cols.map((c) => c[bottom]).join("");

  const hb = hover ? { a: cols[hover.i][top][hover.b], k: cols[hover.i].kb[hover.b], r: cols[hover.i][bottom][hover.b] } : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.m}
            type="button"
            onClick={() => {
              setMsg(p.m);
              setKey(p.k);
            }}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${m === p.m && clean(key) === p.k ? "border-neon bg-neon/10 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {p.m} ⊕ {p.k}
            {p.note && <span className="ml-1.5 font-sans text-slate-500">· {p.note}</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs text-slate-400">
          Xabar (A–Z, 10 tagacha harf)
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="mt-1 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-base tracking-widest text-white uppercase outline-none focus:border-neon"
          />
        </label>
        <label className="block text-xs text-slate-400">
          Kalit
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="mt-1 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-base tracking-widest text-amber uppercase outline-none focus:border-amber"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-lab-3 p-0.5 text-xs">
          <button type="button" onClick={() => setDecrypt(false)} className={`rounded-md px-3 py-1.5 transition ${!decrypt ? "bg-neon text-lab" : "text-slate-300"}`}>
            Shifrlash: xabar ⊕ kalit
          </button>
          <button type="button" onClick={() => setDecrypt(true)} className={`rounded-md px-3 py-1.5 transition ${decrypt ? "bg-neon text-lab" : "text-slate-300"}`}>
            Ochish: shifrmatn ⊕ kalit
          </button>
        </div>
        <LabButton variant="ghost" onClick={() => setTable((t) => !t)}>
          {table ? "ASCII jadvalini yopish" : "ASCII jadvali"}
        </LabButton>
      </div>

      <AnimatePresence>
        {table && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-0.5 rounded-lg border border-lab-3 bg-lab-2/60 p-3 font-mono text-[11px] text-slate-300 sm:grid-cols-4">
              {ALPHABET.split("").map((ch) => (
                <span key={ch}>
                  <b className="text-white">{ch}</b> {ascii7(ch)}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {cols.length === 0 ? (
        <p className="mt-5 text-sm text-slate-400">Xabarga kamida bitta lotin harfi yozing.</p>
      ) : (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {cols.map((c, i) => (
            <div key={`col${i}`} className="rounded-lg border border-lab-3 bg-lab-2 p-2 font-mono text-xs">
              <div className="mb-1 flex justify-between text-[11px]">
                <span className={decrypt ? "text-slate-500" : "text-white"}>{decrypt ? "?" : c.ch}</span>
                <span className="text-amber">{c.kc}</span>
              </div>
              {(["top", "key", "bottom"] as const).map((row) => {
                const bits = row === "top" ? c[top] : row === "key" ? c.kb : c[bottom];
                const color = row === "key" ? "text-amber" : row === "bottom" ? "text-neon" : "text-slate-200";
                return (
                  <div key={row} className={`flex ${row === "bottom" ? "mt-1 border-t border-lab-3 pt-1" : ""}`}>
                    {[...bits].map((b, j) => (
                      <motion.span
                        key={row === "bottom" ? `${bits}-${j}` : j}
                        initial={row === "bottom" ? { opacity: 0, y: -4 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: j * 0.03 }}
                        onMouseEnter={() => setHover({ i, b: j })}
                        onMouseLeave={() => setHover(null)}
                        className={`w-[1.05ch] cursor-default text-center ${color} ${hover && hover.i === i && hover.b === j ? "rounded bg-white/15" : ""}`}
                      >
                        {b}
                      </motion.span>
                    ))}
                  </div>
                );
              })}
              <div className="mt-1 text-right text-[11px] text-neon">{decrypt ? c.ch : parseInt(c.cb, 2)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <div className="min-w-0 space-y-1 overflow-x-auto rounded-lg bg-[#0b0e14] p-3 font-mono text-[11px] leading-relaxed">
          <p className="whitespace-nowrap">
            <span className="inline-block w-24 text-slate-500">{decrypt ? "shifrmatn" : "xabar"}</span>
            <span className="text-slate-200">{fullTop}</span>
          </p>
          <p className="whitespace-nowrap">
            <span className="inline-block w-24 text-slate-500">kalit</span>
            <span className="text-amber">{fullKey}</span>
          </p>
          <p className="whitespace-nowrap">
            <span className="inline-block w-24 text-slate-500">{decrypt ? "xabar" : "shifrmatn"}</span>
            <span className="text-neon">{fullBottom}</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-lg border border-lab-3 p-2 font-mono text-[11px] text-slate-300">
          {[
            ["0", "0"],
            ["1", "1"],
            ["0", "1"],
            ["1", "0"],
          ].map(([a, b]) => {
            const active = hb && hb.a === a && hb.k === b;
            return (
              <span key={a + b} className={`rounded px-1.5 py-0.5 transition ${active ? "bg-neon/20 text-neon" : ""}`}>
                {a}⊕{b}={a === b ? 0 : 1}
              </span>
            );
          })}
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-400">
        Qoida: bitlar bir xil bo‘lsa — 0, har xil bo‘lsa — 1. Shifrmatnga o‘sha kalitni yana bir marta «qo‘shsangiz», xabar qaytib chiqadi: {m.length * 7} bit shifrmatn
        qayta {m || "…"} bo‘ladi.
      </p>
    </div>
  );
}
