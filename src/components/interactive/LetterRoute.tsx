"use client";

import { animate, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Node = { id: string; x: number; y: number; label: string; sub: string; secret?: boolean; caption: string };

const NODES: Node[] = [
  { id: "meri", x: 60, y: 80, label: "Meri", sub: "Chartli-Xoll", caption: "Meri shifrlangan javobini yozadi va muhr bosadi." },
  { id: "bochka", x: 200, y: 80, label: "Pivo bochkasi", sub: "tiqin ichida", caption: "Maktub bochka tiqiniga yashirinib, qamoqdan chiqadi." },
  { id: "gifford", x: 340, y: 80, label: "Gifford", sub: "«ishonchli» chopar", caption: "Gifford maktubni oladi — lekin to‘g‘ri Babingtonga emas…" },
  { id: "uolsingem", x: 470, y: 230, label: "Uolsingem", sub: "ayg‘oqchilar boshlig‘i", secret: true, caption: "…avval Uolsingemning idorasiga olib boradi." },
  { id: "felippes", x: 600, y: 230, label: "Felippes", sub: "nusxa + deshifr", secret: true, caption: "Muhr ehtiyotkorlik bilan ochiladi, maktubdan nusxa olinadi, Felippes uni chastotalar tahlili bilan ochadi." },
  { id: "muhr", x: 730, y: 230, label: "Soxta muhr", sub: "hech qanday iz yo‘q", secret: true, caption: "Asl maktub aynan o‘xshash muhr bilan qayta yopiladi." },
  { id: "babington", x: 840, y: 80, label: "Babington", sub: "fitna boshlig‘i", caption: "Babington «tegilmagan» maktubni oladi va hech narsadan shubhalanmaydi." },
];

const REAL_PATH = "M60 80 L340 80 C 400 80 410 230 470 230 L 730 230 C 790 230 800 80 840 80";
const NAIVE_PATH = "M60 80 L840 80";

/** Maktubning haqiqiy yo‘li: Gifford — ikki tomonlama ayg‘oqchi. */
export function LetterRoute() {
  const pathRef = useRef<SVGPathElement>(null);
  const lenRef = useRef(0);
  const [stops, setStops] = useState<number[]>([]);
  const [pos, setPos] = useState({ p: 0, x: 60, y: 80 });
  const [naive, setNaive] = useState(false);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const L = path.getTotalLength();
    // har bir tugunga eng yaqin nuqtani topamiz
    const samples = Array.from({ length: 400 }, (_, i) => {
      const pt = path.getPointAtLength((i / 399) * L);
      return { l: (i / 399) * L, x: pt.x, y: pt.y };
    });
    const nodes = naive ? NODES.filter((n) => !n.secret) : NODES;
    const s = nodes.map((n) => {
      let best = samples[0];
      let bd = Infinity;
      for (const sm of samples) {
        const d = (sm.x - n.x) ** 2 + (sm.y - n.y) ** 2;
        if (d < bd) {
          bd = d;
          best = sm;
        }
      }
      return best.l / L;
    });
    lenRef.current = L;
    setStops(s);
  }, [naive]);

  useEffect(() => {
    const ctrl = animate(0, 1, {
      duration: naive ? 6 : 11,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 1,
      onUpdate: (v) => {
        const path = pathRef.current;
        if (!path || !lenRef.current) return;
        const pt = path.getPointAtLength(v * lenRef.current);
        setPos({ p: v, x: pt.x, y: pt.y });
      },
    });
    return () => ctrl.stop();
  }, [naive]);

  const nodes = naive ? NODES.filter((n) => !n.secret) : NODES;
  const pt = pos;
  let current = 0;
  stops.forEach((s, i) => {
    if (pos.p >= s - 0.01) current = i;
  });

  return (
    <div>
      <div className="mb-4 inline-flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
        <button
          type="button"
          onClick={() => setNaive(true)}
          className={`rounded-md px-3 py-1.5 ${naive ? "bg-neon text-lab" : "text-slate-300"}`}
        >
          Meri nima deb o‘ylagan
        </button>
        <button
          type="button"
          onClick={() => setNaive(false)}
          className={`rounded-md px-3 py-1.5 ${!naive ? "bg-rose-400 text-lab" : "text-slate-300"}`}
        >
          Aslida nima bo‘lgan
        </button>
      </div>

      <svg viewBox="0 0 900 315" className="w-full" role="img" aria-label="Maktubning yo‘li">
        <path d={naive ? NAIVE_PATH : REAL_PATH} ref={pathRef} fill="none" stroke="#3b4656" strokeWidth="3" strokeDasharray="6 6" />
        {!naive && (
          <rect x="410" y="185" width="380" height="105" rx="14" fill="rgba(251,113,133,0.06)" stroke="rgba(251,113,133,0.35)" strokeDasharray="4 4" />
        )}
        {!naive && (
          <text x="600" y="308" textAnchor="middle" fill="#fb7185" fontSize="11" fontFamily="var(--font-inter)">
            Meri va Babington bu qismni hech qachon ko‘rmagan
          </text>
        )}
        {nodes.map((n, i) => {
          const on = i === current;
          return (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={on ? 22 : 18} fill={n.secret ? "#3f1d24" : "#181d26"} stroke={on ? (n.secret ? "#fb7185" : "#5eead4") : "#3b4656"} strokeWidth="2.5" />
              <text x={n.x} y={n.y - 32} textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700" fontFamily="var(--font-inter)">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 40} textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="var(--font-inter)">
                {n.sub}
              </text>
            </g>
          );
        })}
        {/* maktub */}
        <g transform={`translate(${pt.x} ${pt.y})`}>
          <rect x="-13" y="-9" width="26" height="18" rx="2" fill="#f4e6c4" stroke="#8d1c22" strokeWidth="1.5" />
          <path d="M-13 -9 L0 2 L13 -9" fill="none" stroke="#8d1c22" strokeWidth="1.5" />
        </g>
      </svg>

      <motion.p
        key={`${naive}-${current}`}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-2 min-h-12 text-sm ${nodes[current]?.secret ? "text-rose-300" : "text-slate-200"}`}
      >
        {naive && current === 2
          ? "Meri Giffordni sodiq chopar deb bilgan va maktub to‘g‘ri Babingtonga boradi, deb ishongan."
          : nodes[current]?.caption}
      </motion.p>
    </div>
  );
}
