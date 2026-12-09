"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET, mulberry32, substitute, unsubstitute, vigenere } from "@/lib/cipher";

type Mode = "lock" | "subst" | "shift";

const MSG = "SOAT OLTIDA";

function shuffled(seed: number) {
  const rnd = mulberry32(seed);
  const a = ALPHABET.split("");
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("");
}

const SUB_A = shuffled(7);
const SUB_B = shuffled(31);
const KEY_A = "QALAM";
const KEY_B = "KITOB";

const MODES: { id: Mode; label: string; a: string; b: string }[] = [
  { id: "lock", label: "Temir quti va qulflar", a: "Alisaning qulfi", b: "Bobning qulfi" },
  { id: "subst", label: "Ikki almashtirish shifri", a: `Alisa alifbosi: ${SUB_A}`, b: `Bob alifbosi: ${SUB_B}` },
  { id: "shift", label: "Ikki siljitish (Vijener) shifri", a: `Alisa kaliti: ${KEY_A}`, b: `Bob kaliti: ${KEY_B}` },
];

function encA(t: string, m: Mode) {
  return m === "subst" ? substitute(t, SUB_A) : vigenere(t, KEY_A);
}
function encB(t: string, m: Mode) {
  return m === "subst" ? substitute(t, SUB_B) : vigenere(t, KEY_B);
}
function decA(t: string, m: Mode) {
  return (m === "subst" ? unsubstitute(t, SUB_A) : vigenere(t, KEY_A, true)).toUpperCase();
}
function decB(t: string, m: Mode) {
  return (m === "subst" ? unsubstitute(t, SUB_B) : vigenere(t, KEY_B, true)).toUpperCase();
}

/** X1 + X3 − X2 (harfma-harf, mod 26). */
function eveTrick(x1: string, x2: string, x3: string) {
  return [...x1]
    .map((c, i) => {
      const a = ALPHABET.indexOf(c);
      if (a < 0) return c;
      return ALPHABET[(((a + ALPHABET.indexOf(x3[i]) - ALPHABET.indexOf(x2[i])) % 26) + 26) % 26];
    })
    .join("");
}

const STEPS = [
  { from: "Alisa", to: "Bob", act: "Alisa o‘z qulfini osadi va jo‘natadi" },
  { from: "Bob", to: "Alisa", act: "Bob ustidan o‘z qulfini qo‘shib, qaytaradi" },
  { from: "Alisa", to: "Bob", act: "Alisa o‘z qulfini yechib, yana jo‘natadi" },
  { from: "Bob", to: "Bob", act: "Bob o‘z qulfini yechadi" },
];

// qutining joyi: 0 — Alisa, 100 — Bob
const POS = [0, 100, 0, 100, 100];
const LOCKS: ("A" | "B")[][] = [[], ["A"], ["A", "B"], ["B"], []];

/** Ikki qulfli quti: kalit almashmasdan sir yuborish mumkinmi? */
export function DoublePadlock() {
  const [mode, setMode] = useState<Mode>("lock");
  const [step, setStep] = useState(0);
  const [trick, setTrick] = useState(false);

  const x1 = encA(MSG, mode);
  const x2 = encB(x1, mode);
  const x3 = decA(x2, mode);
  const out = decB(x3, mode);
  const wire = [x1, x2, x3];
  const ok = mode === "lock" || out === MSG;

  function pick(m: Mode) {
    setMode(m);
    setStep(0);
    setTrick(false);
  }

  const meta = MODES.find((m) => m.id === mode)!;

  return (
    <div>
      <div className="inline-flex flex-wrap rounded-lg border border-lab-3 p-0.5 text-xs">
        {MODES.map((m) => (
          <button key={m.id} type="button" onClick={() => pick(m.id)} className={`rounded-md px-3 py-1.5 transition ${mode === m.id ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
            {m.label}
          </button>
        ))}
      </div>
      {mode !== "lock" && (
        <p className="mt-2 font-mono text-[11px] leading-relaxed break-all text-slate-500">
          <span className="text-rose-300">{meta.a}</span>
          <br />
          <span className="text-sky-300">{meta.b}</span>
        </p>
      )}

      {/* sahna */}
      <div className="relative mt-5 h-36 rounded-xl border border-lab-3 bg-[#0b0e14] px-4">
        <div className="absolute top-3 left-4 text-center text-xs text-rose-300">
          <div className="text-2xl">👩</div>Alisa
        </div>
        <div className="absolute top-3 right-4 text-center text-xs text-sky-300">
          <div className="text-2xl">👨</div>Bob
        </div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-center text-xs text-slate-400">
          <div className="text-xl">🕵️‍♀️</div>Eva (pochtada)
        </div>
        <div className="absolute right-16 bottom-9 left-16 h-px bg-gradient-to-r from-rose-400/40 via-slate-500/40 to-sky-400/40" />
        <div className="absolute right-16 bottom-3 left-16">
          <motion.div
            className="absolute bottom-0 -translate-x-1/2"
            initial={false}
            animate={{ left: `${POS[step]}%` }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <div className="relative flex h-11 w-14 items-center justify-center rounded-md border-2 border-slate-400 bg-slate-700 text-lg">
              {step === 4 ? (ok ? "✉️" : "❓") : "📦"}
              <div className="absolute -top-3 -right-2 flex gap-0.5">
                <AnimatePresence>
                  {LOCKS[step].map((l) => (
                    <motion.span
                      key={l}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold text-lab ${l === "A" ? "bg-rose-400" : "bg-sky-400"}`}
                    >
                      {l}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <LabButton onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step >= 4}>
          {step < 4 ? `${step + 1}-qadam: ${STEPS[step].act} →` : "Tugadi"}
        </LabButton>
        <LabButton variant="ghost" onClick={() => pick(mode)}>
          ↺ Boshidan
        </LabButton>
      </div>

      {/* jurnal */}
      <ol className="mt-4 space-y-1.5 font-mono text-xs">
        <li className="text-slate-500">
          Xabar: <span className="text-white">{MSG}</span>
        </li>
        {STEPS.slice(0, step).map((s, i) => (
          <motion.li key={`${mode}-${i}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="rounded-md bg-lab-2 px-3 py-2">
            <span className="text-slate-400">
              {i + 1}. {s.from}
              {i < 3 ? ` → ${s.to}` : ""}:
            </span>{" "}
            {mode === "lock" ? (
              <span className="text-slate-200">{["quti 🔒A", "quti 🔒A 🔒B", "quti 🔒B", "quti ochildi"][i]}</span>
            ) : i < 3 ? (
              <span className={i === 1 ? "text-violet-300" : i === 0 ? "text-rose-300" : "text-sky-300"}>{wire[i]}</span>
            ) : (
              <span>
                {[...out].map((c, j) => (
                  <span key={`o${j}`} className={c === MSG[j] ? "text-neon" : "text-rose-400 underline decoration-dotted"}>
                    {c}
                  </span>
                ))}
              </span>
            )}
            {i < 3 && <span className="ml-2 font-sans text-[11px] text-slate-500">· Eva buni ko‘radi</span>}
          </motion.li>
        ))}
      </ol>

      <AnimatePresence>
        {step === 4 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-xl border p-4 text-sm leading-relaxed ${ok ? "border-neon/40 bg-neon/5" : "border-rose-400/40 bg-rose-500/5"}`}>
            {mode === "lock" && (
              <p className="text-slate-200">
                <b className="text-neon">Bob qutini ochdi.</b> Quti uch marta pochtadan o‘tdi, lekin har safar kamida bitta qulf osig‘liq edi — Eva uni ocholmadi. Va eng
                muhimi: hech kim hech kimga kalit bermadi.
              </p>
            )}
            {mode === "subst" && (
              <p className="text-slate-200">
                <b className="text-rose-300">Xabar buzildi.</b> Bob «{out}» o‘qidi. Alisa o‘z shifrini Bobning shifri <i>ustidan</i> yechishga urindi — bu paypoqni oyoq
                kiyimni yechmasdan tortib olishga o‘xshaydi. Ko‘pchilik shifrlarda «oxirgi kiyilgan — birinchi yechiladi» qoidasi buzilmasligi kerak.
              </p>
            )}
            {mode === "shift" && (
              <div className="text-slate-200">
                <p>
                  <b className="text-neon">Bob «{out}» ni o‘qidi!</b> Siljitishlar qulflar kabi istalgan tartibda qo‘shilib-ayrilaveradi. Demak, kalit taqsimlash muammosi hal
                  bo‘ldimi?
                </p>
                {!trick ? (
                  <div className="mt-3">
                    <LabButton variant="ghost" onClick={() => setTrick(true)}>
                      🕵️‍♀️ Eva nima qila oladi?
                    </LabButton>
                  </div>
                ) : (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg bg-rose-500/10 p-3 font-mono text-xs leading-relaxed text-rose-200">
                    1-xabar + 3-xabar − 2-xabar = (M+A) + (M+B) − (M+A+B) = M
                    <br />
                    <span className="text-white">{eveTrick(x1, x2, x3)}</span>
                    <br />
                    <span className="font-sans text-[12px] text-slate-300">
                      Eva pochtadan o‘tgan uchta matnni harfma-harf qo‘shib-ayirib, kalitlarni umuman bilmasdan xabarni o‘qidi. Qulf g‘oyasi chiroyli, lekin oddiy shifrlar
                      bilan ishlamaydi — kerakli matematik «qulf»ni topish kerak edi.
                    </span>
                  </motion.p>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
