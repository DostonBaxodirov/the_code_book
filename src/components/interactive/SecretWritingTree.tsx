"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type NodeId = "root" | "steg" | "kripto" | "transp" | "almash" | "kod" | "shifr";

const NODES: Record<
  NodeId,
  { x: number; y: number; label: string; sub: string; info: string; example: string }
> = {
  root: {
    x: 460,
    y: 46,
    label: "Maxfiy yozuv",
    sub: "umumiy san’at",
    info: "Xabarni begona ko‘zdan saqlashning barcha usullari. U ikki katta yo‘lga bo‘linadi: xabarni yashirish yoki uning ma’nosini yashirish.",
    example: "Har qanday sir saqlash usuli — shu daraxtning bir shoxi.",
  },
  steg: {
    x: 190,
    y: 160,
    label: "Steganografiya",
    sub: "xabar yashiriladi",
    info: "Xabarning borligining o‘zi yashiriladi. Topilsa — darhol o‘qiladi.",
    example: "Mum ostidagi yozuv, ko‘rinmas siyoh, rasm piksellariga yashirilgan matn.",
  },
  kripto: {
    x: 640,
    y: 160,
    label: "Kriptografiya",
    sub: "ma’no yashiriladi",
    info: "Xabar ko‘rinib turadi, lekin kalitni bilmagan odam uni tushuna olmaydi.",
    example: "Messenjerdagi shifrlangan chat, bank kartasi ma’lumotlari.",
  },
  transp: {
    x: 520,
    y: 275,
    label: "Transpozitsiya",
    sub: "harflar o‘rni almashadi",
    info: "Harflar o‘zgarmaydi, faqat joylari aralashtiriladi — anagramma kabi.",
    example: "«KITOB» → «TOKIB». Panjara shifri, skitala.",
  },
  almash: {
    x: 770,
    y: 275,
    label: "Almashtirish",
    sub: "harflar boshqasiga almashadi",
    info: "Har bir harf (yoki so‘z) o‘z joyida qoladi, lekin boshqa belgiga aylantiriladi.",
    example: "Sezar shifri: a → D, b → E …",
  },
  kod: {
    x: 680,
    y: 385,
    label: "Kod",
    sub: "so‘zlar almashadi",
    info: "Butun so‘z yoki ibora boshqa so‘z, raqam yoki belgi bilan almashtiriladi. Buning uchun «kodlar kitobi» kerak.",
    example: "«hujum» = 47, «ertaga» = 12.",
  },
  shifr: {
    x: 860,
    y: 385,
    label: "Shifr",
    sub: "harflar almashadi",
    info: "Har bir harf boshqa harf yoki belgi bilan almashtiriladi. 26 harflik kalitni yodlash oson.",
    example: "«salom» → «VDORP» (Sezar, 3 qadam).",
  },
};

const EDGES: [NodeId, NodeId][] = [
  ["root", "steg"],
  ["root", "kripto"],
  ["kripto", "transp"],
  ["kripto", "almash"],
  ["almash", "kod"],
  ["almash", "shifr"],
];

export function SecretWritingTree({ initial = "root" }: { initial?: NodeId }) {
  const [sel, setSel] = useState<NodeId>(initial);
  const n = NODES[sel];
  return (
    <div>
      <svg viewBox="0 0 960 430" className="w-full" role="img" aria-label="Maxfiy yozuv turlari daraxti">
        {EDGES.map(([a, b], i) => {
          const A = NODES[a];
          const B = NODES[b];
          const midY = (A.y + B.y) / 2;
          return (
            <motion.path
              key={`${a}-${b}`}
              d={`M${A.x} ${A.y + 26} C ${A.x} ${midY}, ${B.x} ${midY}, ${B.x} ${B.y - 26}`}
              fill="none"
              stroke={sel === b || sel === a ? "#5eead4" : "#3b4656"}
              strokeWidth={2}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.25 }}
            />
          );
        })}
        {(Object.keys(NODES) as NodeId[]).map((id, i) => {
          const N = NODES[id];
          const on = sel === id;
          return (
            <motion.g
              key={id}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.22, type: "spring", stiffness: 200, damping: 18 }}
              style={{ transformOrigin: `${N.x}px ${N.y}px` }}
              onClick={() => setSel(id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(id)}
              aria-label={N.label}
            >
              <rect
                x={N.x - 84}
                y={N.y - 26}
                width={168}
                height={52}
                rx={12}
                fill={on ? "#5eead4" : "#181d26"}
                stroke={on ? "#5eead4" : "#3b4656"}
                strokeWidth={1.5}
              />
              <text
                x={N.x}
                y={N.y - 3}
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill={on ? "#10131a" : "#e2e8f0"}
                fontFamily="var(--font-inter), sans-serif"
              >
                {N.label}
              </text>
              <text
                x={N.x}
                y={N.y + 15}
                textAnchor="middle"
                fontSize="11.5"
                fill={on ? "#134e4a" : "#94a3b8"}
                fontFamily="var(--font-inter), sans-serif"
              >
                {N.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <AnimatePresence mode="wait">
        <motion.div
          key={sel}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-4 rounded-xl border border-lab-3 bg-lab-2 p-4"
        >
          <p className="font-semibold text-neon">{n.label}</p>
          <p className="mt-1 text-sm text-slate-300">{n.info}</p>
          <p className="mt-2 text-sm text-amber-200/90">
            <span className="text-slate-500">Misol: </span>
            {n.example}
          </p>
        </motion.div>
      </AnimatePresence>
      <p className="mt-3 text-xs text-slate-500">Daraxtdagi istalgan tugunni bosing.</p>
    </div>
  );
}
