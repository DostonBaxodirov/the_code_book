"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET, groupDigits, mulberry32 } from "@/lib/cipher";
import { modPow } from "@/lib/rsa";

/** Bobning o‘yinchoq RSA kalitlari: N = 61 × 53. */
const N = 3233;
const E = 17;
const D = 2753;

const KEY_LEN = 6;

function sessionKey(seed: number) {
  const rnd = mulberry32(seed * 7919 + 11);
  return Array.from({ length: KEY_LEN }, () => ALPHABET[Math.floor(rnd() * 26)]).join("");
}

/** Vijener, lekin katta-kichik harflar saqlanadi (IDEA o‘rnidagi tez simmetrik shifr). */
function vig(text: string, key: string, dec = false) {
  let j = 0;
  return text.replace(/[A-Za-z]/g, (ch) => {
    const up = ch === ch.toUpperCase();
    const p = ALPHABET.indexOf(ch.toUpperCase());
    const s = ALPHABET.indexOf(key[j++ % key.length]);
    const o = ALPHABET[(p + (dec ? 26 - s : s)) % 26];
    return up ? o : o.toLowerCase();
  });
}

const STEPS = [
  { t: "Alisa xat yozadi", d: "Xat uzun bo‘lishi mumkin — butun bir maqola yoki hujjat." },
  { t: "Tasodifiy seans kaliti", d: "Dastur shu xat uchungina bir martalik qisqa simmetrik kalit o‘ylab topadi." },
  { t: "Xat tez shifr bilan yopiladi", d: "Uzun xat tez simmetrik shifr bilan shifrlanadi (PGP da — IDEA, bu yerda o‘yinchoq Vijener)." },
  { t: "Kalit RSA bilan yopiladi", d: "Faqat qisqa seans kaliti Bobning ochiq kaliti bilan sekin, lekin xavfsiz RSA orqali shifrlanadi." },
  { t: "Konvert Bobga yetib boradi", d: "Bob yopiq kaliti bilan avval seans kalitini, keyin u bilan xatni ochadi." },
];

const SIZES = [
  { id: "msg", label: "Shu xat" },
  { id: "page", label: "1 sahifa", n: 2000 },
  { id: "ten", label: "10 sahifa", n: 20000 },
  { id: "book", label: "Butun kitob", n: 400000 },
] as const;

const RSA_COST = 1000; // bitta RSA amali ≈ 1000 ta oddiy shifrlash amali (o‘quv modeli)

/** PGP ning gibrid sxemasi: xat — tez simmetrik shifr bilan, kalit — RSA bilan. */
export function HybridEnvelope() {
  const [msg, setMsg] = useState("Ertaga soat beshda kutubxona oldida uchrashamiz. Daftarni olib kel!");
  const [seed, setSeed] = useState(3);
  const [step, setStep] = useState(0);
  const [size, setSize] = useState<(typeof SIZES)[number]["id"]>("msg");

  const key = sessionKey(seed);
  const ct = vig(msg, key);
  const keyNums = [...key].map((ch) => ch.charCodeAt(0)); // ASCII, 5-bobdagidek
  const keyCt = keyNums.map((m) => modPow(m, E, N));
  const keyBack = keyCt.map((c) => modPow(c, D, N));
  const keyBackStr = keyBack.map((m) => String.fromCharCode(m)).join("");
  const plain = vig(ct, keyBackStr, true);

  const L = Math.max(1, msg.replace(/[^A-Za-z]/g, "").length);
  const sz = SIZES.find((s) => s.id === size)!;
  const len = "n" in sz ? sz.n : L;
  const onlyRsa = len * RSA_COST;
  const hybrid = KEY_LEN * RSA_COST + len;
  const ratio = onlyRsa / hybrid;

  return (
    <div>
      <ol className="flex flex-wrap gap-1.5 text-[11px]">
        {STEPS.map((s, k) => (
          <li key={s.t}>
            <button
              type="button"
              onClick={() => setStep(k)}
              className={`rounded-full border px-2.5 py-1 transition ${k === step ? "border-neon bg-neon text-lab" : k < step ? "border-neon/40 text-neon" : "border-lab-3 text-slate-400"}`}
            >
              {k + 1}. {s.t}
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-slate-300">{STEPS[step].d}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto_1fr]">
        {/* Alisa */}
        <div className="space-y-3 rounded-xl border border-amber/25 bg-amber/5 p-4">
          <p className="text-xs font-semibold tracking-wide text-amber uppercase">Alisa</p>
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value.slice(0, 220))}
            rows={3}
            disabled={step > 0}
            className="w-full resize-none rounded-lg border border-lab-3 bg-lab p-2 text-sm text-slate-100 disabled:opacity-70"
          />
          {step >= 1 && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-400">
                Seans kaliti: <b className="font-mono text-base tracking-widest text-white">{key}</b>
              </span>
              {step < 4 && (
                <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded border border-lab-3 px-2 py-0.5 text-slate-300 hover:border-neon/50">
                  boshqa kalit
                </button>
              )}
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-x-auto">
              <table className="w-full min-w-[260px] font-mono text-[11px]">
                <tbody>
                  <tr className="text-slate-500">
                    <td className="pr-2">harf</td>
                    {[...key].map((ch, k) => (
                      <td key={`h${k}`} className="px-1 text-center text-white">
                        {ch}
                      </td>
                    ))}
                  </tr>
                  <tr className="text-slate-500">
                    <td className="pr-2">ASCII</td>
                    {keyNums.map((m, k) => (
                      <td key={`m${k}`} className="px-1 text-center text-slate-300">
                        {m}
                      </td>
                    ))}
                  </tr>
                  <tr className="text-slate-500">
                    <td className="pr-2">
                      m<sup>17</sup> mod 3233
                    </td>
                    {keyCt.map((c, k) => (
                      <td key={`c${k}`} className="px-1 text-center text-neon">
                        {c}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </motion.div>
          )}
        </div>

        {/* konvert */}
        <div className="flex items-center justify-center">
          <motion.div
            animate={{ x: step >= 4 ? 18 : 0, scale: step >= 2 ? 1 : 0.9, opacity: step >= 2 ? 1 : 0.35 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="w-40 rounded-lg border border-slate-500 bg-lab-2 p-2 text-[10px]"
          >
            <div className="rounded border border-amber/50 bg-amber/10 p-1.5 text-amber">
              <p className="font-semibold">xat · tez shifr</p>
              <p className="mt-0.5 font-mono break-all text-amber/80">{step >= 2 ? ct.slice(0, 40) + (ct.length > 40 ? "…" : "") : "…"}</p>
            </div>
            <div className="mt-1.5 rounded border border-neon/50 bg-neon/10 p-1.5 text-neon">
              <p className="font-semibold">kalit · RSA</p>
              <p className="mt-0.5 font-mono text-neon/80">{step >= 3 ? keyCt.join(" ") : "…"}</p>
            </div>
          </motion.div>
        </div>

        {/* Bob */}
        <div className="space-y-3 rounded-xl border border-neon/25 bg-neon/5 p-4">
          <p className="text-xs font-semibold tracking-wide text-neon uppercase">Bob</p>
          <p className="text-xs text-slate-400">
            Ochiq kalit: <b className="font-mono text-slate-200">N = 3233, e = 17</b>
            <br />
            Yopiq kalit: <b className="font-mono text-slate-200">d = 2753</b> <span className="text-slate-500">(faqat Bobda)</span>
          </p>
          <AnimatePresence>
            {step >= 4 && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-2 text-xs">
                <p className="text-slate-400">
                  c<sup>2753</sup> mod 3233 → <span className="font-mono text-white">{keyBack.join(" ")}</span> →{" "}
                  <b className="font-mono tracking-widest text-neon">{keyBackStr}</b>
                </p>
                <p className="rounded-lg border border-neon/30 bg-lab p-2 text-sm text-slate-100">{plain}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {step < 4 && <p className="text-xs text-slate-500">Konvertni kutmoqda…</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <LabButton onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step >= 4}>
          Keyingi qadam →
        </LabButton>
        <LabButton variant="ghost" onClick={() => setStep(0)}>
          Boshidan
        </LabButton>
      </div>

      {step >= 2 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-200">
          <b>Eva</b> konvertning ikkala bo‘lmasini ham ko‘radi, N = 3233 va e = 17 ni ham biladi. Lekin d ni topish uchun 3233 ni ko‘paytuvchilarga ajratishi kerak.
          Bu yerda bu oson (61 × 53), haqiqiy PGP da esa N yuzlab xonali son.
        </motion.p>
      )}

      <div className="mt-6 rounded-xl border border-lab-3 p-4">
        <p className="text-sm font-semibold text-slate-200">Nega bunchalik murakkab? Tezlik poygasi</p>
        <div className="mt-2 inline-flex flex-wrap rounded-lg border border-lab-3 p-0.5 text-xs">
          {SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSize(s.id)}
              className={`rounded-md px-3 py-1.5 transition ${size === s.id ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mt-3 space-y-2 text-xs">
          <RaceBar label={`Hammasi RSA bilan: ${groupDigits(len)} ta RSA amali`} frac={1} tone="bg-rose-400" value={`${groupDigits(onlyRsa)} birlik`} />
          <RaceBar label={`Gibrid (PGP): ${KEY_LEN} ta RSA + ${groupDigits(len)} ta tez amal`} frac={hybrid / onlyRsa} tone="bg-neon" value={`${groupDigits(hybrid)} birlik`} />
        </div>
        <p className="mt-3 text-xs text-slate-400">
          Gibrid usul taxminan <b className="font-mono text-base text-neon">{ratio < 10 ? ratio.toFixed(1).replace(".", ",") : groupDigits(Math.round(ratio))}</b> marta
          tezroq. Hisob soddalashtirilgan: bitta RSA amali ming marta qimmat deb olingan. Xat qancha uzun bo‘lsa, yutuq shuncha katta.
        </p>
      </div>
    </div>
  );
}

function RaceBar({ label, frac, tone, value }: { label: string; frac: number; tone: string; value: string }) {
  return (
    <div>
      <div className="flex flex-wrap justify-between gap-x-2 text-slate-400">
        <span>{label}</span>
        <span className="font-mono text-slate-200">{value}</span>
      </div>
      <div className="mt-1 h-2.5 rounded bg-lab-3">
        <motion.div className={`h-2.5 rounded ${tone}`} initial={{ width: 0 }} animate={{ width: `${Math.max(0.8, frac * 100)}%` }} transition={{ duration: 0.8 }} />
      </div>
    </div>
  );
}
