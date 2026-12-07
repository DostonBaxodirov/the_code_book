"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { onlyLetters } from "@/lib/cipher";
import { BOOK_DAY_KEY, enigmaText, orderName, posFromString, posToString } from "@/lib/enigma";

const { order, pos: DAY, plugs } = BOOK_DAY_KEY;
const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const STEPS = [
  "Kod kitobidan bugungi kun kalitini o‘rnatish",
  "Xabar kalitini o‘ylab topish",
  "Xabar kalitini kun kaliti bilan ikki marta shifrlash",
  "Rotorlarni xabar kaliti holatiga burib, xabarni shifrlash",
  "Qabul qiluvchi hammasini teskari tartibda bajaradi",
];

/** Kun kaliti va xabar kaliti: nemis operatorlarining tartibi. */
export function MessageKeyFlow() {
  const [step, setStep] = useState(0);
  const [mkey, setMkey] = useState("PGH");
  const [msg, setMsg] = useState("ERTAGA TONGDA HUJUM");

  const K = (onlyLetters(mkey) + "AAA").slice(0, 3);
  const indicator = enigmaText(order, DAY, plugs, K + K).out;
  const body = enigmaText(order, posFromString(K), plugs, msg).out;
  const recvKey = enigmaText(order, DAY, plugs, indicator).out;
  const recvBody = enigmaText(order, posFromString(recvKey.slice(0, 3)), plugs, body).out;

  function randomKey() {
    let s = "";
    for (let i = 0; i < 3; i++) s += AZ[Math.floor(Math.random() * 26)];
    setMkey(s);
  }

  return (
    <div>
      <ol className="flex flex-wrap gap-2">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setStep(i)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition ${
                i === step ? "border-neon bg-neon/15 text-neon" : i < step ? "border-lab-3 text-slate-300" : "border-lab-3 text-slate-500"
              }`}
            >
              <span className="font-mono">{i + 1}</span>
              <span className="hidden sm:inline">{s.split(" ").slice(0, 3).join(" ")}…</span>
            </button>
          </li>
        ))}
      </ol>

      <p className="mt-4 font-display text-xl font-bold text-white">
        {step + 1}. {STEPS[step]}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {/* yuboruvchi */}
        <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-amber uppercase">Yuboruvchi operator</p>
          <div className="mt-3 rounded-lg border border-dashed border-slate-600 p-3 font-mono text-xs text-slate-300">
            <p className="mb-1 text-[0.65rem] tracking-wider text-slate-500 uppercase">Kod kitobi · 1-kun</p>
            <p>Plata: {plugs.map((p) => `${p[0]}/${p[1]}`).join(" ")}</p>
            <p>Tartib: {orderName(order)}</p>
            <p>
              Holat: <b className="text-amber">{posToString(DAY)}</b>
            </p>
          </div>

          <AnimatePresence>
            {step >= 1 && (
              <motion.div key="s1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                <label className="block text-sm text-slate-400">
                  Xabar kaliti (3 harf, tasodifiy):
                  <div className="mt-1 flex gap-2">
                    <input value={mkey} maxLength={3} onChange={(e) => setMkey(e.target.value)} className="w-24 rounded-lg border border-lab-3 bg-lab px-3 py-1.5 font-mono tracking-[0.3em] text-neon uppercase outline-none focus:border-neon/60" />
                    <LabButton variant="ghost" onClick={randomKey}>
                      🎲
                    </LabButton>
                  </div>
                </label>
              </motion.div>
            )}
            {step >= 2 && (
              <motion.div key="s2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-sm text-slate-300">
                <span className="font-mono text-neon">{K}{K}</span> → kun kaliti ({posToString(DAY)}) bilan →{" "}
                <span className="font-mono font-bold text-amber">
                  {indicator.split("").map((c, i) => (
                    <motion.span key={i + c} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.12 }} className={i === 0 || i === 3 ? "underline decoration-rose-400 decoration-2 underline-offset-4" : ""}>
                      {c}
                    </motion.span>
                  ))}
                </span>
                <p className="mt-1 text-xs text-slate-500">
                  1- va 4-harf ({indicator[0]} va {indicator[3]}) — ikkalasi ham «{K[0]}», lekin rotorlar burilgani uchun har xil shifrlandi.
                </p>
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div key="s3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                <label className="block text-sm text-slate-400">
                  Xabar:
                  <input value={msg} maxLength={40} onChange={(e) => setMsg(e.target.value)} className="mt-1 w-full rounded-lg border border-lab-3 bg-lab px-3 py-1.5 font-mono text-slate-100 uppercase outline-none focus:border-neon/60" />
                </label>
                <p className="mt-2 text-sm text-slate-300">
                  Holat <b className="font-mono text-neon">{K}</b> bilan → <b className="font-mono break-all text-amber">{body}</b>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* efir va qabul qiluvchi */}
        <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-neon uppercase">Efirga uzatiladi</p>
          <p className="mt-2 min-h-6 font-mono text-sm break-all text-white">
            {step >= 3 ? (
              <>
                <span className="text-amber">{indicator}</span> <span className="text-slate-300">{body}</span>
              </>
            ) : step >= 2 ? (
              <span className="text-amber">{indicator} …</span>
            ) : (
              <span className="text-slate-500">hali hech narsa</span>
            )}
          </p>

          <AnimatePresence>
            {step >= 4 && (
              <motion.div key="s4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-2 border-t border-lab-3 pt-3 text-sm text-slate-300">
                <p className="text-xs tracking-wider text-sky-300 uppercase">Qabul qiluvchi operator</p>
                <p>
                  1) Kun kaliti <b className="font-mono text-amber">{posToString(DAY)}</b> bilan birinchi 6 harf: <span className="font-mono">{indicator}</span> →{" "}
                  <b className="font-mono text-neon">{recvKey}</b>
                </p>
                <p>
                  2) Rotorlarni <b className="font-mono text-neon">{recvKey.slice(0, 3)}</b> ga burib, qolganini yozadi → <b className="font-mono break-all text-white">{recvBody}</b>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 rounded-lg bg-lab p-3 text-xs leading-relaxed text-slate-400">
            {step === 0 && "Kun kaliti bir oy uchun kod kitobida yozilgan. Bugun tarmoqdagi barcha operatorlar aynan shu sozlamani o‘rnatadi."}
            {step === 1 && "Agar kun bo‘yi yuzlab xabar bitta kalit bilan shifrlansa, dushman qo‘lida tahlil uchun juda ko‘p material to‘planadi. Shuning uchun har bir xabar uchun alohida kalit tanlanadi."}
            {step === 2 && "Radio shovqini yoki xato tufayli harf buzilib qolmasligi uchun xabar kaliti ikki marta yoziladi. Nemislar bu ehtiyot choralari keyinchalik eng katta zaiflikka aylanishini kutmagan edi."}
            {step === 3 && "Asosiy matn faqat xabar kaliti bilan shifrlanadi. Kun kaliti esa kuniga atigi bir necha ming harfni — faqat xabar kalitlarini shifrlaydi."}
            {step === 4 && "Enigmada shifrlash va ochish bir xil amal: bir xil sozlamadagi mashinaga shifrmatnni yozsangiz, ochiq matn chiqadi."}
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <LabButton variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          ← Orqaga
        </LabButton>
        <LabButton onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1}>
          Keyingi qadam →
        </LabButton>
      </div>
    </div>
  );
}
