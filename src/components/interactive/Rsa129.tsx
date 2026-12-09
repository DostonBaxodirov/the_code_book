"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits, mulberry32 } from "@/lib/cipher";
import { modInverseBig, modPowBig } from "@/lib/rsa";

// Martin Gardner, Scientific American, 1977-yil avgust (RSA-129).
const N_STR = "114381625757888867669235779976146612010218296721242362562561842935706935245733897830597123563958705058989075147599290026879543541";
const E_STR = "9007";
const C_STR = "96869613754622061477140922254355882905759991124574319874695120930816298225145708356931476622883989628013391990551829945157815154";
// 1994-yil 26-aprelda e’lon qilingan ko‘paytuvchilar
const P_STR = "32769132993266709549961988190834461413177642967992942539798288533";
const Q_STR = "3490529510847650949147849619903898133417764638493387843990820577";

const COUNTRIES = [
  { name: "AQSh", cls: "bg-sky-400" },
  { name: "Britaniya", cls: "bg-rose-400" },
  { name: "Avstraliya", cls: "bg-amber" },
  { name: "Venesuela", cls: "bg-neon" },
  { name: "boshqa davlatlar", cls: "bg-violet-400" },
];
const DOTS = (() => {
  const rnd = mulberry32(1994);
  return Array.from({ length: 600 }, () => {
    const r = rnd();
    return r < 0.5 ? 0 : r < 0.66 ? 1 : r < 0.76 ? 2 : r < 0.82 ? 3 : 4;
  });
})();

const CAPTIONS: [number, string][] = [
  [1977, "Gardner chaqiriq e’lon qiladi: 129 xonali N ni ajrating — mukofot 100 dollar."],
  [1982, "Yillar o‘tmoqda. Kompyuterlar tezlashyapti, lekin N hamon taslim bo‘lmayapti."],
  [1990, "Ajratish usullari takomillashadi. Internet tarmoqlari ko‘paymoqda."],
  [1993, "Ko‘ngillilar ishni yuzlab bo‘lakka bo‘lib, bo‘sh kompyuter vaqtini qo‘shishadi."],
];

type Phase = "idle" | "years" | "crowd" | "factored" | "key" | "read";

function decode(m: string) {
  const s = m.length % 2 ? `0${m}` : m;
  let out = "";
  for (let i = 0; i < s.length; i += 2) {
    const k = +s.slice(i, i + 2);
    out += k === 0 ? " " : String.fromCharCode(64 + k);
  }
  return out;
}

const Num = ({ v, cls = "text-slate-200" }: { v: string; cls?: string }) => <span className={`font-mono text-[11px] leading-relaxed break-all ${cls}`}>{v}</span>;

/** Gardner chaqirig‘i (RSA-129): haqiqiy sonlar bilan, brauzerning o‘zida ochish. */
export function Rsa129() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [year, setYear] = useState(1977);
  const [filled, setFilled] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; d: string; m: string } | null>(null);

  useEffect(() => {
    if (phase === "years") {
      const t = setTimeout(() => {
        if (year >= 1993) setPhase("crowd");
        else setYear(year + 1);
      }, 130);
      return () => clearTimeout(t);
    }
    if (phase === "crowd") {
      const t = setTimeout(() => {
        if (filled >= DOTS.length) {
          setYear(1994);
          setPhase("factored");
        } else setFilled(Math.min(DOTS.length, filled + 15));
      }, 55);
      return () => clearTimeout(t);
    }
  }, [phase, year, filled]);

  function start() {
    setYear(1977);
    setFilled(0);
    setResult(null);
    setPhase("years");
  }

  function computeKey() {
    const p = BigInt(P_STR);
    const q = BigInt(Q_STR);
    const n = BigInt(N_STR);
    const one = BigInt(1);
    const d = modInverseBig(BigInt(E_STR), (p - one) * (q - one));
    const m = modPowBig(BigInt(C_STR), d, n);
    setResult({ ok: p * q === n, d: d.toString(), m: m.toString() });
    setPhase("key");
  }

  const caption = [...CAPTIONS].reverse().find(([y]) => year >= y)?.[1] ?? "";
  const started = phase !== "idle";

  return (
    <div>
      <div className="rounded-xl border border-lab-3 bg-[#0b0e14] p-4">
        <p className="text-xs tracking-wider text-amber uppercase">«Scientific American», 1977-yil avgust · mukofot: $100</p>
        <div className="mt-3 space-y-2">
          <p>
            <span className="mr-2 font-mono text-xs text-slate-500">N =</span>
            <Num v={N_STR} cls="text-neon" />
          </p>
          <p className="font-mono text-xs text-slate-500">
            e = <span className="text-neon">{groupDigits(E_STR)}</span> · N {N_STR.length} xonali
          </p>
          <p>
            <span className="mr-2 font-mono text-xs text-slate-500">C =</span>
            <Num v={C_STR} cls="text-sky-300" />
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <LabButton onClick={start} disabled={phase === "years" || phase === "crowd"}>
          {started ? "↺ Qaytadan" : "▶ Vaqtni yurgizish: 1977 →"}
        </LabButton>
        {started && <span className="font-display text-3xl font-bold text-white tabular-nums">{year}</span>}
      </div>

      <AnimatePresence mode="wait">
        {(phase === "years" || phase === "crowd") && (
          <motion.p key={caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-sm text-slate-400">
            {caption}
          </motion.p>
        )}
      </AnimatePresence>

      {(phase === "crowd" || filled > 0) && (
        <div className="mt-3">
          <div className="grid gap-[2px]" style={{ gridTemplateColumns: "repeat(50, minmax(0, 1fr))" }}>
            {DOTS.map((c, i) => (
              <span key={`d${i}`} className={`aspect-square rounded-[2px] transition-colors duration-300 ${i < filled ? COUNTRIES[c].cls : "bg-lab-3"}`} />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-400">
            {COUNTRIES.map((c) => (
              <span key={c.name} className="flex items-center gap-1">
                <span className={`h-2 w-2 rounded-sm ${c.cls}`} /> {c.name}
              </span>
            ))}
            <span className="ml-auto font-mono">{Math.min(filled, 600)} / 600 ko‘ngilli</span>
          </div>
        </div>
      )}

      <AnimatePresence>
        {(phase === "factored" || phase === "key" || phase === "read") && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-neon/30 bg-neon/5 p-4 text-sm">
            <p className="text-slate-200">
              <b className="text-neon">1994-yil 26-aprel.</b> Ko‘ngillilar N ning ikkala ko‘paytuvchisini e’lon qilishdi:
            </p>
            <p className="mt-2">
              <span className="mr-2 font-mono text-xs text-slate-500">p =</span>
              <Num v={P_STR} cls="text-rose-300" />
            </p>
            <p>
              <span className="mr-2 font-mono text-xs text-slate-500">q =</span>
              <Num v={Q_STR} cls="text-rose-300" />
            </p>
            {phase === "factored" && (
              <div className="mt-3">
                <LabButton onClick={computeKey}>Brauzerda tekshirish va d ni hisoblash</LabButton>
              </div>
            )}
            {result && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 space-y-2">
                <p className="font-mono text-xs text-slate-300">
                  p × q = N {result.ok ? <b className="text-neon">✓ to‘g‘ri</b> : <b className="text-rose-300">✗</b>}
                </p>
                <p>
                  <span className="mr-2 font-mono text-xs text-slate-500">d =</span>
                  <Num v={result.d} cls="text-amber" />
                </p>
                {phase === "key" && (
                  <LabButton onClick={() => setPhase("read")}>M = Cᵈ (mod N) — xabarni ochish</LabButton>
                )}
                {phase === "read" && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                    <p>
                      <span className="mr-2 font-mono text-xs text-slate-500">M =</span>
                      <Num v={result.m} />
                    </p>
                    <p className="text-xs text-slate-400">Har ikki raqam — bitta harf: 01 = A, 02 = B, … 26 = Z, 00 = bo‘sh joy.</p>
                    <p className="font-mono text-lg tracking-wide text-white">{decode(result.m)}</p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      «Sehrli so‘zlar — squeamish ossifrage». Ossifrage — suyakxo‘r yirtqich qush; «ko‘ngli nozik suyakxo‘r» ataylab hech kim taxmin qila olmaydigan
                      bema’ni ibora sifatida tanlangan.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
