"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { MORSE, vigenere } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const UNIT = 32; // ms
const KEY = "IPAK";

type Ev = { on: boolean; dur: number; char: number };

function schedule(text: string): Ev[] {
  const evs: Ev[] = [];
  text.split("").forEach((ch, ci) => {
    if (ch === " ") {
      evs.push({ on: false, dur: UNIT * 4, char: ci });
      return;
    }
    const code = MORSE[ch];
    if (!code) return;
    code.split("").forEach((s, si) => {
      evs.push({ on: true, dur: s === "." ? UNIT : UNIT * 3, char: ci });
      evs.push({ on: false, dur: si === code.length - 1 ? UNIT * 3 : UNIT, char: ci });
    });
  });
  return evs;
}

/** Telegraf: xabar simdan o‘tadi, telegrafchi esa uni yozib oladi — shifrlanmagan bo‘lsa, o‘qiydi ham. */
export function Telegraph() {
  const [msg, setMsg] = useState("Paxta narxi oshdi tezda sotib ol");
  const [secure, setSecure] = useState(false);
  const [sound, setSound] = useState(false);
  const [i, setI] = useState(-1); // joriy hodisa
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const clean = msg.toUpperCase().replace(/[^A-Z0-9 ]/g, "").replace(/\s+/g, " ").trim().slice(0, 48);
  const wire = secure ? vigenere(clean, KEY) : clean;
  const evs = useMemo(() => schedule(wire), [wire]);
  const running = i >= 0 && i < evs.length;
  const cur = running ? evs[i] : null;
  const shown = i < 0 ? 0 : i >= evs.length ? wire.length : evs[i].char;
  const morseShown = wire
    .slice(0, shown)
    .split("")
    .map((c) => (c === " " ? "/" : MORSE[c] ?? ""))
    .join(" ");

  useEffect(() => {
    if (!cur) return;
    const g = audio.current;
    if (g) g.gain.gain.setTargetAtTime(cur.on ? 0.12 : 0, g.ctx.currentTime, 0.004);
    const t = setTimeout(() => setI((x) => x + 1), cur.dur);
    return () => clearTimeout(t);
  }, [cur]);

  useEffect(() => {
    if (!running && audio.current) audio.current.gain.gain.setTargetAtTime(0, audio.current.ctx.currentTime, 0.01);
  }, [running]);

  useEffect(() => () => void audio.current?.ctx.close(), []);

  const send = () => {
    if (sound && !audio.current) {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 620;
      gain.gain.value = 0;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      audio.current = { ctx, gain };
    }
    setI(0);
  };

  const finished = i >= evs.length && evs.length > 0;
  const lit = cur?.on ?? false;

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="block min-w-60 flex-1 text-sm text-slate-400">
          Telegramma matni:
          <input
            value={msg}
            maxLength={48}
            disabled={running}
            onChange={(e) => {
              setMsg(e.target.value);
              setI(-1);
            }}
            className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
          />
        </label>
        <LabButton onClick={send} disabled={running || !wire}>
          ⚡ Yuborish
        </LabButton>
      </div>
      <div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-300">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={secure}
            disabled={running}
            onChange={(e) => {
              setSecure(e.target.checked);
              setI(-1);
            }}
            className="accent-neon"
          />
          Yuborishdan oldin Vijener bilan shifrlash (kalit: <span className="font-mono text-amber">{KEY}</span>)
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={sound} disabled={running} onChange={(e) => setSound(e.target.checked)} className="accent-neon" />
          Ovoz
        </label>
      </div>

      {/* Sahna */}
      <svg viewBox="0 0 640 170" className="mt-5 w-full" role="img" aria-label="Telegraf liniyasi">
        {/* simlar va ustunlar */}
        {[120, 230, 410, 520].map((x) => (
          <g key={x}>
            <line x1={x} y1="58" x2={x} y2="140" stroke="#4b3a2a" strokeWidth="4" />
            <line x1={x - 10} y1="62" x2={x + 10} y2="62" stroke="#4b3a2a" strokeWidth="3" />
          </g>
        ))}
        <path d="M70 70 Q 175 82 280 70 Q 360 60 360 70 Q 465 82 570 70" fill="none" stroke={lit ? "#5eead4" : "#475569"} strokeWidth={lit ? 3 : 2} />
        {lit && (
          <motion.circle
            key={i}
            r="5"
            fill="#5eead4"
            initial={{ cx: 70, cy: 70 }}
            animate={{ cx: 570, cy: 70 }}
            transition={{ duration: 0.5, ease: "linear" }}
          />
        )}
        {/* stansiyalar */}
        <g>
          <rect x="18" y="70" width="64" height="70" rx="4" fill="#232a36" />
          <path d="M14 72 L50 48 L86 72 Z" fill="#334155" />
          <text x="50" y="160" textAnchor="middle" fontSize="12" fill="#94a3b8">Yuboruvchi</text>
        </g>
        <g>
          <rect x="300" y="78" width="80" height="62" rx="4" fill="#3b2a1a" />
          <circle cx="340" cy="100" r="11" fill="#d39b72" />
          <rect x="327" y="111" width="26" height="22" rx="5" fill="#64748b" />
          <circle cx="360" cy="125" r="4" fill={lit ? "#fbbf24" : "#78350f"} />
          <text x="340" y="160" textAnchor="middle" fontSize="12" fill="#94a3b8">Telegrafchi</text>
        </g>
        <g>
          <rect x="558" y="70" width="64" height="70" rx="4" fill="#232a36" />
          <path d="M554 72 L590 48 L626 72 Z" fill="#334155" />
          <circle cx="590" cy="100" r="9" fill={lit ? "#5eead4" : "#1e293b"} />
          <text x="590" y="160" textAnchor="middle" fontSize="12" fill="#94a3b8">Qabul qiluvchi</text>
        </g>
      </svg>

      <div className="mt-2 rounded-lg bg-lab-2 p-3 font-mono text-xs break-all text-slate-400">
        <span className="text-slate-500">Simdagi signal: </span>
        {morseShown || "…"}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl border p-4 ${finished ? (secure ? "border-neon/40 bg-neon/5" : "border-rose-400/40 bg-rose-400/5") : "border-lab-3 bg-lab-2"}`}>
          <p className="text-xs tracking-wider text-slate-500 uppercase">Telegrafchining daftari</p>
          <p className="mt-2 min-h-7 font-mono text-lg tracking-wider break-all text-white">{wire.slice(0, shown)}</p>
          {finished && (
            <p className={`mt-2 text-sm ${secure ? "text-neon" : "text-rose-300"}`}>
              {secure
                ? "Telegrafchi har bir harfni yozib oldi, lekin hech narsani tushunmadi."
                : "Telegrafchi xabarni o‘qidi. Endi u raqobatchiga sotishi mumkin!"}
            </p>
          )}
        </div>
        <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Qabul qiluvchi o‘qiydi</p>
          <p className="mt-2 min-h-7 font-mono text-lg break-all text-neon">
            {finished ? (secure ? vigenere(wire, KEY, true) : wire.toLowerCase()) : ""}
          </p>
          {finished && secure && <p className="mt-2 text-sm text-slate-400">Kalitni bilgani uchun xabarni ochdi.</p>}
        </div>
      </div>
    </div>
  );
}
