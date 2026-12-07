"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { onlyLetters } from "@/lib/cipher";
import { KEYBOARD_ROWS } from "@/lib/enigma";

/** Klaviaturada ketma-ket turgan uch harf (ikki yo‘nalishda). */
const KEYBOARD_RUNS: string[] = [];
for (const row of KEYBOARD_ROWS) {
  for (let i = 0; i + 3 <= row.length; i++) {
    const s = row.slice(i, i + 3);
    KEYBOARD_RUNS.push(s, s.split("").reverse().join(""));
  }
}
/** Operatorlar sevgan «tanish» kalitlar — o‘quv uchun o‘ylab topilgan ro‘yxat. */
const FAVOURITES = ["CIL", "HEI", "ROM", "BER", "LIS", "OTT"];
const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ALPHA_RUNS = Array.from({ length: 24 }, (_, i) => AZ.slice(i, i + 3));
const REPEATS = AZ.split("").map((c) => c + c + c);
const CILLY_COUNT = new Set([...KEYBOARD_RUNS, ...FAVOURITES, ...ALPHA_RUNS, ...REPEATS]).size;

function verdict(k: string) {
  if (k.length < 3) return null;
  if (KEYBOARD_RUNS.includes(k)) return { bad: true, why: "klaviaturada yonma-yon turgan uchta harf" };
  if (REPEATS.includes(k)) return { bad: true, why: "bir harfning o‘zi uch marta" };
  if (ALPHA_RUNS.includes(k)) return { bad: true, why: "alifbo bo‘yicha ketma-ket harflar" };
  if (FAVOURITES.includes(k)) return { bad: true, why: "operatorning sevimli kaliti (masalan, sevgilisining ismi bosh harflari)" };
  return { bad: false, why: "" };
}

/** «Cilly»lar: dangasa operatorlar tanlagan oldindan aytib bo‘ladigan xabar kalitlari. */
export function Cillies() {
  const [key, setKey] = useState("QWE");
  const k = onlyLetters(key).slice(0, 3);
  const v = verdict(k);

  return (
    <div>
      <label className="block text-sm text-slate-400">
        Siz — charchagan nemis operatori. Uch harfli «tasodifiy» xabar kalitini yozing:
        <input
          value={key}
          maxLength={3}
          onChange={(e) => setKey(e.target.value)}
          className="mt-2 w-32 rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-xl tracking-[0.4em] text-neon uppercase outline-none focus:border-neon/60"
        />
      </label>

      <div className="mt-5 space-y-1.5">
        {KEYBOARD_ROWS.map((row, ri) => (
          <div key={row} className="flex justify-center gap-1.5" style={{ paddingLeft: ri * 14 }}>
            {row.split("").map((ch) => {
              const n = k.indexOf(ch);
              return (
                <motion.span
                  key={ch}
                  animate={{ scale: n >= 0 ? 1.1 : 1 }}
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-sm ${
                    n >= 0 ? (v?.bad ? "border-rose-400 bg-rose-400/20 text-white" : "border-neon bg-neon/20 text-white") : "border-slate-600 bg-lab-2 text-slate-400"
                  }`}
                >
                  {ch}
                  {n >= 0 && <span className="absolute -top-2 -right-1 rounded-full bg-lab px-1 text-[0.6rem] text-amber">{n + 1}</span>}
                </motion.span>
              );
            })}
          </div>
        ))}
      </div>

      {v && (
        <motion.div
          key={k}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-5 rounded-xl border p-4 text-sm ${v.bad ? "border-rose-400/50 bg-rose-400/10 text-rose-100" : "border-neon/40 bg-neon/10 text-slate-200"}`}
        >
          {v.bad ? (
            <>
              <b>Cilly!</b> «{k}» — {v.why}. Bletchli kriptoanalitiklari bunday kalitlarning qisqa ro‘yxatini (taxminan {CILLY_COUNT} ta) birinchi bo‘lib sinab
              ko‘rishardi. 17 576 ta variant o‘rniga — bir necha o‘nta.
            </>
          ) : (
            <>
              Yaxshi tanlov: «{k}» ko‘zga tashlanadigan andozaga o‘xshamaydi. Kriptoanalitik uni topish uchun 17 576 ta variantning hammasini ko‘rib chiqishi kerak.
            </>
          )}
        </motion.div>
      )}

      <div className="mt-5 rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Bletchlining «avval shularni sinang» ro‘yxatidan</p>
        <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-xs">
          {[...KEYBOARD_RUNS.slice(0, 10), "AAA", "ABC", ...FAVOURITES.slice(0, 2)].map((c) => (
            <button key={c} type="button" onClick={() => setKey(c)} className="rounded bg-lab-3 px-2 py-1 text-slate-300 hover:text-amber">
              {c}
            </button>
          ))}
          <span className="px-1 py-1 text-slate-500">…</span>
        </div>
      </div>
    </div>
  );
}
