"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CartoucheView } from "@/components/interactive/CartoucheView";
import { mulberry32 } from "@/lib/cipher";
import { PTOLEMY } from "@/lib/hieroglyphs";

type Reg = "hiero" | "demotic" | "greek";

const STONE = "M58 96 L104 44 L176 62 L238 22 L318 50 L346 112 L352 300 L360 452 L322 500 L64 504 L46 300 L50 150 Z";
const FULL = "M44 20 L360 20 L360 504 L44 504 Z";
const X0 = 50;
const X1 = 356;
const LW = X1 - X0;

const GLYPHS = "𓀀𓁐𓂀𓂋𓂝𓃀𓃭𓄿𓅓𓅱𓆓𓆑𓇋𓇌𓇳𓈖𓉐𓊃𓊪𓋴𓌳𓍯𓎛𓏏𓏤𓐍𓆇𓎡𓈎𓂧";
const GLYPH_ARR = Array.from(GLYPHS);
const GREEK = "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ";

const H_LINES = 14;
const D_LINES = 32;
const G_LINES = 54;
const H_Y0 = 76;
const H_H = 128;
const D_Y0 = 214;
const D_H = 128;
const G_Y0 = 352;
const G_H = 146;

const rnd = mulberry32(196);
const HIERO_ROWS = Array.from({ length: H_LINES }, () => Array.from({ length: 26 }, () => GLYPH_ARR[Math.floor(rnd() * GLYPH_ARR.length)]).join(""));
const DEMOTIC_ROWS = Array.from({ length: D_LINES }, (_, i) => {
  const y = D_Y0 + (i + 0.5) * (D_H / D_LINES);
  let d = `M${X0} ${y.toFixed(1)}`;
  for (let xx = X0; xx < X1; xx += 6) d += ` q3 ${(rnd() * 4 - 2).toFixed(1)} 6 0`;
  return d;
});
const GREEK_CHARS = 84;
const GREEK_ROWS = Array.from({ length: G_LINES }, () =>
  Array.from({ length: GREEK_CHARS }, () => (rnd() < 0.16 ? " " : GREEK[Math.floor(rnd() * GREEK.length)])).join(""),
);

/** Kartushlar: iyeroglif qatori va x joyi; yunoncha 27–54-qatorlarga mos keladi. */
const CARTOUCHES = [
  { h: 2, x: 220, long: false },
  { h: 5, x: 120, long: true },
  { h: 6, x: 250, long: false },
  { h: 9, x: 90, long: false },
  { h: 11, x: 200, long: true },
  { h: 13, x: 150, long: false },
];
const WORD = "ΠΤΟΛΕΜΑΙΟΣ";

const INFO: Record<Reg, { t: string; d: string; lines: string }> = {
  hiero: { t: "Iyerogliflar", lines: "14 qator saqlangan", d: "Eng ko‘p shikastlangan qism: qatorlarning yarmi butunlay yo‘q, qolgan 14 tasi ham chala. Ular yunoncha matnning oxirgi 28 qatoriga to‘g‘ri keladi." },
  demotic: { t: "Demotika", lines: "32 qator", d: "Birinchi 14 qatorning boshi shikastlangan. Iyerogliflar kabi o‘ngdan chapga yoziladi." },
  greek: { t: "Qadimgi yunon tili", lines: "54 qator", d: "Olimlar bemalol o‘qiy oladigan qism — bu «ochiq matn». Oxirgi 26 qatori shikastlangan." },
};

/** Rozetta toshi: uch yozuv, shikastlar va kartushlar. */
export function RosettaStone() {
  const [reg, setReg] = useState<Reg | null>(null);
  const [cart, setCart] = useState<number | null>(null);
  const [damage, setDamage] = useState(false);

  const c = cart !== null ? CARTOUCHES[cart] : null;
  const hy = (h: number) => H_Y0 + (h + 0.5) * (H_H / H_LINES);
  const gLine = c ? 26 + c.h * 2 : -1;
  const gy = (g: number) => G_Y0 + (g + 0.5) * (G_H / G_LINES);
  const wordAt = 30;
  const cw = LW / GREEK_CHARS;

  function pickReg(r: Reg) {
    setReg(r);
    if (r !== "hiero") setCart(null);
  }

  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,22rem)_1fr]">
      <div className="min-w-0">
        <svg viewBox="0 0 404 524" className="block w-full">
          <defs>
            <clipPath id="stone-clip">
              <path d={STONE} />
            </clipPath>
            <linearGradient id="stone-fill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#3b3f48" />
              <stop offset="1" stopColor="#1f232b" />
            </linearGradient>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#f43f5e" strokeOpacity="0.5" strokeWidth="2" />
            </pattern>
          </defs>

          {damage && (
            <g>
              <path d={FULL} fill="url(#hatch)" opacity={0.6} />
              <path d={FULL} fill="none" stroke="#f43f5e" strokeDasharray="5 5" />
            </g>
          )}
          <path d={STONE} fill="url(#stone-fill)" stroke="#64748b" strokeWidth={1.5} />

          <g clipPath="url(#stone-clip)">
            {/* registrlarni tanlash uchun fon */}
            {(
              [
                ["hiero", H_Y0 - 4, H_H + 8],
                ["demotic", D_Y0 - 4, D_H + 8],
                ["greek", G_Y0 - 4, G_H + 8],
              ] as const
            ).map(([r, y, h]) => (
              <rect
                key={r}
                x={40}
                y={y}
                width={330}
                height={h}
                fill={reg === r ? "#5eead4" : "transparent"}
                opacity={0.08}
                className="cursor-pointer"
                onClick={() => pickReg(r)}
              />
            ))}

            {HIERO_ROWS.map((row, i) => (
              <text key={`h${i}`} x={X0} y={hy(i) + 3.5} textLength={LW} lengthAdjust="spacingAndGlyphs" fontSize={8.4} fill="#e2e8f0" opacity={0.55} style={{ fontFamily: "var(--font-hiero)" }} pointerEvents="none">
                {row}
              </text>
            ))}
            {DEMOTIC_ROWS.map((d, i) => (
              <path key={`d${i}`} d={d} stroke="#e2e8f0" strokeOpacity={0.4} strokeWidth={1.1} fill="none" pointerEvents="none" />
            ))}
            {GREEK_ROWS.map((row, i) =>
              i === gLine ? (
                <g key={`g${i}`} pointerEvents="none">
                  <text x={X0} y={gy(i) + 1.4} textLength={wordAt * cw} lengthAdjust="spacingAndGlyphs" fontSize={2.9} fill="#e2e8f0" opacity={0.5}>
                    {row.slice(0, wordAt)}
                  </text>
                  <rect x={X0 + wordAt * cw - 1} y={gy(i) - 3} width={WORD.length * cw + 2} height={5.4} rx={1} fill="#fbbf24" opacity={0.35} />
                  <text x={X0 + wordAt * cw} y={gy(i) + 1.4} textLength={WORD.length * cw} lengthAdjust="spacingAndGlyphs" fontSize={3.4} fill="#fde68a" fontWeight={700}>
                    {WORD}
                  </text>
                  <text x={X0 + (wordAt + WORD.length) * cw} y={gy(i) + 1.4} textLength={(GREEK_CHARS - wordAt - WORD.length) * cw} lengthAdjust="spacingAndGlyphs" fontSize={2.9} fill="#e2e8f0" opacity={0.5}>
                    {row.slice(wordAt + WORD.length)}
                  </text>
                </g>
              ) : (
                <text key={`g${i}`} x={X0} y={gy(i) + 1.4} textLength={LW} lengthAdjust="spacingAndGlyphs" fontSize={2.9} fill="#e2e8f0" opacity={0.45} pointerEvents="none">
                  {row}
                </text>
              ),
            )}

            {/* kartushlar */}
            {CARTOUCHES.map((k, i) => (
              <g
                key={`c${i}`}
                className="cursor-pointer"
                onClick={() => {
                  setReg("hiero");
                  setCart(i);
                }}
              >
                <motion.rect
                  x={k.x}
                  y={hy(k.h) - 5}
                  width={k.long ? 74 : 50}
                  height={10}
                  rx={5}
                  fill="#10131a"
                  stroke="#fbbf24"
                  strokeWidth={cart === i ? 2 : 1.2}
                  animate={cart === null ? { strokeOpacity: [1, 0.35, 1] } : { strokeOpacity: 1 }}
                  transition={cart === null ? { repeat: Infinity, duration: 1.8, delay: i * 0.2 } : {}}
                />
                <text x={k.x + 5} y={hy(k.h) + 3} fontSize={7.4} textLength={(k.long ? 74 : 50) - 10} lengthAdjust="spacingAndGlyphs" fill="#fde68a" style={{ fontFamily: "var(--font-hiero)" }}>
                  {k.long ? "𓊪𓏏𓍯𓃭𓐝𓇌𓋴𓋹𓆓𓍿𓊪𓏏𓎛𓌻" : "𓊪𓏏𓍯𓃭𓐝𓇌𓋴"}
                </text>
              </g>
            ))}
          </g>

          {/* kartush → yunoncha so‘z */}
          {c && (
            <motion.path
              key={cart}
              d={`M${c.x + 25} ${hy(c.h) + 5} C ${c.x + 25 - 160} ${hy(c.h) + 120}, ${X0 - 30} ${gy(gLine) - 80}, ${X0 + wordAt * cw} ${gy(gLine)}`}
              stroke="#fbbf24"
              strokeWidth={1.4}
              strokeDasharray="4 4"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9 }}
            />
          )}
        </svg>
      </div>

      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(INFO) as Reg[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => pickReg(r)}
              className={`rounded-full border px-3 py-1 text-xs transition ${reg === r ? "border-neon bg-neon/15 text-neon" : "border-lab-3 text-slate-400 hover:text-white"}`}
            >
              {INFO[r].t}
            </button>
          ))}
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <input type="checkbox" checked={damage} onChange={(e) => setDamage(e.target.checked)} /> Yo‘qolgan qismlar
          </label>
        </div>

        <AnimatePresence mode="wait">
          {c ? (
            <motion.div key={`c${cart}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-amber/40 bg-amber/5 p-4">
              <p className="text-xs tracking-wider text-amber uppercase">Kartush topildi</p>
              <div className="mt-3 flex justify-center">
                <CartoucheView c={PTOLEMY} />
              </div>
              <p className="mt-3 text-sm text-slate-300">
                Iyeroglif qismidagi bu oval halqa yunoncha matndagi <b className="font-mono text-amber">{WORD}</b> (Ptolemaios) ismi turgan joyga to‘g‘ri keladi.
                {c.long && " Bu uzun shakl: ism yoniga fir’avnning unvonlari ham qo‘shilgan."}
              </p>
              <p className="mt-2 text-xs text-slate-500">Bletchli tilida aytganda, bu tayyor krib: yunoncha so‘z ochiq matn, iyerogliflar esa shifrmatn.</p>
            </motion.div>
          ) : reg ? (
            <motion.div key={reg} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl bg-lab-2 p-4">
              <p className="font-display text-xl font-bold text-white">{INFO[reg].t}</p>
              <p className="font-mono text-xs text-neon">{INFO[reg].lines}</p>
              <p className="mt-2 text-sm text-slate-300">{INFO[reg].d}</p>
              {reg === "hiero" && <p className="mt-2 text-xs text-amber">Yonib-o‘chayotgan oval halqalarni bosing.</p>}
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl bg-lab-2 p-4 text-sm text-slate-400">
              Toshning uch qismidan birini bosing. Yuqorida — iyerogliflar, o‘rtada — demotika, pastda — yunoncha matn.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          {[
            ["≈ 1,2 m", "balandligi"],
            ["≈ 76 sm", "eni"],
            ["≈ 725 kg", "og‘irligi"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-lg bg-lab-2 p-2">
              <p className="font-mono text-base text-white">{v}</p>
              <p className="text-slate-500">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
