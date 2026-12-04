"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mulberry32 } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

const LINES = ["Ertaga yarim tunda", "shimoliy darvoza", "ochiq qoldiriladi."];

/** Ko‘rinmas siyoh: qog‘ozni "sham" bilan isiting — yozuv jigarrang bo‘lib paydo bo‘ladi. */
export function InvisibleInk() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inkRef = useRef<HTMLCanvasElement | null>(null);
  const [flame, setFlame] = useState<{ x: number; y: number } | null>(null);
  const sweeping = useRef(0);
  const lastPointer = useRef<{ x: number; y: number } | null>(null);

  const setup = useCallback(() => {
    const wrap = wrapRef.current;
    const c = canvasRef.current;
    if (!wrap || !c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    for (const cv of [c, (inkRef.current ??= document.createElement("canvas"))]) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;

    // qog‘oz
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#f3e8cf";
    ctx.fillRect(0, 0, w, h);
    const rnd = mulberry32(79);
    for (let i = 0; i < 260; i++) {
      ctx.strokeStyle = `rgba(150,120,70,${0.04 + rnd() * 0.06})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      const x = rnd() * w;
      const y = rnd() * h;
      ctx.moveTo(x, y);
      ctx.lineTo(x + rnd() * 16 - 8, y + rnd() * 6 - 3);
      ctx.stroke();
    }
    // satrlar chizig‘i
    ctx.strokeStyle = "rgba(120,140,180,0.18)";
    for (let y = 46; y < h; y += 44) {
      ctx.beginPath();
      ctx.moveTo(16, y + 10);
      ctx.lineTo(w - 16, y + 10);
      ctx.stroke();
    }

    // yashirin siyoh qatlami
    const ink = inkRef.current!.getContext("2d")!;
    ink.setTransform(dpr, 0, 0, dpr, 0, 0);
    ink.clearRect(0, 0, w, h);
    ink.fillStyle = "#6b3a12";
    const size = Math.min(34, w / 11);
    ink.font = `italic 600 ${size}px Georgia, 'Times New Roman', serif`;
    ink.textAlign = "center";
    LINES.forEach((line, i) => ink.fillText(line, w / 2, 52 + i * 44));
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => setup());
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(sweeping.current);
    };
  }, [setup]);

  const heat = (x: number, y: number) => {
    const c = canvasRef.current;
    const ink = inkRef.current;
    if (!c || !ink) return;
    const ctx = c.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = 0.07;
    ctx.drawImage(ink, 0, 0, ink.width / dpr, ink.height / dpr);
    // qog‘ozning biroz qorayishi
    const g = ctx.createRadialGradient(x, y, 0, x, y, 42);
    g.addColorStop(0, "rgba(170,110,40,0.025)");
    g.addColorStop(1, "rgba(170,110,40,0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = g;
    ctx.fillRect(x - 42, y - 42, 84, 84);
    ctx.restore();
  };

  /** Ikki nuqta orasini ham isitamiz — kadrlar kam bo‘lsa ham iz uzilmaydi. */
  const heatLine = (from: { x: number; y: number }, to: { x: number; y: number }, passes = 1) => {
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const n = Math.max(1, Math.ceil(dist / 5));
    for (let k = 0; k <= n; k++) {
      const x = from.x + ((to.x - from.x) * k) / n;
      const y = from.y + ((to.y - from.y) * k) / n;
      for (let j = 0; j < passes; j++) heat(x, y);
    }
  };

  const sweep = () => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    cancelAnimationFrame(sweeping.current);
    const w = wrap.clientWidth;
    const rows = [42, 86, 130];
    const pointAt = (t: number) => {
      const row = Math.min(rows.length - 1, Math.floor(t * rows.length));
      const local = Math.min(1, t * rows.length - row);
      const x = row % 2 === 0 ? 20 + local * (w - 40) : w - 20 - local * (w - 40);
      return { x, y: rows[row] };
    };
    const start = performance.now();
    let lastT = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 5200);
      // oxirgi kadrdan beri bosib o‘tilgan yo‘lni mayda qadamlar bilan isitamiz
      for (let s = lastT; s < t; s += 0.0015) {
        const p = pointAt(s);
        heat(p.x, p.y);
        heat(p.x, p.y);
      }
      lastT = t;
      if (t >= 1) {
        setFlame(null);
        return;
      }
      setFlame(pointAt(t));
      sweeping.current = requestAnimationFrame(step);
    };
    sweeping.current = requestAnimationFrame(step);
  };

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative h-48 cursor-none touch-none overflow-hidden rounded-lg shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          heatLine(lastPointer.current ?? { x, y }, { x, y });
          lastPointer.current = { x, y };
          setFlame({ x, y });
        }}
        onPointerLeave={() => {
          setFlame(null);
          lastPointer.current = null;
        }}
      >
        <canvas ref={canvasRef} className="absolute inset-0" aria-label="Bo‘sh ko‘rinadigan qog‘oz. Sichqonchani ustida yurgizing." />
        {flame && (
          <div
            className="pointer-events-none absolute"
            style={{ left: flame.x - 12, top: flame.y + 6 }}
            aria-hidden
          >
            <svg width="24" height="48" viewBox="0 0 24 48">
              <path
                className="origin-bottom animate-flicker"
                d="M12 2 C17 10 19 15 16 21 C14 25 10 25 8 21 C5 15 8 9 12 2 Z"
                fill="url(#fl)"
              />
              <rect x="7" y="24" width="10" height="24" rx="2" fill="#f8f1e1" stroke="#d6c7a6" />
              <defs>
                <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff3b0" />
                  <stop offset="0.6" stopColor="#f59e0b" />
                  <stop offset="1" stopColor="#dc2626" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <LabButton onClick={sweep}>Avtomatik isitish</LabButton>
        <LabButton variant="ghost" onClick={setup}>
          Yangi varaq
        </LabButton>
        <span className="text-xs text-slate-500">
          Sichqonchani (yoki barmoqni) qog‘oz ustida sekin yurgizing.
        </span>
      </div>
    </div>
  );
}
