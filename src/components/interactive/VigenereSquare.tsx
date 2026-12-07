"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ALPHABET, keyLetters, onlyLetters } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const IDX = (ch: string) => ALPHABET.indexOf(ch);

/** Vijener kvadrati: kalit harfi qatorni, ochiq harf ustunni tanlaydi — kesishmada shifr harfi. */
export function VigenereSquare() {
  const [key, setKey] = useState("OLTIN");
  const [msg, setMsg] = useState("ertaga tongda darvozani oching");
  const [decrypt, setDecrypt] = useState(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const k = keyLetters(key).slice(0, 12) || "A";
  const input = onlyLetters(msg).slice(0, 40);
  const rows = input.split("").map((ch, i) => {
    const kr = IDX(k[i % k.length]);
    const x = IDX(ch);
    // shifrlash: ustun = ochiq harf; ochish: qatordan shifr harfini topamiz → ustun = ochiq harf
    const col = decrypt ? (x - kr + 26) % 26 : x;
    const cipher = (kr + col) % 26;
    return { kch: k[i % k.length], row: kr, col, out: decrypt ? ALPHABET[col].toLowerCase() : ALPHABET[cipher] };
  });
  const n = rows.length;
  const cur = step > 0 ? rows[step - 1] : null;
  const keyRows = new Set(k.split("").map(IDX));

  useEffect(() => {
    if (!playing) return;
    if (step >= n) {
      const t = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(t);
  }, [playing, step, n]);

  const reset = () => {
    setPlaying(false);
    setStep(0);
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
        <label className="block text-sm text-slate-400">
          Kalit so‘z:
          <input
            value={key}
            maxLength={12}
            onChange={(e) => {
              setKey(e.target.value);
              reset();
            }}
            className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-widest text-amber uppercase outline-none focus:border-neon/60"
          />
        </label>
        <label className="block text-sm text-slate-400">
          {decrypt ? "Shifrmatn:" : "Ochiq matn:"}
          <input
            value={msg}
            maxLength={60}
            onChange={(e) => {
              setMsg(e.target.value);
              reset();
            }}
            className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
          />
        </label>
      </div>

      {/* Kalit ↔ matn tasmasi */}
      <div className="no-scrollbar mt-5 overflow-x-auto rounded-xl bg-lab-2 p-3">
        <div className="grid w-max auto-cols-[1.55rem] grid-flow-col grid-rows-3 gap-x-0.5 gap-y-1 font-mono text-sm">
          {rows.map((r, i) => {
            const active = i === step - 1;
            const done = i < step;
            return (
              <div key={i} className="contents">
                <span
                  className={`rounded text-center ${active ? "bg-amber text-lab" : "text-amber/70"}`}
                  style={{ gridRow: 1 }}
                >
                  {r.kch}
                </span>
                <span
                  className={`rounded text-center ${active ? "bg-slate-200 text-lab" : "text-slate-300"}`}
                  style={{ gridRow: 2 }}
                >
                  {decrypt ? input[i] : input[i].toLowerCase()}
                </span>
                <span className="text-center font-bold text-neon" style={{ gridRow: 3 }}>
                  <AnimatePresence>
                    {done && (
                      <motion.span initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
                        {r.out}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex gap-4 font-sans text-[0.7rem] text-slate-500">
          <span className="text-amber/80">■ kalit</span>
          <span>■ {decrypt ? "shifrmatn" : "ochiq matn"}</span>
          <span className="text-neon/80">■ {decrypt ? "ochilgan matn" : "shifrmatn"}</span>
        </div>
      </div>

      <p className="mt-4 min-h-12 text-sm text-slate-300">
        {cur ? (
          decrypt ? (
            <>
              <b className="text-amber">{cur.kch}</b> bilan boshlanadigan qatorni olamiz. Shu qatorda{" "}
              <b className="text-white">{input[step - 1]}</b> harfini topamiz va ustun boshiga qaraymiz:{" "}
              <b className="text-neon">{cur.out}</b>.
            </>
          ) : (
            <>
              Kalit harfi <b className="text-amber">{cur.kch}</b> qatorni tanlaydi (alifbo {cur.row} qadam
              surilgan), ochiq harf <b className="text-white">{ALPHABET[cur.col].toLowerCase()}</b> esa ustunni.
              Kesishmada — <b className="text-neon">{cur.out}</b>.
            </>
          )
        ) : (
          <>«Keyingi harf» tugmasini bosing yoki avtomatik ijroni yoqing.</>
        )}
      </p>

      <div className="flex flex-wrap gap-3">
        <LabButton onClick={() => setStep((s) => Math.min(n, s + 1))} disabled={step >= n}>
          Keyingi harf →
        </LabButton>
        <LabButton variant="ghost" onClick={() => setPlaying((p) => !p)} disabled={step >= n && !playing}>
          {playing ? "❚❚ To‘xtatish" : "▶ Avtomatik"}
        </LabButton>
        <LabButton variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          ← Orqaga
        </LabButton>
        <LabButton variant="ghost" onClick={reset}>
          Boshidan
        </LabButton>
        <LabButton
          variant="ghost"
          onClick={() => {
            const outText = rows.map((r) => r.out).join("");
            setDecrypt((d) => !d);
            setMsg(outText.toLowerCase());
            reset();
          }}
        >
          ⇄ {decrypt ? "Shifrlashga o‘tish" : "Natijani ochib ko‘rish"}
        </LabButton>
      </div>

      {/* Kvadrat */}
      <div className="no-scrollbar mt-6 overflow-x-auto">
        <div
          className="grid min-w-[560px] grid-cols-[repeat(27,minmax(0,1fr))] gap-px font-mono text-[0.68rem] sm:text-xs"
          role="img"
          aria-label="Vijener kvadrati"
        >
          <span />
          {ALPHABET.split("").map((ch, c) => (
            <span
              key={`h-${ch}`}
              className={`py-0.5 text-center font-bold ${
                cur && c === cur.col ? "rounded bg-slate-200 text-lab" : "text-slate-400"
              }`}
            >
              {ch.toLowerCase()}
            </span>
          ))}
          {ALPHABET.split("").map((rch, r) => (
            <div key={`r-${rch}`} className="contents">
              <span
                className={`py-0.5 text-center font-bold ${
                  cur && r === cur.row ? "rounded bg-amber text-lab" : keyRows.has(r) ? "text-amber" : "text-slate-500"
                }`}
              >
                {rch}
              </span>
              {ALPHABET.split("").map((_, c) => {
                const v = ALPHABET[(r + c) % 26];
                const hitRow = cur && r === cur.row && c <= cur.col;
                const hitCol = cur && c === cur.col && r <= cur.row;
                const hit = cur && r === cur.row && c === cur.col;
                return (
                  <span
                    key={c}
                    className={`relative py-0.5 text-center transition-colors duration-300 ${
                      hit
                        ? "z-10 rounded bg-neon font-bold text-lab"
                        : hitRow
                          ? "bg-amber/25 text-amber"
                          : hitCol
                            ? "bg-slate-200/15 text-white"
                            : keyRows.has(r)
                              ? "bg-amber/[0.06] text-slate-300"
                              : "text-slate-600"
                    }`}
                  >
                    {hit && (
                      <motion.span
                        key={`${step}`}
                        className="absolute inset-0 rounded ring-2 ring-neon"
                        initial={{ scale: 2.4, opacity: 0.9 }}
                        animate={{ scale: 1, opacity: 0 }}
                        transition={{ duration: 0.6 }}
                      />
                    )}
                    {v}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Kalit so‘zdagi harflar belgilagan qatorlar ochroq rangda — shifrlash faqat shu {new Set(k).size} ta alifbo
        orasida aylanadi.
      </p>
    </div>
  );
}
