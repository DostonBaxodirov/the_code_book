"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const STEPS = [
  "Gifford maktubni mahalliy pivo pishiruvchiga olib keladi.",
  "Maktub charm xaltachaga o‘raladi va bochka tiqinining ichidagi bo‘shliqqa yashiriladi.",
  "Pivo bochkasi aravada Chartli-Xollga yetkaziladi — qo‘riqchilar faqat pivoni ko‘radi.",
  "Merining xizmatkori tiqinni ochib, maktubni qirolichaga topshiradi. Javob ham xuddi shu yo‘l bilan qaytadi.",
];

/** Pivo bochkasi tiqiniga yashirilgan maktub — steganografiya va kriptografiyaning birgalikdagi qo‘llanilishi. */
export function BeerBarrel() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2800);
    return () => clearInterval(id);
  }, [auto]);

  const cartX = step >= 2 ? 430 : 120;
  const letterPos =
    step === 0
      ? { x: 70, y: 150, s: 1, o: 1 }
      : step === 1
        ? { x: 156, y: 72, s: 0.4, o: 0.9 }
        : step === 2
          ? { x: cartX + 36, y: 72, s: 0.35, o: 0 }
          : { x: 520, y: 120, s: 1, o: 1 };

  return (
    <div>
      <svg viewBox="0 0 640 260" className="w-full" role="img" aria-label="Pivo bochkasi orqali maktub yetkazish">
        {/* yer */}
        <rect x="0" y="222" width="640" height="38" fill="#1b2029" />
        <line x1="0" y1="222" x2="640" y2="222" stroke="#3b4656" />
        {/* chap: pivoxona */}
        <g opacity="0.9">
          <path d="M10 222 V120 L70 80 L130 120 V222 Z" fill="#232a36" stroke="#3b4656" />
          <rect x="52" y="170" width="36" height="52" fill="#10131a" />
          <text x="70" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="var(--font-inter)">Pivoxona</text>
        </g>
        {/* o‘ng: Chartli-Xoll */}
        <g opacity="0.9">
          <rect x="500" y="100" width="130" height="122" fill="#232a36" stroke="#3b4656" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={500 + i * 28} y="88" width="16" height="14" fill="#232a36" stroke="#3b4656" />
          ))}
          <rect x="548" y="160" width="34" height="62" rx="16" fill="#10131a" />
          <text x="565" y="78" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="var(--font-inter)">Chartli-Xoll</text>
        </g>

        {/* arava + bochka */}
        <motion.g animate={{ x: cartX }} transition={{ duration: 1.6, ease: "easeInOut" }}>
          <rect x="-6" y="178" width="88" height="10" rx="3" fill="#6b4423" />
          {[8, 66].map((cx) => (
            <motion.g key={cx} animate={{ rotate: cartX * 2 }} transition={{ duration: 1.6, ease: "easeInOut" }}>
              <circle cx={cx} cy="200" r="16" fill="#3a2614" stroke="#b08433" strokeWidth="2" />
              <line x1={cx - 14} y1="200" x2={cx + 14} y2="200" stroke="#b08433" strokeWidth="2" />
              <line x1={cx} y1="186" x2={cx} y2="214" stroke="#b08433" strokeWidth="2" />
            </motion.g>
          ))}
          {/* bochka */}
          <path d="M6 178 Q0 128 6 80 L70 80 Q76 128 70 178 Z" fill="#8b5a2b" stroke="#5a3517" strokeWidth="2" />
          {[92, 128, 164].map((y) => (
            <path key={y} d={`M3 ${y} Q38 ${y + 6} 73 ${y}`} stroke="#3a2614" strokeWidth="4" fill="none" />
          ))}
          <ellipse cx="38" cy="80" rx="32" ry="7" fill="#a8743f" stroke="#5a3517" strokeWidth="2" />
          {/* tiqin */}
          <motion.rect
            x="31"
            width="14"
            height="12"
            rx="2"
            fill="#d6b77a"
            stroke="#5a3517"
            animate={{ y: step === 1 || step === 3 ? 56 : 70 }}
          />
        </motion.g>

        {/* maktub */}
        <motion.g
          animate={{ x: letterPos.x, y: letterPos.y, scale: letterPos.s, opacity: letterPos.o }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <rect x="-22" y="-15" width="44" height="30" rx="2" fill="#f4e6c4" stroke="#8d1c22" strokeWidth="1.5" />
          <path d="M-22 -15 L0 3 L22 -15" fill="none" stroke="#8d1c22" strokeWidth="1.5" />
          <circle cx="0" cy="6" r="4" fill="#8d1c22" />
        </motion.g>

        {/* qo‘riqchi */}
        <g opacity={step === 2 ? 1 : 0.35}>
          <circle cx="470" cy="150" r="10" fill="#94a3b8" />
          <rect x="462" y="160" width="16" height="40" rx="5" fill="#64748b" />
          <line x1="484" y1="140" x2="484" y2="215" stroke="#b08433" strokeWidth="3" />
          {step === 2 && (
            <text x="470" y="128" textAnchor="middle" fontSize="12" fill="#fbbf24" fontFamily="var(--font-inter)">
              «Faqat pivo»
            </text>
          )}
        </g>
      </svg>

      <div className="mt-2 flex items-start gap-3">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon text-xs font-bold text-lab">
          {step + 1}
        </span>
        <motion.p key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-12 text-sm text-slate-200">
          {STEPS[step]}
        </motion.p>
      </div>
      <div className="mt-3 flex gap-3">
        <LabButton
          onClick={() => {
            setAuto(false);
            setStep((s) => (s + 1) % STEPS.length);
          }}
        >
          Keyingi qadam
        </LabButton>
        <LabButton variant="ghost" onClick={() => setAuto((a) => !a)}>
          {auto ? "To‘xtatish" : "Avtomatik"}
        </LabButton>
      </div>
    </div>
  );
}
