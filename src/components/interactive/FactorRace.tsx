"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits, humanDuration } from "@/lib/cipher";
import { smallestFactor } from "@/lib/rsa";

const PRIMES = [1201, 1423, 1933, 7919, 9419, 10247, 17159, 104729];
const TARGETS = [
  { n: 18206927, note: "9 419 × 1 933" },
  { n: 1709023, note: "kitobdagi topshiriq" },
  { n: 175828273, note: "Alisaning N i" },
];
const SECONDS_PER_DIVISION = 10;

const SCALE = [
  { n: "10¹³⁰", who: "1 ta shaxsiy kompyuter (1990-yillar)", sec: 50 * 365.25 * 86400, label: "~50 yil" },
  { n: "10¹³⁰", who: "100 million kompyuter birgalikda", sec: 15, label: "~15 soniya" },
  { n: "10³⁰⁸", who: "100 million kompyuter birgalikda", sec: 1000 * 365.25 * 86400, label: "1000 yildan ortiq" },
];

/** Ko‘paytirish bir zumda, ko‘paytuvchilarga ajratish esa — uzoq. */
export function FactorRace() {
  const [p, setP] = useState(9419);
  const [q, setQ] = useState(1933);
  const [n, setN] = useState(1709023);
  const [d, setD] = useState(0);
  const [tries, setTries] = useState(0);
  const [running, setRunning] = useState(false);

  const target = smallestFactor(n);
  const chunk = Math.max(1, Math.ceil(target.tries / 110));
  const found = !running && tries > 0 && (n % d === 0 || d * d > n);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => {
      // keyingi «chunk» ta bo‘luvchini sinaymiz (2, keyin 3, 5, 7, …)
      let dd = d;
      let tt = tries;
      for (let k = 0; k < chunk; k++) {
        dd = dd === 0 ? 2 : dd === 2 ? 3 : dd + 2;
        tt++;
        if (n % dd === 0 || dd * dd > n) break;
      }
      setD(dd);
      setTries(tt);
      if (n % dd === 0 || dd * dd > n) setRunning(false);
    }, 28);
    return () => clearTimeout(t);
  }, [running, d, tries, chunk, n]);

  function pickN(v: number) {
    setN(v);
    setD(0);
    setTries(0);
    setRunning(false);
  }

  function start() {
    setD(0);
    setTries(0);
    setRunning(true);
  }

  const isPrimeN = found && n % d !== 0;
  const logMax = 11;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-sm font-semibold text-white">Ko‘paytirish</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-400">
            <label>
              p
              <select value={p} onChange={(e) => setP(+e.target.value)} className="mt-1 w-full rounded-md border border-lab-3 bg-lab px-2 py-1.5 font-mono text-white">
                {PRIMES.map((x) => (
                  <option key={x} value={x}>
                    {groupDigits(x)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              q
              <select value={q} onChange={(e) => setQ(+e.target.value)} className="mt-1 w-full rounded-md border border-lab-3 bg-lab px-2 py-1.5 font-mono text-white">
                {PRIMES.map((x) => (
                  <option key={x} value={x}>
                    {groupDigits(x)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <motion.p key={p * q} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 font-mono text-lg text-neon">
            {groupDigits(p)} × {groupDigits(q)} = {groupDigits(p * q)}
          </motion.p>
          <p className="text-xs text-slate-500">Kalkulyatorda bir necha soniya, kompyuterda — bir zum.</p>
          <div className="mt-3">
            <LabButton variant="ghost" onClick={() => pickN(p * q)}>
              Bu sonni ajratib ko‘rish →
            </LabButton>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-sm font-semibold text-white">Ko‘paytuvchilarga ajratish</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TARGETS.map((t) => (
              <button
                key={t.n}
                type="button"
                onClick={() => pickN(t.n)}
                className={`rounded-md border px-2 py-1 font-mono text-[11px] transition ${t.n === n ? "border-neon bg-neon/10 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
              >
                {groupDigits(t.n)}
                <span className="ml-1 font-sans text-slate-500">· {t.note}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 font-mono text-lg text-amber">N = {groupDigits(n)}</p>
          <div className="mt-2">
            <LabButton onClick={start} disabled={running}>
              ▶ Bo‘lib ko‘rish: 2, 3, 5, 7, 9, …
            </LabButton>
          </div>
          <div className="mt-3 rounded-lg bg-[#0b0e14] p-3 font-mono text-xs leading-relaxed text-slate-300">
            {tries === 0 ? (
              <p className="text-slate-500">Har bir sonni N ga bo‘lib, qoldiq 0 chiqquncha davom etamiz.</p>
            ) : (
              <>
                <p>
                  {groupDigits(n)} ÷ {groupDigits(d)} = {groupDigits(Math.floor(n / d))}, qoldiq{" "}
                  <b className={n % d === 0 ? "text-neon" : "text-rose-300"}>{groupDigits(n % d)}</b>
                </p>
                <p className="text-slate-500">bo‘lishlar soni: {groupDigits(tries)}</p>
              </>
            )}
          </div>
          <AnimatePresence>
            {found && (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-sm text-slate-200">
                {isPrimeN ? (
                  <>N ning o‘zi tub son ekan — u faqat 1 ga va o‘ziga bo‘linadi.</>
                ) : (
                  <>
                    <b className="text-neon">
                      {groupDigits(n)} = {groupDigits(d)} × {groupDigits(n / d)}
                    </b>
                    <br />
                    <span className="text-xs text-slate-400">
                      {groupDigits(tries)} ta bo‘lish. Kalkulyatorda har biriga ~{SECONDS_PER_DIVISION} soniya ketsa — {humanDuration(tries * SECONDS_PER_DIVISION)}.
                    </span>
                  </>
                )}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-lab-3 p-4">
        <p className="text-sm font-semibold text-white">Haqiqiy o‘lchamlar (kitobdagi baholar)</p>
        <div className="mt-3 space-y-3">
          {SCALE.map((s) => (
            <div key={s.who + s.n} className="text-xs">
              <div className="flex flex-wrap justify-between gap-2 text-slate-400">
                <span>
                  <b className="font-mono text-amber">N ≈ {s.n}</b> · {s.who}
                </span>
                <span className="font-mono text-slate-200">{s.label}</span>
              </div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-lab-3">
                <motion.div
                  className={`h-full rounded-full ${s.sec < 60 ? "bg-rose-400" : "bg-neon"}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(3, (Math.log10(s.sec) / logMax) * 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
          Shkala logarifmik: har bir bo‘linma vaqtning o‘n barobar ortishi. Qizil — xavfli darajada tez, yashil — amalda buzib bo‘lmaydi.
        </p>
      </div>
    </div>
  );
}
