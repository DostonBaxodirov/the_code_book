"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Step = { t: string; d: number; scales: boolean };

const MACHINE: Step[] = [
  { t: "Xabarni mashinaga harfma-harf terish", d: 12, scales: true },
  { t: "Chiqqan shifrmatnni qog‘ozga ko‘chirish", d: 6, scales: true },
  { t: "Radist shifrmatnni uzatadi", d: 4, scales: true },
  { t: "Qabul qilib, shifr mutaxassisiga yetkazish", d: 6, scales: false },
  { t: "Kun kalitini topib, mashinani sozlash", d: 8, scales: false },
  { t: "Harfma-harf ochib, matnni yozish", d: 14, scales: true },
];
const NAVAJO: Step[] = [
  { t: "Inglizchadan navaxochaga og‘zaki o‘girish", d: 0.6, scales: true },
  { t: "Radioda aytish", d: 0.8, scales: true },
  { t: "Eshitib, inglizchaga qaytarish", d: 0.8, scales: true },
];
const LENGTHS = [
  { f: 1, label: "Qisqa (10 so‘z)" },
  { f: 2, label: "O‘rta (20 so‘z)" },
  { f: 3, label: "Uzun (30 so‘z)" },
];
const DEADLINE = 10; // daqiqa: shundan keyin xabar kech qoladi

type Seg = { t: string; d: number; phase: string; start: number };
function plan(steps: Step[], f: number): Seg[] {
  const segs: Seg[] = [];
  let acc = 0;
  for (const phase of ["xabar", "javob"]) {
    for (const s of steps) {
      const d = s.d * (s.scales ? f : 1);
      segs.push({ t: s.t, d, phase, start: acc });
      acc += d;
    }
  }
  return segs;
}
const total = (segs: Seg[]) => segs.reduce((a, s) => a + s.d, 0);
const fmt = (m: number) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}`;

function Lane({ name, icon, segs, t, axis, color }: { name: string; icon: string; segs: Seg[]; t: number; axis: number; color: string }) {
  const end = total(segs);
  const cur = t > 0 ? segs.find((s) => t >= s.start && t < s.start + s.d) : undefined;
  const done = t >= end;
  return (
    <div className="rounded-xl bg-lab-2 p-4">
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-semibold text-white">
          {icon} {name}
        </p>
        <p className={`font-mono text-sm ${done ? color : "text-slate-500"}`}>{done ? `✔ ${end >= 60 ? `${fmt(end)} soat` : `${end.toFixed(1).replace(".", ",")} daq`}` : "…"}</p>
      </div>
      <div className="relative mt-3 h-5 overflow-hidden rounded bg-lab-3">
        {segs.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-y-0 border-r border-lab ${s.phase === "xabar" ? "bg-white/5" : "bg-white/10"}`}
            style={{ left: `${(s.start / axis) * 100}%`, width: `${(s.d / axis) * 100}%` }}
          />
        ))}
        <motion.div className={`absolute inset-y-0 left-0 opacity-80 ${color === "text-neon" ? "bg-neon" : "bg-amber"}`} animate={{ width: `${(Math.min(t, end) / axis) * 100}%` }} transition={{ duration: 0.05, ease: "linear" }} />
        <div className="absolute inset-y-0 w-0.5 bg-rose-400" style={{ left: `${(DEADLINE / axis) * 100}%` }} />
      </div>
      <p className="mt-2 min-h-5 text-xs text-slate-400">
        {done ? (color === "text-neon" ? "Javob olindi — «roger»!" : "Nihoyat javob ochildi.") : cur ? `${cur.phase === "xabar" ? "Xabar" : "Javob"}: ${cur.t}` : "Start kutilmoqda"}
      </p>
    </div>
  );
}

/** Gvadalkanaldagi poyga: shifr mashinasi va navaxo kod so‘zlovchisi. */
export function SpeedRace() {
  const [f, setF] = useState(1);
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);

  const mSegs = plan(MACHINE, f);
  const nSegs = plan(NAVAJO, f);
  const axis = total(mSegs);
  const speed = 12 * f; // simulyatsiya daqiqasi / soniya

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      const nt = Math.min(axis, t + speed * 0.05);
      setT(nt);
      if (nt >= axis) setRunning(false);
    }, 50);
    return () => clearTimeout(id);
  }, [running, t, axis, speed]);

  function start() {
    setT(0);
    setRunning(true);
  }

  const finished = t >= axis;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {LENGTHS.map((l) => (
          <button
            key={l.f}
            type="button"
            disabled={running}
            onClick={() => {
              setF(l.f);
              setT(0);
            }}
            className={`rounded-full border px-3 py-1 text-xs transition disabled:opacity-50 ${f === l.f ? "border-neon bg-neon/15 text-neon" : "border-lab-3 text-slate-400 hover:text-white"}`}
          >
            {l.label}
          </button>
        ))}
        <span className="ml-auto font-mono text-2xl text-white tabular-nums">⏱ {fmt(t)}</span>
      </div>

      <div className="mt-4 space-y-3">
        <Lane name="«Oq kod» — shifr mashinasi" icon="⚙️" segs={mSegs} t={t} axis={axis} color="text-amber" />
        <Lane name="Navaxo kod so‘zlovchisi" icon="🎙️" segs={nSegs} t={t} axis={axis} color="text-neon" />
      </div>
      <p className="mt-2 text-xs text-slate-500">
        <span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-rose-400 align-middle" /> {DEADLINE}-daqiqa: jangda bundan kech kelgan buyruq foydasiz — artilleriya allaqachon boshqa
        joyni o‘qqa tutgan bo‘ladi. Vaqtlar taxminiy.
      </p>

      <div className="mt-4 flex gap-2">
        <LabButton onClick={start} disabled={running}>
          {t === 0 ? "▶ Poygani boshlash" : "↺ Qayta boshlash"}
        </LabButton>
        {running && (
          <LabButton variant="ghost" onClick={() => setT(axis)}>
            ⏩ Oxiriga
          </LabButton>
        )}
      </div>

      {finished && (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm leading-relaxed text-slate-300">
          Navaxo javobni <b className="text-neon">{total(nSegs).toFixed(1).replace(".", ",")} daqiqada</b> oldi, mashina esa{" "}
          <b className="text-amber">{fmt(axis)}</b> soatda. Polkovnik «oq silindr» haqida boshqa gapirmadi — trubkasini tutatdi-yu, indamay chiqib ketdi.
        </motion.p>
      )}
    </div>
  );
}
