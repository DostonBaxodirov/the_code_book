"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { mulberry32 } from "@/lib/cipher";

type Msg = { from: string; text: string; bad: boolean };

/** bad: haqiqatan shubhali xabar (o‘quv misoli). */
const MESSAGES: Msg[] = [
  { from: "Nodira", text: "Kecha o‘qigan detektivimda qotil oxirgi sahifada ma’lum bo‘ldi!", bad: false },
  { from: "Jasur", text: "Bu narxlar shunchaki bomba! Bozorda hamma narsa arzon.", bad: false },
  { from: "Malika", text: "Pentagon shaklidagi tort pishirdim, beshta burchagi bor.", bad: false },
  { from: "X", text: "Yuk payshanba kechasi daryo bo‘yidan o‘tadi. Hech kimga aytma.", bad: true },
  { from: "Sardor", text: "Futbolda bizning hujum chizig‘imiz bugun zo‘r o‘ynadi.", bad: false },
  { from: "Dilnoza", text: "Fizika darsida portlash reaksiyalari haqida taqdimot qilaman.", bad: false },
  { from: "Y", text: "Pulni har xil hisoblarga bo‘lib o‘tkaz, katta summa ko‘zga tashlanmasin.", bad: true },
  { from: "Bobur", text: "Ertaga tog‘ga chiqamiz, ovchilar qurolini ko‘rsatishga va’da berdi.", bad: false },
  { from: "Kamola", text: "Onam bilan bozorga boramiz, keyin choyxonada uchrashamiz.", bad: false },
  { from: "Z", text: "Qurol-yarog‘ partiyasi tayyor, kelishilgan joyda kutaman.", bad: true },
  { from: "Aziz", text: "Kompyuter o‘yinida dushman bazasiga hujum qildik, g‘alaba!", bad: false },
  { from: "Laylo", text: "Universitetga hujjat topshirdim, natijani kutyapman.", bad: false },
];

const DEFAULT_WORDS = ["bomba", "qotil", "portlash", "pentagon", "qurol", "hujum"];

const GIBBERISH = "hQEMA8x2Kf0pW1nB7tL9qZr3VyM4sJ6dEo";

function order(seed: number) {
  const rnd = mulberry32(seed);
  const idx = MESSAGES.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
const ENC_ORDER = order(2001);

/** Echelon uslubidagi kalit so‘z filtri: kimni belgilaydi, kimni o‘tkazib yuboradi va shifr nimani o‘zgartiradi. */
export function EchelonFilter() {
  const [words, setWords] = useState<string[]>(DEFAULT_WORDS);
  const [off, setOff] = useState<Set<string>>(() => new Set());
  const [draft, setDraft] = useState("");
  const [encPct, setEncPct] = useState(0);
  const [scan, setScan] = useState(0); // nechta xabar skanerlandi
  const [run, setRun] = useState(0);

  const active = words.filter((w) => !off.has(w));
  const encCount = Math.round((encPct / 100) * MESSAGES.length);
  const encrypted = new Set(ENC_ORDER.slice(0, encCount));

  useEffect(() => {
    if (run === 0) return;
    const timers = MESSAGES.map((_, k) => setTimeout(() => setScan(k + 1), 180 * (k + 1)));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  const start = () => {
    setScan(0);
    setRun((r) => r + 1);
  };

  const hit = (m: Msg, i: number) => {
    if (encrypted.has(i)) return null;
    const low = m.text.toLowerCase();
    return active.find((w) => low.includes(w)) ?? null;
  };

  const results = MESSAGES.map((m, i) => ({ m, i, enc: encrypted.has(i), w: hit(m, i) }));
  const done = run > 0 && scan >= MESSAGES.length;
  const flagged = results.filter((r) => r.w);
  const falsePos = flagged.filter((r) => !r.m.bad).length;
  const caught = flagged.filter((r) => r.m.bad).length;
  const missed = results.filter((r) => r.m.bad && !r.w).length;
  const blind = results.filter((r) => r.enc).length;

  const add = () => {
    const w = draft.trim().toLowerCase();
    if (w && !words.includes(w)) setWords((ws) => [...ws, w]);
    setDraft("");
  };

  return (
    <div>
      <p className="text-xs text-slate-400">Shubhali so‘zlar lug‘ati (bosib o‘chiring/yoqing):</p>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        {words.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() =>
              setOff((s) => {
                const n = new Set(s);
                if (n.has(w)) n.delete(w);
                else n.add(w);
                return n;
              })
            }
            className={`rounded-full border px-2.5 py-1 font-mono text-xs transition ${off.has(w) ? "border-lab-3 text-slate-500 line-through" : "border-rose-400/60 bg-rose-500/10 text-rose-200"}`}
          >
            {w}
          </button>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
          className="flex items-center gap-1"
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="yangi so‘z"
            className="w-28 rounded-full border border-lab-3 bg-lab px-2.5 py-1 font-mono text-xs text-slate-100 placeholder:text-slate-600"
          />
          <button type="submit" className="rounded-full border border-lab-3 px-2 py-1 text-xs text-slate-300 hover:border-neon/50">
            +
          </button>
        </form>
      </div>

      <label className="mt-4 flex items-center gap-3 text-xs text-slate-400">
        Shifrlangan xabarlar: <b className="w-10 font-mono text-sm text-neon">{encPct}%</b>
        <input type="range" min={0} max={100} step={25} value={encPct} onChange={(e) => setEncPct(+e.target.value)} className="flex-1 accent-neon" />
      </label>

      <div className="mt-3">
        <LabButton onClick={start}>{run ? "Qayta skanerlash" : "Filtrni ishga tushirish"}</LabButton>
      </div>

      <ul className="relative mt-4 space-y-1.5">
        {results.map(({ m, i, enc, w }) => {
          const scanned = run > 0 && i < scan;
          return (
            <li
              key={i}
              className={`flex items-start gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                scanned && w ? "border-rose-400/60 bg-rose-500/10" : scanned ? "border-lab-3 bg-lab-2" : "border-lab-3/60 bg-lab-2/50"
              }`}
            >
              <span className="w-14 shrink-0 font-mono text-[11px] text-slate-500">{m.from}</span>
              <span className={`flex-1 ${enc ? "font-mono text-xs break-all text-neon/70" : "text-slate-200"}`}>
                {enc ? GIBBERISH.slice(i % 6, i % 6 + 26) : m.text}
              </span>
              <span className="w-24 shrink-0 text-right text-[11px]">
                {scanned &&
                  (enc ? (
                    <span className="text-slate-500">o‘qib bo‘lmaydi</span>
                  ) : w ? (
                    <span className="text-rose-300">⚑ «{w}»</span>
                  ) : (
                    <span className="text-slate-600">toza</span>
                  ))}
                {done && m.bad && <span className="block text-amber">haqiqiy xavf</span>}
              </span>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 grid gap-2 sm:grid-cols-4">
            <Stat label="Belgilandi" v={flagged.length} tone="text-rose-300" />
            <Stat label="Ulardan begunoh" v={falsePos} tone="text-amber" />
            <Stat label="Xavf o‘tib ketdi" v={missed} tone="text-rose-300" />
            <Stat label="Ko‘r qoldi (shifr)" v={blind} tone="text-neon" />
            <p className="text-xs leading-relaxed text-slate-400 sm:col-span-4">
              {blind === MESSAGES.length
                ? "Hamma shifrlasa, filtr butunlay ko‘r: na begunohlarni, na jinoyatchilarni ko‘radi. Huquq-tartibot idoralari ham, fuqarolik erkinliklari tarafdorlari ham aynan shu fikrni aytadi — faqat xulosalari teskari."
                : `Filtr ${caught} ta haqiqiy xavfni ushladi, lekin ${falsePos} ta begunoh odamni ham «shubhali» ro‘yxatiga qo‘shdi. Ehtiyotkor jinoyatchi lug‘atdagi so‘zlarni ishlatmaydi — ${missed} ta xabar o‘tib ketdi.`}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stat({ label, v, tone }: { label: string; v: number; tone: string }) {
  return (
    <div className="rounded-lg border border-lab-3 bg-lab-2 p-2.5">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className={`font-mono text-2xl ${tone}`}>{v}</p>
    </div>
  );
}
