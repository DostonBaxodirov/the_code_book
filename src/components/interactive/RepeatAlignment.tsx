"use client";

import { useState } from "react";
import { ALPHABET, keyLetters, onlyLetters } from "@/lib/cipher";

const PALETTE = ["text-neon", "text-amber", "text-sky-300", "text-fuchsia-300", "text-lime-300", "text-orange-300"];
const BG = ["bg-neon/15", "bg-amber/15", "bg-sky-300/15", "bg-fuchsia-300/15", "bg-lime-300/15", "bg-orange-300/15"];

/** Bir xil so‘z kalitga nisbatan bir xil joyga tushsa — shifrmatnda ham bir xil ko‘rinadi. */
export function RepeatAlignment() {
  const [msg, setMsg] = useState("Ota bilan ona choy ichdi, bola bilan buvi non yedi, qiz bilan opa olma terdi");
  const [key, setKey] = useState("OLMA");
  const [word, setWord] = useState("bilan");

  const k = keyLetters(key).slice(0, 10) || "A";
  const P = onlyLetters(msg).slice(0, 120);
  const W = onlyLetters(word).slice(0, 10);
  const C = P.split("")
    .map((ch, i) => ALPHABET[(ALPHABET.indexOf(ch) + ALPHABET.indexOf(k[i % k.length])) % 26])
    .join("");

  const occ: number[] = [];
  if (W) for (let i = P.indexOf(W); i >= 0; i = P.indexOf(W, i + 1)) occ.push(i);
  const info = occ.map((p) => ({ p, phase: p % k.length, enc: C.slice(p, p + W.length) }));
  const phases = [...new Set(info.map((x) => x.phase))];
  const colorOf = (phase: number) => phases.indexOf(phase) % PALETTE.length;
  const inWord = (i: number) => info.find((x) => i >= x.p && i < x.p + W.length);

  const pairs: { a: number; b: number; d: number }[] = [];
  info.forEach((x, ai) =>
    info.slice(ai + 1).forEach((y) => {
      if (x.enc === y.enc) pairs.push({ a: x.p, b: y.p, d: y.p - x.p });
    }),
  );

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <label className="block text-sm text-slate-400">
          Ochiq matn:
          <input value={msg} maxLength={140} onChange={(e) => setMsg(e.target.value)} className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60" />
        </label>
        <label className="block text-sm text-slate-400">
          Kalit:
          <input value={key} maxLength={10} onChange={(e) => setKey(e.target.value)} className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-widest text-amber uppercase outline-none focus:border-neon/60" />
        </label>
        <label className="block text-sm text-slate-400">
          Kuzatiladigan so‘z:
          <input value={word} maxLength={10} onChange={(e) => setWord(e.target.value)} className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60" />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-y-3 rounded-xl bg-lab-2 p-3 font-mono text-sm">
        {P.split("").map((ch, i) => {
          const w = inWord(i);
          const c = w ? colorOf(w.phase) : -1;
          return (
            <span key={i} className={`flex w-[1.35rem] flex-col items-center ${w ? `${BG[c]} ${i === w.p ? "rounded-l" : ""} ${i === w.p + W.length - 1 ? "rounded-r" : ""}` : ""}`}>
              <span className="text-[0.65rem] text-amber/60">{k[i % k.length]}</span>
              <span className={w ? "text-white" : "text-slate-400"}>{ch.toLowerCase()}</span>
              <span className={`font-bold ${w ? PALETTE[c] : "text-slate-600"}`}>{C[i]}</span>
            </span>
          );
        })}
      </div>

      <div className="mt-4 space-y-1.5 text-sm text-slate-300">
        {info.length === 0 && <p className="text-slate-500">Bu so‘z matnda uchramadi.</p>}
        {info.map((x, n) => (
          <p key={x.p}>
            {n + 1}-«{W.toLowerCase()}» → <b className={`font-mono ${PALETTE[colorOf(x.phase)]}`}>{x.enc}</b>{" "}
            <span className="text-slate-500">(kalitning {x.phase + 1}-harfidan boshlab shifrlangan)</span>
          </p>
        ))}
        {pairs.map((p) =>
          p.d % k.length === 0 ? (
            <p key={`${p.a}-${p.b}`} className="text-neon">
              ✓ Takror! Oradagi masofa {p.d} harf = {k.length} × {p.d / k.length}. Kalit aynan {p.d / k.length} marta
              to‘liq aylanib, so‘zga yana o‘sha joyidan tushdi.
            </p>
          ) : (
            <p key={`${p.a}-${p.b}`} className="text-amber">
              Takror bor, lekin masofa ({p.d}) {k.length} ga bo‘linmaydi — bu kalitdagi bir xil harflar tufayli tasodif.
            </p>
          ),
        )}
        {info.length > 1 && pairs.length === 0 && (
          <p className="text-slate-500">
            Hozircha takror yo‘q: so‘zlar orasidagi masofa {k.length} ga bo‘linmayapti. Matn uzunroq bo‘lsa, takror
            albatta paydo bo‘ladi.
          </p>
        )}
      </div>
    </div>
  );
}
