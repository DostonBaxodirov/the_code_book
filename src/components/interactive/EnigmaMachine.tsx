"use client";

import { motion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { LabButton } from "@/components/ui/Lab";
import {
  AZ,
  BOOK_DAY_KEY,
  KEYBOARD_ROWS,
  ROTORS,
  parsePlugs,
  plugMap,
  posToString,
  stepPos,
  traceLetter,
  type Order,
  type Pos,
} from "@/lib/enigma";

const PRESETS = [
  { label: "Kitobdagi kun kaliti", order: BOOK_DAY_KEY.order, pos: BOOK_DAY_KEY.pos, plugs: BOOK_DAY_KEY.plugs.join(" ") },
  { label: "Toza: I–II–III, AAA, platasiz", order: [0, 1, 2] as Order, pos: [0, 0, 0] as Pos, plugs: "" },
];

const group5 = (s: string) => s.replace(/(.{5})/g, "$1 ").trim();

/** To‘liq Enigma I simulyatori: 5 tadan 3 rotor, boshlang‘ich holat, kommutatsiya platasi. */
export function EnigmaMachine() {
  const [order, setOrder] = useState<Order>(BOOK_DAY_KEY.order);
  const [start, setStart] = useState<Pos>(BOOK_DAY_KEY.pos);
  const [plugText, setPlugText] = useState(BOOK_DAY_KEY.plugs.join(" "));
  const [input, setInput] = useState("");

  const plugs = parsePlugs(plugText).slice(0, 10);
  const plug = plugMap(plugs);

  let pos: Pos = start;
  let out = "";
  let lastTrace: number[] | null = null;
  for (const ch of input) {
    pos = stepPos(order, pos);
    lastTrace = traceLetter(order, pos, plug, AZ.indexOf(ch));
    out += AZ[lastTrace[9]];
  }
  const lit = lastTrace ? lastTrace[9] : -1;
  const pressed = lastTrace ? lastTrace[0] : -1;

  function type(ch: string) {
    setInput((s) => (s.length >= 250 ? s : s + ch));
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k)) {
      e.preventDefault();
      type(k);
    } else if (e.key === "Backspace") {
      e.preventDefault();
      setInput((s) => s.slice(0, -1));
    }
  }

  function setRotor(slot: number, r: number) {
    const o = [...order] as [number, number, number];
    const other = o.indexOf(r);
    if (other >= 0) o[other] = o[slot];
    o[slot] = r;
    setOrder(o);
    setInput("");
  }

  function nudge(slot: number, d: number) {
    const next: [number, number, number] = [start[0], start[1], start[2]];
    next[slot] = (next[slot] + d + 26) % 26;
    setStart(next);
    setInput("");
  }

  const stageLabels = ["tugma", "plata", `${ROTORS[order[2]].name}`, `${ROTORS[order[1]].name}`, `${ROTORS[order[0]].name}`, "reflektor", `${ROTORS[order[0]].name}`, `${ROTORS[order[1]].name}`, `${ROTORS[order[2]].name}`, "plata → chiroq"];

  return (
    <div tabIndex={0} onKeyDown={onKey} className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-neon/40">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <LabButton
            key={p.label}
            variant="ghost"
            onClick={() => {
              setOrder(p.order);
              setStart(p.pos);
              setPlugText(p.plugs);
              setInput("");
            }}
          >
            {p.label}
          </LabButton>
        ))}
      </div>

      {/* rotorlar */}
      <div className="mt-5 rounded-2xl border border-lab-3 bg-[#0b0d12] p-4">
        <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-8">
          {[0, 1, 2].map((slot) => (
            <div key={slot} className="flex flex-col items-center gap-1.5">
              <span className="text-[0.65rem] tracking-wider text-slate-500 uppercase">{["chap", "o‘rta", "o‘ng (tez)"][slot]}</span>
              <select
                value={order[slot]}
                onChange={(e) => setRotor(slot, Number(e.target.value))}
                className="rounded-md border border-lab-3 bg-lab-2 px-2 py-1 font-mono text-sm text-slate-100"
                aria-label={`${slot + 1}-uyachadagi rotor`}
              >
                {ROTORS.map((r, i) => (
                  <option key={r.name} value={i}>
                    {r.name}
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => nudge(slot, 1)} className="text-slate-400 hover:text-neon" aria-label="Oldinga">
                ▲
              </button>
              <div className="relative flex h-14 w-12 items-center justify-center overflow-hidden rounded-md bg-gradient-to-b from-slate-400 via-white to-slate-400 shadow-inner">
                <motion.span key={pos[slot]} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-mono text-3xl font-bold text-lab">
                  {AZ[pos[slot]]}
                </motion.span>
              </div>
              <button type="button" onClick={() => nudge(slot, -1)} className="text-slate-400 hover:text-neon" aria-label="Orqaga">
                ▼
              </button>
            </div>
          ))}
          <div className="text-xs leading-relaxed text-slate-400">
            Boshlang‘ich holat: <b className="font-mono text-amber">{posToString(start)}</b>
            <br />
            Hozirgi holat: <b className="font-mono text-neon">{posToString(pos)}</b>
          </div>
        </div>

        {/* chiroqlar */}
        <div className="mt-5 space-y-1.5">
          {KEYBOARD_ROWS.map((row) => (
            <div key={row} className="flex justify-center gap-1.5">
              {row.split("").map((ch) => {
                const on = AZ.indexOf(ch) === lit;
                return (
                  <motion.span
                    key={ch + (on ? input.length : "")}
                    initial={on ? { scale: 1.25 } : false}
                    animate={{ scale: 1 }}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-sm sm:h-9 sm:w-9 ${
                      on ? "border-amber bg-amber font-bold text-lab shadow-[0_0_18px_rgba(251,191,36,0.8)]" : "border-slate-700 bg-lab-2 text-slate-500"
                    }`}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </div>
          ))}
        </div>

        {/* klaviatura */}
        <div className="mt-5 space-y-1.5">
          {KEYBOARD_ROWS.map((row) => (
            <div key={row} className="flex justify-center gap-1.5">
              {row.split("").map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => type(ch)}
                  className={`h-8 w-8 rounded-full border-2 font-mono text-sm text-white transition active:scale-90 sm:h-9 sm:w-9 ${
                    AZ.indexOf(ch) === pressed ? "border-neon bg-lab-3" : "border-slate-500 bg-lab-2 hover:border-neon"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* plata */}
      <label className="mt-4 block text-sm text-slate-400">
        Kommutatsiya platasi (ko‘pi bilan 10 kabel):
        <input
          value={plugText}
          onChange={(e) => {
            setPlugText(e.target.value);
            setInput("");
          }}
          placeholder="masalan: AL PR TD"
          className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono tracking-wider text-slate-100 uppercase outline-none focus:border-neon/60"
        />
      </label>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {plugs.length === 0 && <span className="text-xs text-slate-500">kabel ulanmagan</span>}
        {plugs.map((p) => (
          <span key={p} className="rounded-full border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-xs text-amber">
            {p[0]} ⟷ {p[1]}
          </span>
        ))}
      </div>

      {/* lenta */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Kiritilgan</p>
          <p className="mt-2 min-h-7 font-mono break-all text-slate-200">{group5(input) || <span className="text-sm text-slate-500">klaviaturada yozing (kompyuter klaviaturasi ham ishlaydi)</span>}</p>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Chiroqlarda yongan</p>
          <p className="mt-2 min-h-7 font-mono font-bold break-all text-amber">{group5(out)}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <LabButton onClick={() => setInput(out)} disabled={!out}>
          Natijani boshlang‘ich holatdan qayta yozish
        </LabButton>
        <LabButton variant="ghost" onClick={() => setInput((s) => s.slice(0, -1))} disabled={!input}>
          ⌫ Oxirgi harf
        </LabButton>
        <LabButton variant="ghost" onClick={() => setInput("")} disabled={!input}>
          Tozalash
        </LabButton>
      </div>

      {lastTrace && (
        <div className="mt-5 rounded-xl border border-lab-3 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Oxirgi harfning elektr yo‘li</p>
          <div className="mt-3 flex flex-wrap items-center gap-1 font-mono text-sm">
            {lastTrace.map((c, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className={`flex flex-col items-center rounded-md px-1.5 py-1 ${i === 0 ? "bg-neon/15 text-neon" : i === 9 ? "bg-amber/20 text-amber" : i === 5 ? "bg-fuchsia-400/15 text-fuchsia-300" : "bg-lab-3 text-slate-200"}`}>
                  <b>{AZ[c]}</b>
                  <span className="text-[0.55rem] text-slate-500">{stageLabels[i]}</span>
                </span>
                {i < 9 && <span className="text-slate-600">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
