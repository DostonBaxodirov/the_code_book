"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Bin = "two" | "one" | "trap";

const BINS: { id: Bin; label: string; tone: string }[] = [
  { id: "two", label: "Ikki tomonlama", tone: "border-sky-400/50 text-sky-300" },
  { id: "one", label: "Bir tomonlama", tone: "border-rose-400/50 text-rose-300" },
  { id: "trap", label: "Bir tomonlama, lekin kalit bilan qaytadi", tone: "border-amber/60 text-amber" },
];

const CARDS: { icon: string; t: string; bin: Bin; why: string }[] = [
  { icon: "✖️2", t: "Sonni ikkiga ko‘paytirish: 13 → 26", bin: "two", why: "26 ni ikkiga bo‘lsangiz, 13 qaytadi. Bajarish ham, ortga qaytarish ham oson." },
  { icon: "💡", t: "Chiroqni yoqish", bin: "two", why: "Tugmani yana bir bossangiz, lampa avvalgi holatiga qaytadi." },
  { icon: "🎨", t: "Sariq va ko‘k bo‘yoqni aralashtirish", bin: "one", why: "Yashil bo‘yoqni qaytadan sariq va ko‘kka ajratib bo‘lmaydi." },
  { icon: "🥚", t: "Tuxumni chaqish", bin: "one", why: "Chaqilgan tuxumni hech kim avvalgi holiga keltira olmaydi. Shuning uchun bunday funksiyalarni ba’zan «Shaltay-Boltay funksiyalari» deyishadi." },
  { icon: "🕒", t: "Soat millarini 3 soat oldinga surish", bin: "two", why: "Millarni 3 soat orqaga sursangiz bo‘ldi." },
  { icon: "🔒", t: "Ochiq qulfni chiq etib yopish", bin: "trap", why: "Yopish hammaga oson, ochish esa qiyin — lekin kaliti bor odam uchun bir lahzalik ish. Diffi aynan shunday matematik qulfni izladi." },
  { icon: "🍵", t: "Choyga shakar solib aralashtirish", bin: "one", why: "Erigan shakarni choydan qoshiq bilan qaytarib olib bo‘lmaydi." },
  { icon: "📱", t: "Telefonni PIN-kod bilan qulflash", bin: "trap", why: "Qulflash bir tugma, begona odamga ochish juda qiyin. PIN-kodni bilgan egasi uchun esa oson." },
  { icon: "🥕", t: "Plov uchun sabzi to‘g‘rash", bin: "one", why: "To‘g‘ralgan sabzini qayta butun sabziga aylantirib bo‘lmaydi." },
];

const MIX = { yellow: "#facc15", blue: "#3b82f6", green: "#22c55e" };

/** Bir tomonlama funksiyalar: kundalik misollarni saralash va bo‘yoq aralashtirish. */
export function OneWaySorter() {
  const [mixed, setMixed] = useState(false);
  const [unmix, setUnmix] = useState(0);
  const [i, setI] = useState(0);
  const [placed, setPlaced] = useState<{ card: number; bin: Bin; ok: boolean }[]>([]);
  const [last, setLast] = useState<{ ok: boolean; bin: Bin } | null>(null);

  const over = i >= CARDS.length;
  const card = CARDS[Math.min(i, CARDS.length - 1)];

  function choose(b: Bin) {
    const ok = b === card.bin;
    setPlaced((p) => [...p, { card: i, bin: card.bin, ok }]);
    setLast({ ok, bin: b });
  }

  function next() {
    setI((x) => x + 1);
    setLast(null);
  }

  function restart() {
    setI(0);
    setPlaced([]);
    setLast(null);
  }

  return (
    <div>
      {/* bo‘yoq */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-lab-3 bg-[#0b0e14] p-4">
        <svg viewBox="0 0 160 70" className="h-20 w-44 shrink-0" aria-hidden>
          <motion.circle r={22} cy={35} fill={MIX.yellow} initial={false} animate={{ cx: mixed ? 80 : 45, opacity: mixed ? 0 : 1 }} transition={{ duration: 0.7 }} />
          <motion.circle r={22} cy={35} fill={MIX.blue} initial={false} animate={{ cx: mixed ? 80 : 115, opacity: mixed ? 0 : 1 }} transition={{ duration: 0.7 }} />
          <motion.circle
            key={`g${unmix}`}
            r={26}
            cx={80}
            cy={35}
            fill={MIX.green}
            initial={false}
            animate={mixed ? { scale: 1, opacity: 1, x: unmix ? [0, -5, 5, -3, 3, 0] : 0 } : { scale: 0.3, opacity: 0 }}
            transition={{ duration: 0.5, delay: mixed && !unmix ? 0.45 : 0 }}
          />
        </svg>
        <div className="min-w-[12rem] flex-1 text-sm text-slate-300">
          <p>
            {!mixed
              ? "Sariq va ko‘k bo‘yoq alohida turibdi."
              : unmix
                ? "Ajratib bo‘lmaydi: aralashtirish — bir tomonlama funksiya."
                : "Yashil bo‘yoq hosil bo‘ldi. Endi ortga qaytarib ko‘ring."}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {!mixed ? (
              <LabButton onClick={() => setMixed(true)}>Aralashtirish</LabButton>
            ) : (
              <>
                <LabButton variant="ghost" onClick={() => setUnmix((u) => u + 1)}>
                  Qayta ajratish
                </LabButton>
                <LabButton
                  variant="ghost"
                  onClick={() => {
                    setMixed(false);
                    setUnmix(0);
                  }}
                >
                  ↺ Yangi bo‘yoq
                </LabButton>
              </>
            )}
          </div>
        </div>
      </div>

      {/* saralash */}
      <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
        <span>
          Karta {Math.min(i + 1, CARDS.length)} / {CARDS.length}
        </span>
        <span className="font-mono text-neon">✔ {placed.filter((p) => p.ok).length}</span>
      </div>

      {!over && (
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-2 rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="flex items-center gap-3 text-lg text-white">
              <span className="text-2xl">{card.icon}</span>
              {card.t}
            </p>
            {!last ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {BINS.map((b) => (
                  <button key={b.id} type="button" onClick={() => choose(b.id)} className={`rounded-lg border bg-lab px-3 py-2 text-left text-xs transition hover:bg-white/5 ${b.tone}`}>
                    {b.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-3">
                <p className={`text-sm ${last.ok ? "text-neon" : "text-rose-300"}`}>
                  {last.ok ? "To‘g‘ri! " : `Unchalik emas — bu «${BINS.find((b) => b.id === card.bin)!.label.toLowerCase()}». `}
                  <span className="text-slate-300">{card.why}</span>
                </p>
                <div className="mt-3">
                  <LabButton onClick={next}>{i === CARDS.length - 1 ? "Natija →" : "Keyingi karta →"}</LabButton>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {BINS.map((b) => (
          <div key={b.id} className={`min-h-20 rounded-lg border border-dashed p-2.5 ${b.tone}`}>
            <p className="text-[11px] font-semibold tracking-wide uppercase">{b.label}</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {placed
                .filter((p) => p.bin === b.id)
                .map((p) => (
                  <motion.span key={`pl${p.card}`} initial={{ scale: 0 }} animate={{ scale: 1 }} title={CARDS[p.card].t} className="rounded bg-white/5 px-1.5 py-0.5 text-sm">
                    {CARDS[p.card].icon}
                  </motion.span>
                ))}
            </div>
          </div>
        ))}
      </div>

      {over && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm leading-relaxed text-slate-300">
          <p className="font-semibold text-white">
            {CARDS.length} kartadan {placed.filter((p) => p.ok).length} tasini to‘g‘ri joyladingiz.
          </p>
          <p className="mt-2">
            Diffi, Hellman va Merkle aynan uchinchi qutidagi narsani — <b className="text-amber">kalit bilan qaytadigan bir tomonlama funksiya</b>ni matematikadan
            izlashardi. Oddiy bir tomonlama funksiya yetmaydi: unda Alisaning o‘zi ham xatni ocholmay qoladi.
          </p>
          <div className="mt-3">
            <LabButton variant="ghost" onClick={restart}>
              ↺ Qaytadan
            </LabButton>
          </div>
        </motion.div>
      )}
    </div>
  );
}
