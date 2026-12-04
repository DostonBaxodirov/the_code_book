"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Soxta qo‘shimchaning mazmuni — o‘zbek tilida erkin bayon
const FORGED =
  "P.S. Rejani amalga oshiradigan olti janobning ismlari va kimligini bilishni istardim. Ularni bilsam, sizga qo‘shimcha maslahatlar bera olaman. Ishlar qanday borayotganini, kimlar allaqachon sirdan xabardor ekanini ham imkon qadar tezroq yozing.";

/** Felippes Merining maktubiga qo‘shgan soxta qo‘shimcha — "yozuv" animatsiyasi bilan. */
export function ForgedPostscript() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || n >= FORGED.length) return;
    const t = setTimeout(() => setN(n + 1), 28);
    return () => clearTimeout(t);
  }, [inView, n]);

  return (
    <div ref={ref} className="my-10 lg:-mx-10">
      <div className="relative rotate-[-0.6deg] rounded-sm border border-[#cdb991] bg-[#f3e6c8] p-6 shadow-[0_18px_40px_-20px_rgba(60,40,10,0.6)] sm:p-8">
        <p className="font-display text-sm tracking-widest text-ink-soft uppercase">Meridan Babingtonga · 1586-yil 17-iyul</p>
        <p className="mt-3 font-serif text-[1.02rem] leading-relaxed text-ink/80 italic">
          …Meni ozod qilish rejasi Yelizaveta bilan bog‘liq «ish» bilan bir vaqtda yoki undan oldin
          amalga oshishi kerak — aks holda qamoqxona boshlig‘i xabar topib, meni yo‘q qilishi mumkin…
        </p>
        <p className="mt-1 text-xs text-ink-soft/70">(Merining asl javobi mazmunidan — erkin bayon)</p>

        <div className="mt-5 border-t border-dashed border-crimson/40 pt-4">
          <p className="mb-2 flex items-center gap-2 font-sans text-[0.7rem] font-semibold tracking-wider text-crimson uppercase">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-crimson" />
            Felippes qo‘lida qo‘shilgan qism
          </p>
          <p className="min-h-28 font-serif text-[1.08rem] leading-relaxed text-crimson">
            {FORGED.slice(0, n)}
            {n < FORGED.length && <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-crimson" />}
          </p>
        </div>
        <motion.div
          initial={{ scale: 1.6, opacity: 0, rotate: -20 }}
          animate={n >= FORGED.length ? { scale: 1, opacity: 1, rotate: -12 } : {}}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
          className="absolute right-2 -bottom-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-crimson/70 bg-[#f3e6c8] font-display text-[0.6rem] font-bold tracking-wider text-crimson/80 uppercase sm:-right-6"
        >
          <span className="text-center leading-tight">
            soxta
            <br />
            qo‘shimcha
          </span>
        </motion.div>
      </div>
    </div>
  );
}
