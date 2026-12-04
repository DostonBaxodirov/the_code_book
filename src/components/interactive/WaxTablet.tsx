"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { mulberry32 } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

/** Demaratning mum taxtachasi: mumni qirib, ostidagi yog‘ochga o‘yilgan xabarni toping. */
export function WaxTablet() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(0);

  const paintWax = useCallback(() => {
    const c = canvasRef.current;
    const wrap = wrapRef.current;
    if (!c || !wrap) return;
    const dpr = window.devicePixelRatio || 1;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#e0ad4c");
    g.addColorStop(0.45, "#cf9634");
    g.addColorStop(1, "#b77b22");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rnd = mulberry32(480);
    for (let i = 0; i < 1600; i++) {
      const light = rnd() > 0.5;
      ctx.fillStyle = light
        ? `rgba(255,230,160,${0.05 + rnd() * 0.12})`
        : `rgba(110,60,10,${0.04 + rnd() * 0.1})`;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 0.5 + rnd() * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    // mumdagi silliq izlar
    ctx.strokeStyle = "rgba(255,240,200,0.18)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      const y = rnd() * h;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + rnd() * 30 - 15, w * 0.6, y + rnd() * 30 - 15, w, y + rnd() * 20 - 10);
      ctx.stroke();
    }
    setRevealed(0);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => paintWax());
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [paintWax]);

  const measure = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i] < 40) clear++;
    }
    setRevealed(clear / total);
  };

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const scrape = (p: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 38;
    ctx.beginPath();
    const from = last.current ?? p;
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(p.x + 0.01, p.y);
    ctx.stroke();
    last.current = p;
    moves.current++;
    if (moves.current % 12 === 0) measure();
  };

  const done = revealed > 0.55;

  return (
    <div>
      <div className="wood relative rounded-xl p-4 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] sm:p-6">
        <div className="absolute top-1/2 -left-1 hidden h-16 w-2 -translate-y-1/2 rounded bg-amber-900/80 sm:block" />
        <div
          ref={wrapRef}
          className="relative h-56 overflow-hidden rounded-md bg-[#5b3a1d] shadow-[inset_0_3px_12px_rgba(0,0,0,0.6)] sm:h-64"
        >
          {/* Yog‘ochga o‘yilgan yashirin xabar */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center font-display">
            <p className="carved text-xl font-bold tracking-wide sm:text-3xl">
              KSERKS GRETSIYAGA HUJUM
            </p>
            <p className="carved text-xl font-bold tracking-wide sm:text-3xl">QILMOQCHI.</p>
            <p className="carved text-lg tracking-wide sm:text-2xl">TAYYORLANINGLAR!</p>
          </div>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 cursor-crosshair touch-none"
            onPointerDown={(e) => {
              drawing.current = true;
              last.current = pos(e);
              e.currentTarget.setPointerCapture(e.pointerId);
              scrape(pos(e));
            }}
            onPointerMove={(e) => drawing.current && scrape(pos(e))}
            onPointerUp={() => {
              drawing.current = false;
              last.current = null;
              measure();
            }}
            onPointerCancel={() => {
              drawing.current = false;
              last.current = null;
            }}
            aria-label="Mum qatlami. Sichqoncha yoki barmoq bilan qirib tashlang."
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-lab-3">
            <motion.div
              className="h-full bg-amber"
              animate={{ width: `${Math.min(100, Math.round((revealed / 0.55) * 100))}%` }}
            />
          </div>
          <span>Mum qirildi: {Math.round(revealed * 100)}%</span>
        </div>
        <LabButton variant="ghost" onClick={paintWax}>
          Mumni qayta quyish
        </LabButton>
      </div>

      <AnimatePresence>
        {done && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 rounded-lg border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-amber-100"
          >
            Topdingiz! Xuddi Gorgo kabi. Qo‘riqchilar bo‘sh taxtachani ko‘rib, uni bemalol o‘tkazib
            yuborishgan — chunki xabarning <b>borligi</b>ning o‘zi yashirilgan edi.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
