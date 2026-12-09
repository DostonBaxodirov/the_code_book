"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { modPow } from "@/lib/rsa";

type Mode = "paint" | "numbers";
type RGB = [number, number, number];

const BASE: RGB = [250, 204, 21];
const A_COLORS: { name: string; c: RGB }[] = [
  { name: "qizil", c: [220, 38, 38] },
  { name: "binafsha", c: [147, 51, 234] },
  { name: "to‘q sariq", c: [234, 88, 12] },
];
const B_COLORS: { name: string; c: RGB }[] = [
  { name: "ko‘k", c: [37, 99, 235] },
  { name: "feruza", c: [13, 148, 136] },
  { name: "pushti", c: [219, 39, 119] },
];

/**
 * Bo‘yoq «ulushlari»ni aralashtiradi. Bo‘yoqlar yorug‘likni yutgani uchun kanallarning vaznli geometrik
 * o‘rtachasi olinadi: shunda sariq + ko‘k kulrang emas, yashil beradi.
 */
function mix(parts: [RGB, number][]): RGB {
  const total = parts.reduce((s, [, w]) => s + w, 0);
  return [0, 1, 2].map((k) => Math.round(Math.exp(parts.reduce((s, [c, w]) => s + Math.log(Math.max(1, c[k])) * w, 0) / total))) as RGB;
}
const css = (c: RGB) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
const dist = (x: RGB, y: RGB) => Math.round(Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]));

const P = 23;
const G = 5;

function Blob({ c, label, small }: { c: RGB; label: string; small?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, backgroundColor: css(c) }}
        className={`${small ? "h-9 w-9" : "h-12 w-12"} rounded-full border-2 border-white/20 shadow-lg`}
      />
      <span className="text-[10px] leading-tight text-slate-400">{label}</span>
    </div>
  );
}

/** Kalit almashuvi (Diffi–Hellman–Merkle): bo‘yoqlar va soat arifmetikasi bilan. */
export function PaintExchange() {
  const [mode, setMode] = useState<Mode>("paint");
  const [step, setStep] = useState(0);
  const [ai, setAi] = useState(0);
  const [bi, setBi] = useState(0);
  const [a, setA] = useState(6);
  const [b, setB] = useState(15);
  const [eveTable, setEveTable] = useState(false);

  const ac = A_COLORS[ai].c;
  const bc = B_COLORS[bi].c;
  const mixA = mix([
    [BASE, 1],
    [ac, 1],
  ]);
  const mixB = mix([
    [BASE, 1],
    [bc, 1],
  ]);
  const final = mix([
    [BASE, 1],
    [ac, 1],
    [bc, 1],
  ]);
  const eve = mix([
    [BASE, 2],
    [ac, 1],
    [bc, 1],
  ]);

  const A = modPow(G, a, P);
  const B = modPow(G, b, P);
  const sA = modPow(B, a, P);
  const sB = modPow(A, b, P);
  const eveA = Array.from({ length: P - 1 }, (_, i) => i + 1).find((x) => modPow(G, x, P) === A)!;

  function reset(m: Mode = mode) {
    setMode(m);
    setStep(0);
    setEveTable(false);
  }

  const STEP_LABELS = ["1. Har kim o‘z sirini umumiy rangga qo‘shadi", "2. Aralashmalarni ochiq kanal orqali almashadi", "3. Olinganiga yana o‘z sirini qo‘shadi"];

  return (
    <div>
      <div className="inline-flex rounded-lg border border-lab-3 p-0.5 text-xs">
        {(
          [
            ["paint", "Bo‘yoqlar bilan"],
            ["numbers", "Raqamlar bilan (mod 23)"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" onClick={() => reset(id)} className={`rounded-md px-3 py-1.5 transition ${mode === id ? "bg-neon text-lab" : "text-slate-300"}`}>
            {label}
          </button>
        ))}
      </div>

      {mode === "paint" ? (
        <>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="text-rose-300">Alisaning siri:</span>
              {A_COLORS.map((x, i) => (
                <button key={x.name} type="button" title={x.name} onClick={() => {
                    setAi(i);
                    reset();
                  }} className={`h-6 w-6 rounded-full border-2 ${i === ai ? "border-white" : "border-transparent"}`} style={{ backgroundColor: css(x.c) }} />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sky-300">Bobning siri:</span>
              {B_COLORS.map((x, i) => (
                <button key={x.name} type="button" title={x.name} onClick={() => {
                    setBi(i);
                    reset();
                  }} className={`h-6 w-6 rounded-full border-2 ${i === bi ? "border-white" : "border-transparent"}`} style={{ backgroundColor: css(x.c) }} />
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-lab-3 bg-[#0b0e14] p-4">
            <div className="flex flex-col items-center gap-3 border-r border-lab-3 pr-2">
              <p className="text-xs text-rose-300">👩 Alisa</p>
              <Blob c={ac} label="siri" small />
              {step >= 1 && <Blob c={mixA} label="umumiy + sir" />}
              {step >= 3 && <Blob c={final} label="umumiy kalit" />}
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="text-xs text-slate-400">🕵️‍♀️ Ochiq kanal (Eva ko‘radi)</p>
              <Blob c={BASE} label="umumiy rang" small />
              {step >= 2 && (
                <div className="flex gap-3">
                  <Blob c={mixA} label="Alisadan" small />
                  <Blob c={mixB} label="Bobdan" small />
                </div>
              )}
            </div>
            <div className="flex flex-col items-center gap-3 border-l border-lab-3 pl-2">
              <p className="text-xs text-sky-300">👨 Bob</p>
              <Blob c={bc} label="siri" small />
              {step >= 1 && <Blob c={mixB} label="umumiy + sir" />}
              {step >= 3 && <Blob c={final} label="umumiy kalit" />}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="mt-4 grid gap-3 text-xs text-slate-400 sm:grid-cols-2">
            <label className="flex items-center gap-2">
              <span className="text-rose-300">Alisaning siri a =</span>
              <input type="range" min={1} max={22} value={a} onChange={(e) => {
                  setA(+e.target.value);
                  reset();
                }} className="flex-1 accent-rose-400" />
              <b className="w-6 font-mono text-white">{a}</b>
            </label>
            <label className="flex items-center gap-2">
              <span className="text-sky-300">Bobning siri b =</span>
              <input type="range" min={1} max={22} value={b} onChange={(e) => {
                  setB(+e.target.value);
                  reset();
                }} className="flex-1 accent-sky-400" />
              <b className="w-6 font-mono text-white">{b}</b>
            </label>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-lab-3 bg-[#0b0e14] p-4 font-mono text-xs">
            <div className="space-y-2 border-r border-lab-3 pr-2 text-slate-300">
              <p className="font-sans text-rose-300">👩 Alisa</p>
              <p>a = {a}</p>
              {step >= 1 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {G}
                  <sup>{a}</sup> mod {P} = <b className="text-rose-300">{A}</b>
                </motion.p>
              )}
              {step >= 3 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {B}
                  <sup>{a}</sup> mod {P} = <b className="text-neon">{sA}</b>
                </motion.p>
              )}
            </div>
            <div className="space-y-2 text-center text-slate-300">
              <p className="font-sans text-slate-400">🕵️‍♀️ Ochiq kanal</p>
              <p>
                g = {G}, p = {P}
              </p>
              {step >= 2 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  A = <span className="text-rose-300">{A}</span>, B = <span className="text-sky-300">{B}</span>
                </motion.p>
              )}
            </div>
            <div className="space-y-2 border-l border-lab-3 pl-2 text-right text-slate-300">
              <p className="font-sans text-sky-300">👨 Bob</p>
              <p>b = {b}</p>
              {step >= 1 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {G}
                  <sup>{b}</sup> mod {P} = <b className="text-sky-300">{B}</b>
                </motion.p>
              )}
              {step >= 3 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {A}
                  <sup>{b}</sup> mod {P} = <b className="text-neon">{sB}</b>
                </motion.p>
              )}
            </div>
          </div>
        </>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <LabButton onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={step >= 3}>
          {step < 3 ? `${STEP_LABELS[step]} →` : "Kalit tayyor"}
        </LabButton>
        <LabButton variant="ghost" onClick={() => reset()}>
          ↺ Boshidan
        </LabButton>
      </div>

      <AnimatePresence>
        {step >= 3 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-neon/30 bg-neon/5 p-4 text-sm leading-relaxed text-slate-300">
            {mode === "paint" ? (
              <>
                <p>
                  <b className="text-neon">Ikkalasida bir xil rang!</b> Ikkala aralashma ham umumiy rang + Alisaning siri + Bobning siridan iborat — faqat aralashtirish tartibi
                  har xil.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <Blob c={final} label="Alisa va Bobning kaliti" />
                  <span className="text-slate-500">≠</span>
                  <Blob c={eve} label="Eva: ikki aralashmani qo‘shdi" />
                  <p className="min-w-0 flex-1 text-xs text-slate-400">
                    Eva ikkala aralashmani ko‘rdi, lekin ularni qo‘shsa, umumiy rang ikki marta tushib qoladi (farq: {dist(final, eve)}). Sirni aralashmadan ajratib olish
                    esa — bo‘yoqni «ajratish» bilan barobar.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  <b className="text-neon">Ikkalasida {sA}!</b> (5<sup>b</sup>)<sup>a</sup> va (5<sup>a</sup>)<sup>b</sup> — ikkalasi ham 5<sup>a·b</sup> (mod 23). Sirlar
                  hech qachon kanalga chiqmadi.
                </p>
                {!eveTable ? (
                  <div className="mt-3">
                    <LabButton variant="ghost" onClick={() => setEveTable(true)}>
                      🕵️‍♀️ Eva jadval tuzib ko‘rsin
                    </LabButton>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3">
                    <div className="flex flex-wrap gap-1 font-mono text-[10px]">
                      {Array.from({ length: P - 1 }, (_, i) => i + 1).map((x) => (
                        <span key={x} className={`rounded px-1 py-0.5 ${x === eveA ? "bg-amber text-lab" : "bg-lab-2 text-slate-400"}`}>
                          5<sup>{x}</sup>={modPow(G, x, P)}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-slate-400">
                      Eva 5ˣ (mod 23) jadvalini tuzib, A = {A} qayerda chiqishini topdi: a = {eveA}. p kichik bo‘lgani uchun 22 qator yetdi. Haqiqiy kalit almashuvida p
                      yuzlab xonali — jadval koinot umridan uzoqroq cho‘ziladi.
                    </p>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
