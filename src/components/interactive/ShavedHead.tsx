"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { mulberry32 } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const CX = 160;
const CY = 150;
const RX = 92;
const RY = 100;

/** Gistiyening chopari: boshga yozilgan xabar soch o‘sgani sari yashirinadi. */
export function ShavedHead() {
  const [weeks, setWeeks] = useState(0);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  useEffect(() => () => anim.current?.stop(), []);

  const animateTo = (target: number, duration: number) => {
    anim.current?.stop();
    anim.current = animate(weeks, target, { duration, onUpdate: (v) => setWeeks(v) });
  };
  const MAX = 8;
  const p = weeks / MAX;

  const strands = useMemo(() => {
    const rnd = mulberry32(42);
    return Array.from({ length: 520 }, () => {
      // boshning yuqori yarmidagi nuqta
      const t = Math.PI * (1.02 + rnd() * 0.96);
      const shrink = 0.55 + rnd() * 0.45;
      const x = CX + Math.cos(t) * RX * shrink;
      const y = CY + Math.sin(t) * RY * shrink - 6;
      const nx = Math.cos(t + (rnd() - 0.5) * 0.9);
      const ny = Math.sin(t + (rnd() - 0.5) * 0.9);
      return { x, y, nx, ny, len: 0.6 + rnd() * 0.6, w: 1 + rnd() * 1.4 };
    });
  }, []);

  const stage =
    weeks === 0
      ? "Bosh qirildi va xabar to‘g‘ridan-to‘g‘ri teriga yozildi."
      : p < 0.5
        ? "Soch o‘smoqda… xabar hali ko‘rinib turibdi, chopar kutishi kerak."
        : p < 1
          ? "Xabar deyarli yashirindi."
          : "Xabar butunlay yashirindi — chopar yo‘lga chiqishi mumkin!";


  return (
    <div className="grid items-center gap-6 md:grid-cols-[320px_1fr]">
      <svg viewBox="0 0 320 300" className="mx-auto w-full max-w-[320px]" role="img" aria-label="Choparning boshi">
        {/* bo‘yin va yelka */}
        <path d="M110 250 Q160 290 210 250 L220 300 L100 300 Z" fill="#b9825c" />
        {/* quloqlar */}
        <ellipse cx={CX - RX + 2} cy={CY + 10} rx="12" ry="22" fill="#c48d66" />
        <ellipse cx={CX + RX - 2} cy={CY + 10} rx="12" ry="22" fill="#c48d66" />
        {/* bosh */}
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="#d39b72" />
        <ellipse cx={CX - 25} cy={CY - 45} rx="40" ry="25" fill="#e2b18b" opacity="0.5" />
        {/* xabar */}
        <g fontFamily="var(--font-display), serif" fontWeight="700" fill="#1e3a8a" textAnchor="middle">
          <text x={CX} y={CY - 42} fontSize="17" transform={`rotate(-4 ${CX} ${CY - 42})`}>
            MILET,
          </text>
          <text x={CX} y={CY - 18} fontSize="17">
            FORSLARGA QARSHI
          </text>
          <text x={CX} y={CY + 6} fontSize="17" transform={`rotate(3 ${CX} ${CY + 6})`}>
            QO‘ZG‘OLON KO‘TAR!
          </text>
        </g>
        {/* soch qopqog‘i */}
        <path
          d={`M ${CX - RX} ${CY + 12} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY + 12} Q ${CX} ${CY + 34} ${CX - RX} ${CY + 12} Z`}
          fill="#2b1a0e"
          opacity={Math.max(0, (p - 0.35) * 1.4)}
        />
        {/* sochlar */}
        <g stroke="#2b1a0e" strokeLinecap="round">
          {strands.map((s, i) => {
            const L = p * 26 * s.len;
            if (L < 0.4) return null;
            return (
              <line
                key={i}
                x1={s.x}
                y1={s.y}
                x2={s.x + s.nx * L}
                y2={s.y + s.ny * L - L * 0.15}
                strokeWidth={s.w}
                opacity={0.85}
              />
            );
          })}
        </g>
      </svg>

      <div>
        <label className="block text-sm text-slate-300">
          Vaqt o‘tishi: <b className="text-neon">{weeks.toFixed(1).replace(".", ",")} hafta</b>
          <input
            type="range"
            min={0}
            max={MAX}
            step={0.1}
            value={weeks}
            onChange={(e) => {
              anim.current?.stop();
              setWeeks(Number(e.target.value));
            }}
            className="mt-3 w-full"
          />
        </label>
        <p className="mt-4 min-h-12 text-[0.95rem] text-slate-200">{stage}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <LabButton onClick={() => animateTo(MAX, 2.5)}>
            Haftalarni o‘tkazish
          </LabButton>
          <LabButton variant="ghost" onClick={() => animateTo(0, 1.2)}>
            Manzilga yetdi: boshni qirish
          </LabButton>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Albatta, bu usul shoshilinch xabarlar uchun mutlaqo yaroqsiz edi 🙂
        </p>
      </div>
    </div>
  );
}
