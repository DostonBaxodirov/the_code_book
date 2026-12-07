"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, onlyLetters } from "@/lib/cipher";

/** Kalit matn — Beylning «bizon ovi haqidagi inshosi» ruhida o‘zimiz yozgan parcha. */
const KEYTEXT =
  "Bahor kelishi bilan biz g‘arbiy dashtlarga yo‘l oldik. Atrofda ajoyib manzaralar, ayozli tonglar va rangli gullar bor edi. Otlarimiz chopqir, miltiqlarimiz tayyor edi. Har kuni ertalab quyosh chiqmasdan turib, izlarni kuzatardik. Ulkan podalar ufqda qora bulutdek ko‘rinardi. Yigitlar zavq bilan ovga otlanar, keksalar esa issiq gulxan yonida eski voqealarni so‘zlab berardi. Daryo bo‘yida jarliklar, tog‘ etagida archazorlar bor edi. Lagerimiz nihoyatda kichik, ammo ahil edi. Faqat shamol va nayzadek o‘tkir sovuq bizni ba’zan ortga qaytarardi. Lekin hech kim vatanini unutmadi; ilk imkoniyatda onalarga rostgo‘y maktub yo‘llardik. Xazina haqidagi sir esa faqat bizda qoldi.";

const WORDS = KEYTEXT.split(" ");
const FIRST = WORDS.map((w) => onlyLetters(w)[0] ?? "");
const BY_LETTER: Record<string, number[]> = {};
ALPHABET.split("").forEach((ch) => (BY_LETTER[ch] = []));
FIRST.forEach((ch, i) => ch && BY_LETTER[ch].push(i + 1));

function encode(msg: string) {
  const used: Record<string, number> = {};
  return onlyLetters(msg)
    .split("")
    .map((ch) => {
      const c = BY_LETTER[ch];
      if (!c.length) return { ch, n: null as number | null };
      const k = used[ch] ?? 0;
      used[ch] = k + 1;
      return { ch, n: c[k % c.length] };
    });
}

const SECRET = encode("oltin shu yerda")
  .map((x) => x.n)
  .join(", ");

/** Kitob shifri: har bir son — kalit matndagi so‘zning tartib raqami, harf esa o‘sha so‘zning bosh harfi. */
export function BookCipher() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [msg, setMsg] = useState("xazina tog etagida");
  const [nums, setNums] = useState(SECRET);
  const [hover, setHover] = useState<number | null>(null);
  const [showNums, setShowNums] = useState(true);

  const enc = encode(msg);
  const dec = (nums.match(/\d+/g) ?? []).slice(0, 40).map((s) => {
    const n = Number(s);
    return { n, ch: n >= 1 && n <= WORDS.length ? FIRST[n - 1].toLowerCase() : "?" };
  });
  const active = new Set(mode === "enc" ? enc.map((x) => x.n ?? -1) : dec.map((x) => x.n));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {(
            [
              ["enc", "Shifrlash"],
              ["dec", "Ochish"],
            ] as const
          ).map(([v, l]) => (
            <button
              key={v}
              type="button"
              onClick={() => setMode(v)}
              className={`rounded-md px-3 py-1.5 transition ${mode === v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-400">
          <input type="checkbox" checked={showNums} onChange={(e) => setShowNums(e.target.checked)} className="accent-neon" />
          So‘z raqamlarini ko‘rsatish
        </label>
      </div>

      <div className="mt-4 max-h-64 overflow-y-auto rounded-xl bg-paper p-4 font-serif text-[0.98rem] leading-8 text-ink">
        {WORDS.map((w, i) => {
          const n = i + 1;
          const on = active.has(n);
          return (
            <span key={i}>
              <span
                className={`rounded px-0.5 transition-colors ${
                  hover === n ? "bg-crimson text-paper" : on ? "bg-gold/30" : ""
                }`}
              >
                {showNums && <sup className="mr-0.5 font-sans text-[0.6rem] text-crimson/70">{n}</sup>}
                <b className={on ? "text-crimson" : "font-normal"}>{w.slice(0, 1)}</b>
                {w.slice(1)}
              </span>{" "}
            </span>
          );
        })}
      </div>

      {mode === "enc" ? (
        <>
          <label className="mt-5 block text-sm text-slate-400">
            Xabar:
            <input
              value={msg}
              maxLength={40}
              onChange={(e) => setMsg(e.target.value)}
              className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <AnimatePresence initial={false}>
              {enc.map((x, i) => (
                <motion.span
                  key={`${i}-${x.ch}-${x.n}`}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onMouseEnter={() => setHover(x.n)}
                  onMouseLeave={() => setHover(null)}
                  className={`flex cursor-default flex-col items-center rounded-md px-2 py-1 font-mono ${
                    x.n ? "bg-lab-2 text-amber hover:bg-amber hover:text-lab" : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  <span className="text-sm font-bold">{x.n ?? "?"}</span>
                  <span className="text-[0.6rem] opacity-70">{x.ch.toLowerCase()}</span>
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
          {enc.some((x) => !x.n) && (
            <p className="mt-2 text-xs text-rose-300">
              Qizil harflar uchun kalit matnda shu harf bilan boshlanadigan so‘z yo‘q — kalit matn qanchalik uzun bo‘lsa,
              shuncha yaxshi.
            </p>
          )}
        </>
      ) : (
        <>
          <label className="mt-5 block text-sm text-slate-400">
            Sonlar (vergul bilan):
            <input
              value={nums}
              onChange={(e) => setNums(e.target.value)}
              className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {dec.map((x, i) => (
              <span
                key={i}
                onMouseEnter={() => setHover(x.n)}
                onMouseLeave={() => setHover(null)}
                className="flex cursor-default flex-col items-center rounded-md bg-lab-2 px-2 py-1 font-mono hover:bg-neon hover:text-lab"
              >
                <span className="text-[0.6rem] opacity-70">{x.n}</span>
                <span className="text-sm font-bold text-neon">{x.ch}</span>
              </span>
            ))}
          </div>
        </>
      )}

      <p className="mt-6 text-xs tracking-wider text-slate-500 uppercase">Har bir harf uchun nechta son bor</p>
      <div className="mt-2 flex h-20 items-end gap-[3px]">
        {ALPHABET.split("").map((ch) => {
          const c = BY_LETTER[ch].length;
          return (
            <div key={ch} className="flex h-full flex-1 flex-col items-center justify-end" title={`${ch.toLowerCase()} — ${c} ta son`}>
              <span className="text-[0.55rem] text-slate-500">{c || ""}</span>
              <span className={`w-full rounded-t ${c ? "bg-neon/60" : "bg-rose-400/40"}`} style={{ height: `${Math.max(3, c * 7)}%` }} />
              <span className="mt-1 font-mono text-[0.6rem] text-slate-400">{ch.toLowerCase()}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Ko‘p uchraydigan harflar ko‘p «niqob»ga ega — shuning uchun shifrmatnda ular ajralib turmaydi.
      </p>
    </div>
  );
}
