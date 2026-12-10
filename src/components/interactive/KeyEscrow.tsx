"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { groupDigits, mulberry32 } from "@/lib/cipher";

type Sc = "court" | "one" | "bribe" | "blaze";

const SCENARIOS: { id: Sc; label: string; beyond?: boolean }[] = [
  { id: "court", label: "Sud ruxsatnomasi" },
  { id: "one", label: "Faqat bitta idora rozi" },
  { id: "bribe", label: "Poraxo‘r xodimlar" },
  { id: "blaze", label: "Bleyz kashfiyoti (1994)", beyond: true },
];

const bytes = (seed: number) => {
  const r = mulberry32(seed);
  return Array.from({ length: 8 }, () => Math.floor(r() * 256));
};
const hex = (b: number) => b.toString(16).toUpperCase().padStart(2, "0");

const K = bytes(1994);
const A = bytes(1993);
const B = K.map((k, i) => k ^ A[i]);

const BLAZE_TARGET = 41213;
const BLAZE_STEP = 1500;

/** Kalitni omonatga topshirish (Clipper): kalit ikki bo‘lakka bo‘linadi va ikki idorada saqlanadi. */
export function KeyEscrow() {
  const [sc, setSc] = useState<Sc>("court");
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState(0);
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (run === 0) return;
    const timers = [1, 2, 3].map((p) => setTimeout(() => setPhase(p), 750 * p));
    if (sc === "blaze") {
      const ticks = Math.ceil(BLAZE_TARGET / BLAZE_STEP);
      for (let k = 1; k <= ticks; k++) timers.push(setTimeout(() => setTries(Math.min(BLAZE_TARGET, k * BLAZE_STEP)), 60 * k));
    }
    return () => timers.forEach(clearTimeout);
  }, [run, sc]);

  const start = () => {
    setPhase(0);
    setTries(0);
    setRun((r) => r + 1);
  };
  const choose = (s: Sc) => {
    setSc(s);
    setPhase(0);
    setTries(0);
    setRun(0);
  };

  const gaveA = sc === "court" || sc === "one" || sc === "bribe";
  const gaveB = sc === "court" || sc === "bribe";
  const receiver = sc === "bribe" ? "Jinoiy guruh" : "Politsiya";
  const got = gaveA && gaveB;

  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => choose(s.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs transition ${sc === s.id ? "border-neon bg-neon text-lab" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {s.label}
            {s.beyond && <span className="ml-1 text-[10px] opacity-70">· kitobdan tashqari</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-lab-3 bg-[#0b0e14] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] tracking-wide text-slate-500 uppercase">Alisaning Clipper telefoni ichidagi kalit</p>
            <HexRow vals={K} tone="text-white" />
          </div>
          <p className="max-w-xs text-xs text-slate-400">Telefon sotib olingan zahoti kalit ikki bo‘lakka bo‘linadi: K = A ⊕ B. Har bir bo‘lak alohida qaraganda tasodifiy shovqin.</p>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Vault title="1-idora" sub="AQSh Moliya vazirligi" vals={A} name="A" active={run > 0 && phase >= 1 && gaveA} bad={sc === "bribe"} />
          <Vault title="2-idora" sub="Standartlar instituti (NIST)" vals={B} name="B" active={run > 0 && phase >= 1 && gaveB} bad={sc === "bribe"} />
        </div>

        {sc !== "blaze" && (
          <motion.div animate={{ opacity: run > 0 && phase >= 2 ? 1 : 0.35 }} className="mt-4 rounded-lg border border-lab-3 bg-lab-2 p-3">
            <p className="text-xs text-slate-400">
              {receiver} qo‘lidagi bo‘laklar:{" "}
              <b className="text-slate-200">
                {[gaveA && run > 0 && phase >= 2 ? "A" : null, gaveB && run > 0 && phase >= 2 ? "B" : null].filter(Boolean).join(" + ") || "—"}
              </b>
            </p>
            {run > 0 && phase >= 3 && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-sm">
                {got ? (
                  <>
                    <p className="font-mono text-xs text-slate-400">A ⊕ B =</p>
                    <HexRow vals={K} tone={sc === "bribe" ? "text-rose-300" : "text-amber"} />
                    <p className={`mt-2 text-xs leading-relaxed ${sc === "bribe" ? "text-rose-200" : "text-slate-300"}`}>
                      {sc === "bribe"
                        ? "Har ikki idorada bittadan pulga sotiladigan xodim topildi — va Alisaning kaliti qora bozorda. Kriptograflar aynan shundan ogohlantirgan: millionlab kalit saqlanadigan joy — buzg‘unchilar uchun eng shirin nishon."
                        : "Ikkala idora ham sud qarorini tan oldi. Kalit tiklandi va politsiya Alisaning suhbatlarini o‘qiy oladi. Hukumatning va’dasi shu edi: maxfiylik faqat ikki mustaqil idora rozi bo‘lgandagina buziladi."}
                    </p>
                  </>
                ) : (
                  <p className="text-xs leading-relaxed text-slate-300">
                    Faqat A bo‘lagi bor. B noma’lum ekan, A hech narsa bermaydi: kalitning har bir biti teng ehtimol bilan 0 yoki 1. Qolgan imkoniyatlar — 2⁶⁴ ≈{" "}
                    {groupDigits("18446744073709551616")}. Bitta idora o‘zicha hech narsa qila olmaydi.
                  </p>
                )}
              </motion.div>
            )}
          </motion.div>
        )}

        {sc === "blaze" && (
          <div className="mt-4 rounded-lg border border-lab-3 bg-lab-2 p-3 text-xs leading-relaxed text-slate-300">
            <p>
              Clipper har bir suhbat boshida maxsus «yorliq» (LEAF) yuborardi: unda seans kaliti politsiya ocha oladigan shaklda yozilgan va to‘g‘riligi 16 bitli
              nazorat yig‘indisi bilan tekshirilardi. 1994-yilda tadqiqotchi <b className="text-white">Mett Bleyz</b> 16 bit juda kamligini ko‘rsatdi: soxta yorliqni
              tasodifiy tanlab, bor-yo‘g‘i 2¹⁶ = 65 536 urinishda tekshiruvdan o‘tkazish mumkin.
            </p>
            <div className="mt-3 h-2.5 rounded bg-lab-3">
              <motion.div className="h-2.5 rounded bg-rose-400" animate={{ width: `${(tries / 65536) * 100}%` }} />
            </div>
            <p className="mt-1 font-mono text-slate-400">
              urinishlar: <b className="text-white">{groupDigits(tries)}</b> / 65 536
              {tries >= BLAZE_TARGET && <span className="ml-2 text-rose-300">✓ soxta yorliq qabul qilindi</span>}
            </p>
            {tries >= BLAZE_TARGET && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-slate-300">
                Telefon bemalol ishlaydi, shifr ham kuchli — lekin omonatdagi kalit endi hech narsani ochmaydi. Ya’ni Clipper qonunni buzmoqchi bo‘lganni to‘xtatmas,
                faqat halol foydalanuvchini kuzatishi mumkin edi.
              </motion.p>
            )}
          </div>
        )}
      </div>

      <div className="mt-4">
        <LabButton onClick={start}>{run ? "Qayta ko‘rsatish" : "Ssenariyni boshlash"}</LabButton>
      </div>
    </div>
  );
}

function HexRow({ vals, tone }: { vals: number[]; tone: string }) {
  return (
    <p className={`mt-1 flex flex-wrap gap-1 font-mono text-base ${tone}`}>
      {vals.map((v, i) => (
        <span key={i} className="rounded bg-white/5 px-1">
          {hex(v)}
        </span>
      ))}
    </p>
  );
}

function Vault({ title, sub, vals, name, active, bad }: { title: string; sub: string; vals: number[]; name: string; active: boolean; bad: boolean }) {
  return (
    <motion.div
      animate={{ borderColor: active ? (bad ? "#fb7185" : "#fbbf24") : "#232a36" }}
      className="rounded-lg border bg-lab-2 p-3"
    >
      <p className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-200">
          {title} · <span className="font-normal text-slate-400">{sub}</span>
        </span>
        <AnimatePresence>
          {active && (
            <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={bad ? "text-rose-300" : "text-amber"}>
              {bad ? "sotildi →" : "berildi →"}
            </motion.span>
          )}
        </AnimatePresence>
      </p>
      <p className="mt-1 text-[11px] text-slate-500">bo‘lak {name}</p>
      <HexRow vals={vals} tone="text-slate-300" />
    </motion.div>
  );
}
