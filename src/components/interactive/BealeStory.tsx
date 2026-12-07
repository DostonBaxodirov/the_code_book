"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BEALE_SHEETS } from "@/lib/ch2data";
import { LabButton } from "@/components/ui/Lab";

const STEPS = [
  { year: "1817, aprel", title: "G‘arbga safar", text: "Tomas Beyl va yana 29 kishi bizon ovlash uchun Amerikaning g‘arbiy dashtlariga yo‘l oladi." },
  { year: "1818–1819", title: "Darz ichidagi oltin", text: "Santa-Fedan shimolroqdagi jarlikda tosh yorig‘idan oltin topiladi. Guruh o‘n sakkiz oy davomida oltin va kumush qazib oladi." },
  { year: "1820, yanvar", title: "Vashington mehmonxonasi", text: "Beyl boylikni Virjiniyaga olib kelib, maxfiy joyga ko‘madi va Linchberg shahridagi mehmonxonada qishlaydi. Mehmonxona egasi — Robert Morris." },
  { year: "1822, yanvar", title: "Temir quti", text: "Beyl qaytib keladi va bahorda ketishdan oldin Morrisga qulflangan temir quti qoldiradi: «Ichida muhim qog‘ozlar bor»." },
  { year: "1822, 9-may", title: "Sent-Luisdan maktub", text: "Beyl yozadi: agar o‘n yil ichida hech kim qaytmasa, qutini och. Kalit esa bir do‘stimda — u 1832-yil iyunida yuboriladi." },
  { year: "1832, iyun", title: "Kalit kelmadi", text: "Va’da qilingan kalit hech qachon yetib kelmaydi. Beyl ham, sheriklari ham boshqa ko‘rinmaydi." },
  { year: "1845", title: "Quti ochildi", text: "Qiziqishi ustun kelgan Morris qulfni buzadi: ichida uch varaq shifrlangan sonlar va oddiy tilda yozilgan izoh bor ekan." },
  { year: "1862", title: "Sir do‘stga o‘tadi", text: "Yigirma yil behuda urinishdan so‘ng, 84 yoshli Morris sirni bir do‘stiga ishonib topshiradi. Uning ismi hamon noma’lum." },
  { year: "1885", title: "Risola", text: "O‘sha do‘st barcha ma’lumotni 23 sahifali risolada e’lon qiladi. Ikkinchi varaqni u ochgan, qolgan ikkitasi esa hanuz sir." },
];

const OPEN_FROM = 6;

function IronBox({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 240 170" className="mx-auto w-56" role="img" aria-label={open ? "Ochiq temir quti" : "Qulflangan temir quti"}>
      <ellipse cx="120" cy="158" rx="95" ry="8" fill="#000" opacity="0.3" />
      {/* varaqlar */}
      <AnimatePresence>
        {open &&
          [0, 1, 2].map((i) => (
            <motion.g
              key={i}
              initial={{ y: 40, opacity: 0, rotate: 0 }}
              animate={{ y: -20 - i * 6, x: (i - 1) * 46, opacity: 1, rotate: (i - 1) * 9 }}
              transition={{ delay: 0.35 + i * 0.15, type: "spring", stiffness: 120, damping: 14 }}
            >
              <rect x="95" y="38" width="50" height="64" rx="2" fill="#f6efe0" stroke="#b08433" />
              {[0, 1, 2, 3, 4, 5].map((l) => (
                <line key={l} x1="101" x2={139 - ((l * 7) % 13)} y1={48 + l * 8} y2={48 + l * 8} stroke="#5e4c3b" strokeWidth="2" strokeDasharray="3 2" />
              ))}
              <text x="120" y="98" textAnchor="middle" fontSize="9" fill="#8d1c22" fontWeight="700">
                {i + 1}
              </text>
            </motion.g>
          ))}
      </AnimatePresence>
      {/* quti tanasi */}
      <rect x="40" y="80" width="160" height="76" rx="6" fill="#3f3f46" stroke="#18181b" strokeWidth="3" />
      {[60, 100, 140, 180].map((x) => (
        <circle key={x} cx={x} cy="90" r="3" fill="#71717a" />
      ))}
      <rect x="40" y="118" width="160" height="6" fill="#27272a" />
      {/* qopqoq */}
      <motion.g animate={{ rotate: open ? -62 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 13 }} style={{ originX: 0, originY: 1 }}>
        <path d="M38 80 L38 64 Q120 46 202 64 L202 80 Z" fill="#52525b" stroke="#18181b" strokeWidth="3" />
      </motion.g>
      {/* qulf */}
      <AnimatePresence>
        {!open && (
          <motion.g exit={{ y: 40, opacity: 0, rotate: 30 }} transition={{ duration: 0.5 }}>
            <rect x="108" y="86" width="24" height="22" rx="3" fill="#b08433" />
            <path d="M113 86 V78 a7 7 0 0 1 14 0 V86" fill="none" stroke="#b08433" strokeWidth="4" />
            <circle cx="120" cy="96" r="3" fill="#3b2a12" />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

/** Beyl xazinasi voqeasi: qadam-baqadam vaqt chizig‘i, temir quti va uch varaq. */
export function BealeStory() {
  const [i, setI] = useState(0);
  const st = STEPS[i];

  return (
    <div>
      <div className="no-scrollbar flex gap-1 overflow-x-auto pb-1">
        {STEPS.map((s, k) => (
          <button
            key={s.year}
            type="button"
            onClick={() => setI(k)}
            className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs transition ${
              k === i ? "bg-amber text-lab" : k < i ? "bg-amber/20 text-amber" : "bg-lab-2 text-slate-400 hover:text-white"
            }`}
          >
            {s.year.split(",")[0]}
          </button>
        ))}
      </div>

      <div className="mt-5 grid items-center gap-6 md:grid-cols-[240px_1fr]">
        <IronBox open={i >= OPEN_FROM} />
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
            <p className="font-mono text-sm text-amber">{st.year}</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">{st.title}</p>
            <p className="mt-2 leading-relaxed text-slate-300">{st.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex gap-3">
        <LabButton variant="ghost" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0}>
          ← Oldingi
        </LabButton>
        <LabButton onClick={() => setI((x) => Math.min(STEPS.length - 1, x + 1))} disabled={i === STEPS.length - 1}>
          Keyingi →
        </LabButton>
      </div>

      <AnimatePresence>
        {i >= OPEN_FROM && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {BEALE_SHEETS.map((sh) => (
                <div key={sh.n} className="rounded-xl bg-paper p-3 text-ink">
                  <div className="flex items-center justify-between">
                    <p className="font-display font-bold">{sh.n}-varaq</p>
                    <span
                      className={`rounded-full px-2 py-0.5 font-sans text-[0.65rem] font-semibold ${
                        sh.solved ? "bg-emerald-700 text-white" : "bg-crimson text-white"
                      }`}
                    >
                      {sh.solved ? "ochilgan" : "ochilmagan"}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-ink-soft">
                    {sh.title} · {sh.total} son
                  </p>
                  <p className="mt-2 h-28 overflow-hidden font-mono text-[0.68rem] leading-snug text-ink/80 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
                    {sh.nums.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
