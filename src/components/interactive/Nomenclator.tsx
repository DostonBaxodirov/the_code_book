"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { mulberry32 } from "@/lib/cipher";

// Illyustrativ belgilar (asl nomenklator belgilari boshqacha bo‘lgan)
const LETTERS: Record<string, string> = {
  a: "○", b: "‡", c: "∆", d: "∂", e: "∞", f: "§", g: "Ω", h: "¶", i: "◊", k: "Φ",
  l: "λ", m: "∑", n: "Ψ", o: "θ", p: "∫", q: "√", r: "ξ", s: "≈", t: "†", u: "∇",
  x: "±", y: "÷", z: "≠",
};
// j, v, w alohida belgiga ega emas (o‘sha davr yozuvidagidek)
const MERGE: Record<string, string> = { j: "i", v: "u", w: "u" };
const CODES: Record<string, string> = {
  va: "∧",
  bilan: "∨",
  uchun: "⊥",
  qirolicha: "♕",
  maktub: "⊓",
  yuboring: "⇑",
  ism: "⊞",
  tez: "⇝",
};
const NULLS = ["⊕", "⊗", "⊙", "⊘"];
const DOUBLE = "∴";

type Tok = { s: string; kind: "letter" | "code" | "null" | "double" | "space"; meaning: string };

function encode(text: string): Tok[] {
  const rnd = mulberry32(1586);
  const out: Tok[] = [];
  const words = text
    .toLowerCase()
    .replace(/[‘’'`]/g, "")
    .split(/\s+/)
    .filter(Boolean);
  words.forEach((raw, wi) => {
    const w = raw.replace(/[^a-z]/g, "");
    if (!w) return;
    if (CODES[w]) {
      out.push({ s: CODES[w], kind: "code", meaning: `kod so‘z: «${w}»` });
    } else {
      let prev = "";
      for (const ch0 of w) {
        const ch = MERGE[ch0] ?? ch0;
        if (ch === prev) {
          out.push({ s: DOUBLE, kind: "double", meaning: "oldingi harf takrorlanadi" });
          prev = "";
          continue;
        }
        out.push({ s: LETTERS[ch], kind: "letter", meaning: `harf: ${ch}` });
        prev = ch;
        if (rnd() < 0.12) out.push({ s: NULLS[Math.floor(rnd() * 4)], kind: "null", meaning: "null — e’tibor bermang" });
      }
    }
    if (wi < words.length - 1) out.push({ s: " ", kind: "space", meaning: "" });
  });
  return out;
}

/** Nomenklator: shifr alifbosi + kichik kodlar ro‘yxati + nullar + "takror" belgisi. */
export function Nomenclator() {
  const [text, setText] = useState("Tez maktub yuboring va qirolicha bilan uchrashing");
  const [tip, setTip] = useState<string>("");
  const toks = useMemo(() => encode(text), [text]);

  const hoverColor: Record<Tok["kind"], string> = {
    code: "hover:text-neon",
    null: "hover:text-rose-400",
    double: "hover:text-sky-300",
    letter: "hover:text-amber-100",
    space: "",
  };

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Shifr alifbosi (23 belgi)</p>
          <div className="mt-2 grid grid-cols-8 gap-1 font-mono text-sm">
            {Object.entries(LETTERS).map(([l, s]) => (
              <span key={l} className="flex flex-col items-center rounded bg-lab px-1 py-1">
                <span className="text-slate-500">{l}</span>
                <span className="text-lg text-amber-100">{s}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Kod so‘zlar</p>
          <div className="mt-2 grid grid-cols-2 gap-1 text-sm">
            {Object.entries(CODES).map(([w, s]) => (
              <span key={w} className="flex justify-between rounded bg-lab px-2 py-1">
                <span className="text-slate-300">{w}</span>
                <span className="font-mono text-lg text-neon">{s}</span>
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Nullar: <span className="font-mono text-rose-400">{NULLS.join(" ")}</span> · Takror belgisi:{" "}
            <span className="font-mono text-sky-300">{DOUBLE}</span>
          </p>
        </div>
      </div>

      <label className="mt-5 block text-sm text-slate-400">
        Maxfiy maktub matni:
        <input
          value={text}
          maxLength={80}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
        />
      </label>

      <div className="mt-4 rounded-xl border border-[#c9b48a] bg-[#efe3c6] p-5 shadow-inner">
        <p className="flex flex-wrap gap-x-0.5 gap-y-2 font-mono text-2xl leading-none text-[#3a2614]">
          {toks.map((t, i) =>
            t.kind === "space" ? (
              <span key={i} className="w-4" />
            ) : (
              <motion.span
                key={`${i}-${t.s}`}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.015, 0.6) }}
                onMouseEnter={() => setTip(t.meaning)}
                onMouseLeave={() => setTip("")}
                className={`cursor-help rounded px-0.5 hover:bg-[#3a2614] ${hoverColor[t.kind]}`}
              >
                {t.s}
              </motion.span>
            ),
          )}
        </p>
      </div>
      <p className="mt-2 min-h-5 text-sm text-neon">{tip || <span className="text-slate-500">Belgi ustiga boring — uning ma’nosi shu yerda chiqadi.</span>}</p>
    </div>
  );
}
