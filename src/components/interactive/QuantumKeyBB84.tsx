"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { LabButton } from "@/components/ui/Lab";
import { mulberry32 } from "@/lib/cipher";

type Basis = "+" | "x";
type Photon = { b: Basis; bit: 0 | 1 };

/** Qutblanish burchagi: + bazis: 0 → ↕ (90°), 1 → ↔ (0°); × bazis: 0 → ⤢ (45°), 1 → ⤡ (135°). */
const angleOf = (p: Photon) => (p.b === "+" ? (p.bit ? 0 : 90) : p.bit ? 135 : 45);

function PhotonIcon({ p, size = 18, tone = "#fbbf24" }: { p: Photon; size?: number; tone?: string }) {
  const a = (angleOf(p) * Math.PI) / 180;
  const dx = +(Math.cos(a) * 7).toFixed(2);
  const dy = +(Math.sin(a) * 7).toFixed(2);
  return (
    <svg viewBox="-10 -10 20 20" width={size} height={size} aria-hidden>
      <circle r={9} fill="none" stroke={tone} strokeOpacity={0.25} />
      <line x1={-dx} y1={dy} x2={dx} y2={-dy} stroke={tone} strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  );
}

function BasisIcon({ b }: { b: Basis }) {
  return <span className={`font-mono text-sm ${b === "+" ? "text-sky-300" : "text-fuchsia-300"}`}>{b === "+" ? "+" : "×"}</span>;
}

const PHOTONS: Photon[] = [
  { b: "+", bit: 0 },
  { b: "+", bit: 1 },
  { b: "x", bit: 0 },
  { b: "x", bit: 1 },
];

const N = 24;

function makeRun(seed: number, eve: boolean) {
  const rA = mulberry32(seed * 31 + 1);
  const rE = mulberry32(seed * 31 + 2);
  const rM = mulberry32(seed * 31 + 3);
  const rows = Array.from({ length: N }, () => {
    const aBit = (rA() < 0.5 ? 0 : 1) as 0 | 1;
    const aB: Basis = rA() < 0.5 ? "+" : "x";
    const bB: Basis = rA() < 0.5 ? "+" : "x";
    const eB: Basis = rE() < 0.5 ? "+" : "x";
    const eCoin = rE();
    const bCoin = rM();
    return { aBit, aB, bB, eB, eCoin, bCoin };
  });
  return rows.map((r) => {
    let photon: Photon = { b: r.aB, bit: r.aBit };
    let eBit: 0 | 1 | null = null;
    if (eve) {
      eBit = r.eB === photon.b ? photon.bit : r.eCoin < 0.5 ? 0 : 1;
      photon = { b: r.eB, bit: eBit };
    }
    const bBit = (r.bB === photon.b ? photon.bit : r.bCoin < 0.5 ? 0 : 1) as 0 | 1;
    return { ...r, sent: { b: r.aB, bit: r.aBit } as Photon, eBit, bBit, match: r.aB === r.bB };
  });
}

const STEPS = ["Alisa fotonlarni yuboradi", "Bob o‘lchaydi", "Bazislarni ochiq solishtirish", "Tekshiruv: Eva bormi?"];

/** BB84: qutblangan fotonlar bilan kvant kalit taqsimlash (soddalashtirilgan). */
export function QuantumKeyBB84() {
  const [mode, setMode] = useState<"one" | "key">("one");

  // bitta foton rejimi
  const [ph, setPh] = useState(0);
  const [filter, setFilter] = useState<Basis>("+");
  const [shots, setShots] = useState<{ p: Photon; f: Basis; out: 0 | 1 }[]>([]);
  const [shotSeed, setShotSeed] = useState(1);

  // kalit rejimi
  const [seed, setSeed] = useState(5);
  const [eve, setEve] = useState(false);
  const [step, setStep] = useState(0);

  const shoot = () => {
    const p = PHOTONS[ph];
    const coin = mulberry32(shotSeed * 977)();
    const out = (filter === p.b ? p.bit : coin < 0.5 ? 0 : 1) as 0 | 1;
    setShotSeed((s) => s + 1);
    setShots((s) => [{ p, f: filter, out }, ...s].slice(0, 12));
  };

  const rows = makeRun(seed, eve);
  const sifted = rows.map((r, i) => ({ ...r, i })).filter((r) => r.match);
  const checkSet = new Set(sifted.filter((_, k) => k % 2 === 0).map((r) => r.i));
  const checked = sifted.filter((r) => checkSet.has(r.i));
  const errors = checked.filter((r) => r.aBit !== r.bBit).length;
  const keyBits = sifted.filter((r) => !checkSet.has(r.i)).map((r) => r.bBit);
  const luck = Math.pow(0.75, checked.length);

  return (
    <div>
      <div className="inline-flex rounded-lg border border-lab-3 p-0.5 text-xs">
        <button type="button" onClick={() => setMode("one")} className={`rounded-md px-3 py-1.5 transition ${mode === "one" ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
          Bitta foton va filtr
        </button>
        <button type="button" onClick={() => setMode("key")} className={`rounded-md px-3 py-1.5 transition ${mode === "key" ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
          Kalit yaratish (BB84)
        </button>
      </div>

      {mode === "one" ? (
        <div className="mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Foton qutblanishi:</p>
              <div className="mt-1.5 flex gap-1.5">
                {PHOTONS.map((p, k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setPh(k)}
                    className={`grid h-11 w-11 place-items-center rounded-lg border transition ${k === ph ? "border-amber bg-amber/10" : "border-lab-3 hover:border-amber/40"}`}
                    aria-label={`foton ${angleOf(p)}°`}
                  >
                    <PhotonIcon p={p} size={24} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-400">Bobning filtri:</p>
              <div className="mt-1.5 flex gap-1.5">
                {(["+", "x"] as Basis[]).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setFilter(b)}
                    className={`grid h-11 w-16 place-items-center rounded-lg border text-lg transition ${filter === b ? "border-neon bg-neon/10" : "border-lab-3 hover:border-neon/40"}`}
                  >
                    <BasisIcon b={b} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <LabButton onClick={shoot}>Fotonni yuborish</LabButton>
            <LabButton variant="ghost" onClick={() => setShots([])}>
              Tozalash
            </LabButton>
          </div>
          <div className="mt-3 flex min-h-12 flex-wrap gap-1.5">
            <AnimatePresence initial={false}>
              {shots.map((s, k) => (
                <motion.div
                  key={`${shotSeed - k}`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex items-center gap-1 rounded-md border px-1.5 py-1 font-mono text-xs ${s.f === s.p.b ? "border-neon/40 text-neon" : "border-amber/40 text-amber"}`}
                >
                  <PhotonIcon p={s.p} size={14} />
                  <BasisIcon b={s.f} />→ {s.out}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {shots.length === 0
              ? "Foton va filtrni tanlab, bir necha marta yuboring."
              : shots[0].f === shots[0].p.b
                ? "Filtr fotonga mos — natija har doim bir xil va to‘g‘ri."
                : "Filtr mos emas — natija tanga tashlagandek tasodifiy, va foton endi o‘zgarib ketdi. Eva aynan shu tuzoqqa tushadi."}
          </p>
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={eve}
                onChange={(e) => {
                  setEve(e.target.checked);
                  setStep(0);
                }}
                className="accent-rose-400"
              />
              Eva liniyani tinglaydi
            </label>
            <span className="ml-auto flex gap-2">
              <LabButton onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step >= 4}>
                {step === 0 ? "Boshlash" : "Keyingi qadam →"}
              </LabButton>
              <LabButton
                variant="ghost"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setStep(0);
                }}
              >
                Yangi fotonlar
              </LabButton>
            </span>
          </div>
          <ol className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
            {STEPS.map((s, k) => (
              <li key={s} className={`rounded-full border px-2.5 py-1 ${k + 1 === step ? "border-neon text-neon" : k + 1 < step ? "border-neon/30 text-slate-400" : "border-lab-3 text-slate-500"}`}>
                {k + 1}. {s}
              </li>
            ))}
          </ol>

          <div className="mt-3 overflow-x-auto rounded-xl border border-lab-3 bg-[#0b0e14] p-3">
            <table className="min-w-[680px] border-separate border-spacing-x-0.5 text-center font-mono text-xs">
              <tbody>
                <Row label="Alisa biti" show={step >= 1}>
                  {rows.map((r, i) => (
                    <Cell key={i} dim={step >= 3 && !r.match}>
                      {r.aBit}
                    </Cell>
                  ))}
                </Row>
                <Row label="Alisa bazisi" show={step >= 1}>
                  {rows.map((r, i) => (
                    <Cell key={i} dim={step >= 3 && !r.match}>
                      <BasisIcon b={r.aB} />
                    </Cell>
                  ))}
                </Row>
                <Row label="Foton" show={step >= 1}>
                  {rows.map((r, i) => (
                    <Cell key={i} dim={step >= 3 && !r.match}>
                      <motion.span className="inline-block" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.03 }}>
                        <PhotonIcon p={r.sent} size={16} />
                      </motion.span>
                    </Cell>
                  ))}
                </Row>
                {eve && (
                  <Row label="Eva bazisi" show={step >= 1} tone="text-rose-300">
                    {rows.map((r, i) => (
                      <Cell key={i} dim={step >= 3 && !r.match}>
                        <span className={r.eB === r.aB ? "text-rose-300/60" : "text-rose-300"}>{r.eB === "+" ? "+" : "×"}</span>
                      </Cell>
                    ))}
                  </Row>
                )}
                <Row label="Bob bazisi" show={step >= 2}>
                  {rows.map((r, i) => (
                    <Cell key={i} dim={step >= 3 && !r.match}>
                      <BasisIcon b={r.bB} />
                    </Cell>
                  ))}
                </Row>
                <Row label="Bob natijasi" show={step >= 2}>
                  {rows.map((r, i) => (
                    <Cell key={i} dim={step >= 3 && !r.match}>
                      {r.bBit}
                    </Cell>
                  ))}
                </Row>
                <Row label="Bazis mos" show={step >= 3}>
                  {rows.map((r, i) => (
                    <Cell key={i}>{r.match ? <span className="text-neon">✓</span> : <span className="text-slate-700">·</span>}</Cell>
                  ))}
                </Row>
                <Row label="Tekshiruv" show={step >= 4}>
                  {rows.map((r, i) => (
                    <Cell key={i}>
                      {checkSet.has(i) && r.match ? (
                        r.aBit === r.bBit ? (
                          <span className="text-neon">=</span>
                        ) : (
                          <span className="font-bold text-rose-400">✗</span>
                        )
                      ) : r.match ? (
                        <span className="text-amber">k</span>
                      ) : null}
                    </Cell>
                  ))}
                </Row>
              </tbody>
            </table>
            {step >= 4 && (
              <p className="mt-2 font-sans text-[11px] text-slate-500">
                <span className="text-neon">=</span> tekshirildi, mos · <span className="text-rose-400">✗</span> tekshirildi, xato · <span className="text-amber">k</span> ochiq
                aytilmadi — kalitga qoladi
              </p>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.p key={`${step}${eve}${seed}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg border border-lab-3 bg-lab-2 p-3 text-sm leading-relaxed text-slate-300">
              {step === 0 && "Alisa 24 ta fotonni tasodifiy bit va tasodifiy bazis bilan yuboradi. «Boshlash»ni bosing."}
              {step === 1 && (eve ? "Eva har bir fotonni o‘z tasodifiy filtri bilan o‘lchab, natijaga ko‘ra yangi foton yuboradi. Filtri mos kelmagan joylarda foton o‘zgarib ketadi." : "Fotonlar yo‘lda. Hech kim ularni o‘lchamayapti.")}
              {step === 2 && "Bob har bir fotonni tasodifiy filtr bilan o‘lchaydi. Taxminan yarmida filtri Alisanikiga mos keladi."}
              {step === 3 && `Bob ochiq kanal orqali faqat filtrlarini aytadi (bitlarni emas). Alisa qaysilari mos kelganini aytadi: ${sifted.length} ta foton qoladi, qolganlari tashlanadi.`}
              {step === 4 &&
                (errors > 0
                  ? `Alisa va Bob mos kelgan bitlarning yarmini (${checked.length} ta) ochiq solishtiradi: ${errors} ta xato topildi! Bu faqat Eva tinglaganini bildiradi. Kalit tashlab yuboriladi va aloqa to‘xtatiladi.`
                  : eve
                    ? `${checked.length} ta tekshirilgan bitda xato chiqmadi — bu safar Eva omadli edi (ehtimoli ${(luck * 100).toFixed(0)}%). Haqiqiy tizimlarda minglab bit tekshiriladi va Evaning omadi deyarli nolga teng. «Yangi fotonlar»ni bosib ko‘ring.`
                    : `${checked.length} ta tekshirilgan bitning hammasi mos. Eva yo‘q. Qolgan bitlar — umumiy maxfiy kalit: ${keyBits.join("")}.`)}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

function Row({ label, show, tone = "text-slate-400", children }: { label: string; show: boolean; tone?: string; children: ReactNode }) {
  return (
    <tr className={show ? "" : "opacity-0"}>
      <th className={`sticky left-0 z-10 bg-[#0b0e14] pr-2 text-left font-sans text-[11px] font-normal whitespace-nowrap ${tone}`}>{label}</th>
      {children}
    </tr>
  );
}

function Cell({ children, dim }: { children?: ReactNode; dim?: boolean }) {
  return <td className={`h-6 w-6 text-slate-200 transition-opacity ${dim ? "opacity-25" : ""}`}>{children}</td>;
}
