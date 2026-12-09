"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits } from "@/lib/cipher";
import { gcdNum, modInverse, modPow, powerSteps, smallestFactor } from "@/lib/rsa";

const PRIMES = [11, 13, 17, 19, 23, 29, 31];
const ES = [3, 5, 7, 11, 13, 17, 19, 23];
const WORDS = ["X", "BOB", "SIR"];

function Breakdown({ m, e, n }: { m: number; e: number; n: number }) {
  const steps = powerSteps(m, e, n);
  const used = steps.filter((s) => s.used);
  const prod = used.reduce((acc, s) => acc * BigInt(s.val), BigInt(1));
  const res = modPow(m, e, n);
  return (
    <div className="rounded-lg bg-[#0b0e14] p-3 font-mono text-[11px] leading-relaxed text-slate-300">
      <p className="text-slate-500">
        {e} = {used.map((s) => s.pow).join(" + ")} bo‘lgani uchun {m}
        <sup>{e}</sup> ni bo‘laklab hisoblaymiz:
      </p>
      <div className="mt-1 flex flex-wrap gap-x-4">
        {steps.map((s) => (
          <span key={s.pow} className={s.used ? "text-white" : "text-slate-600"}>
            {m}
            <sup>{s.pow}</sup> ≡ {s.val}
          </span>
        ))}
      </div>
      <p className="mt-1">
        {used.map((s) => s.val).join(" × ")} = {groupDigits(prod)} ≡ <b className="text-neon">{res}</b> (mod {n})
      </p>
    </div>
  );
}

/** RSA ichkaridan: p, q → N, e, d → shifrlash va ochish (E ilova asosida). */
export function RsaToy() {
  const [p, setP] = useState(17);
  const [q, setQ] = useState(11);
  const [eWanted, setE] = useState(7);
  const [word, setWord] = useState("X");
  const [euclid, setEuclid] = useState(false);
  const [eve, setEve] = useState(false);

  const n = p * q;
  const phi = (p - 1) * (q - 1);
  const valid = ES.filter((e) => e < phi && gcdNum(e, phi) === 1);
  const e = valid.includes(eWanted) ? eWanted : valid[0];
  const { d, rows } = modInverse(e, phi);
  const letters = word.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 6) || "X";
  const ms = [...letters].map((c) => c.charCodeAt(0));
  const cs = ms.map((m) => modPow(m, e, n));
  const back = d === null ? [] : cs.map((c) => modPow(c, d, n));
  const same = p === q;
  const ef = smallestFactor(n);

  return (
    <div className="space-y-4">
      {/* 1-qadam */}
      <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-rose-300 uppercase">1. Alisa yashirincha ikki tub son tanlaydi</p>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
          {(
            [
              ["p", p, setP],
              ["q", q, setQ],
            ] as const
          ).map(([name, val, set]) => (
            <div key={name} className="flex flex-wrap items-center gap-1">
              <span className="mr-1 font-mono text-sm text-white">{name} =</span>
              {PRIMES.map((x) => (
                <button
                  key={x}
                  type="button"
                  onClick={() => set(x)}
                  className={`h-7 w-8 rounded font-mono text-xs transition ${x === val ? "bg-rose-400 text-lab" : "border border-lab-3 text-slate-300 hover:border-rose-300"}`}
                >
                  {x}
                </button>
              ))}
            </div>
          ))}
        </div>
        {same && <p className="mt-2 text-xs text-rose-300">p va q har xil bo‘lishi kerak — aks holda N dan kvadrat ildiz olib, sirni darhol topish mumkin.</p>}
      </div>

      {!same && d !== null && (
        <>
          {/* 2–4-qadam */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-neon/30 bg-neon/5 p-4">
              <p className="text-xs tracking-wider text-neon uppercase">2. Ochiq kalit — hammaga</p>
              <p className="mt-2 font-mono text-sm text-white">
                N = {p} × {q} = <b className="text-neon">{n}</b>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1 text-xs text-slate-400">
                <span className="mr-1 font-mono text-sm text-white">e =</span>
                {ES.map((x) => {
                  const ok = valid.includes(x);
                  return (
                    <button
                      key={x}
                      type="button"
                      disabled={!ok}
                      onClick={() => setE(x)}
                      title={ok ? "" : `${x} va ${phi} ning umumiy bo‘luvchisi bor`}
                      className={`h-7 w-8 rounded font-mono text-xs transition disabled:opacity-25 ${x === e ? "bg-neon text-lab" : "border border-lab-3 text-slate-300 hover:border-neon"}`}
                    >
                      {x}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">Alisa «telefon kitobi»ga yozadi: N = {n}, e = {e}.</p>
            </div>
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/5 p-4">
              <p className="text-xs tracking-wider text-rose-300 uppercase">3. Yopiq kalit — faqat Alisada</p>
              <p className="mt-2 font-mono text-sm text-white">
                (p−1)(q−1) = {p - 1} × {q - 1} = {phi}
              </p>
              <p className="mt-1 font-mono text-sm text-white">
                e × d ≡ 1 (mod {phi}) → d = <b className="text-rose-300">{d}</b>
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                tekshiruv: {e} × {d} = {e * d} = {Math.floor((e * d) / phi)} × {phi} + 1
              </p>
              <button type="button" onClick={() => setEuclid((v) => !v)} className="mt-2 text-[11px] text-slate-400 underline decoration-dotted hover:text-white">
                {euclid ? "Evklid qadamlarini yashirish" : "d qanday topildi? (Evklid algoritmi)"}
              </button>
              <AnimatePresence>
                {euclid && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="mt-2 space-y-0.5 font-mono text-[11px] text-slate-400">
                      {rows.map((r) => (
                        <p key={`${r.a}-${r.b}`}>
                          {r.a} = {r.q} × {r.b} + {r.r}
                        </p>
                      ))}
                      <p className="text-slate-500">Qoldiqlarni orqaga qarab almashtirsak, {e} × {d} − {(e * d - 1) / phi} × {phi} = 1 chiqadi.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* 5-qadam */}
          <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="text-xs tracking-wider text-sky-300 uppercase">4. Bob shifrlaydi: C = Mᵉ (mod N)</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {WORDS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWord(w)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${letters === w ? "border-sky-300 bg-sky-400/10 text-sky-300" : "border-lab-3 text-slate-300 hover:border-sky-300"}`}
                >
                  {w}
                  {w === "X" && <span className="ml-1 font-sans text-slate-500">· kitobdagi «o‘pich»</span>}
                </button>
              ))}
              <input
                value={word}
                onChange={(ev) => setWord(ev.target.value)}
                maxLength={6}
                className="w-28 rounded-md border border-lab-3 bg-lab px-2 py-1 font-mono text-sm tracking-widest text-white uppercase outline-none focus:border-sky-300"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              {[...letters].map((c, i) => (
                <div key={`l${i}`} className="rounded-md border border-lab-3 bg-lab px-2.5 py-1.5 text-center">
                  <p className="text-white">{c}</p>
                  <p className="text-slate-500">M={ms[i]}</p>
                  <p className="text-sky-300">C={cs[i]}</p>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Breakdown m={ms[0]} e={e} n={n} />
            </div>
            {new Set(letters).size < letters.length && (
              <p className="mt-2 text-[11px] text-amber">
                Diqqat: bir xil harf bir xil C ga aylandi — harfma-harf RSA aslida kalit almashmasdan ishlaydigan oddiy almashtirish shifri. Amalda katta bloklar
                shifrlanadi.
              </p>
            )}
          </div>

          {/* 6-qadam */}
          <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="text-xs tracking-wider text-rose-300 uppercase">5. Alisa ochadi: M = Cᵈ (mod N)</p>
            <div className="mt-3">
              <Breakdown m={cs[0]} e={d} n={n} />
            </div>
            <p className="mt-2 font-mono text-sm text-white">
              {back.join(" ")} → <b className="text-neon">{back.map((m) => String.fromCharCode(m)).join("")}</b>
            </p>
          </div>

          {/* Eva */}
          <div className="rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm">
            <p className="text-slate-300">
              🕵️‍♀️ Eva biladi: N = {n}, e = {e} va shifrmatn {cs.join(", ")}. U d ni topishi uchun N ni p va q ga ajratishi kerak.
            </p>
            {!eve ? (
              <div className="mt-3">
                <LabButton variant="ghost" onClick={() => setEve(true)}>
                  Eva sifatida N ni ajratish
                </LabButton>
              </div>
            ) : (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 font-mono text-xs leading-relaxed text-amber">
                {n} = {ef.f} × {n / ef.f} ({ef.tries} ta bo‘lishda) → d = {d} → «{back.map((m) => String.fromCharCode(m)).join("")}»
                <br />
                <span className="font-sans text-[12px] text-slate-300">
                  Kichik N bir zumda ajraldi. Shuning uchun haqiqiy RSA da p va q yuzlab xonali bo‘ladi: N ni ajratishga butun dunyo kompyuterlari ham ojiz.
                </span>
              </motion.p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
