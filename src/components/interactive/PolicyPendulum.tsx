"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Mode = "book" | "real" | "you";
type Ev = { year: string; t: string; d: string; angle: number };

/** angle: manfiy — kriptografik erkinlik tomonga, musbat — nazorat (majburiy omonat) tomonga. */
const BOOK: Ev[] = [
  { year: "Bugun", t: "Bahs qizg‘in", d: "Erkinlik tarafdorlari va biznes kuchli shifrni, huquq-tartibot idoralari esa cheklovlarni talab qiladi.", angle: 0 },
  { year: "Yaqin kelajak", t: "Internet savdo o‘sadi", d: "Hech bir davlat elektron savdoni bo‘g‘adigan qonunni xohlamaydi — kuchli shifr tarafdorlari yutadi.", angle: -32 },
  {
    year: "Faraz",
    t: "Fojia va dalil",
    d: "Agar tinglash dahshatli hujumni oldini olishi mumkin bo‘lgani isbotlansa, jamoatchilik majburiy omonatni qo‘llaydi: omonatsiz kalit bilan shifrlash qonunbuzarlikka aylanadi.",
    angle: 38,
  },
  { year: "Faraz", t: "Ishonch suiiste’mol qilinadi", d: "Hukumat omonatdagi kalitlarni noto‘g‘ri ishlatsa, jamiyat yana kriptografik erkinlikni talab qiladi.", angle: -34 },
  { year: "Xulosa", t: "Mayatnik", d: "Qonunni o‘zgartirib bo‘ladi. Hal qiluvchi savol — jamiyat ko‘proq kimdan qo‘rqadi: jinoyatchilardanmi yoki hukumatdanmi?", angle: -6 },
];

const REAL: Ev[] = [
  { year: "1996", t: "Zimmermann ishi yopildi", d: "Uch yillik tergovdan so‘ng prokuratura ayblovdan voz kechdi. PGP qonuniy mahsulotga aylandi.", angle: -14 },
  { year: "2000", t: "Eksport cheklovlari yumshatildi", d: "AQSh kuchli shifrlash dasturlarini chetga chiqarishga qo‘yilgan ko‘p cheklovlarni olib tashladi. Internet savdo gurkirab o‘sdi.", angle: -32 },
  { year: "2001", t: "11-sentabr", d: "Terror hujumlaridan keyin ko‘plab davlatlarda razvedka va kuzatuv vakolatlari keskin kengaytirildi.", angle: 30 },
  { year: "2013", t: "Snouden hujjatlari", d: "Ommaviy elektron kuzatuv dasturlari haqidagi hujjatlar e’lon qilindi. Javob sifatida yirik kompaniyalar shifrlashni ommaviy yoqa boshladi.", angle: -26 },
  {
    year: "2016",
    t: "Apple va FBI · WhatsApp",
    d: "Apple qulflangan telefon uchun maxsus «orqa eshik» yozishdan bosh tortdi. WhatsApp esa milliarddan ortiq foydalanuvchi uchun uchidan-uchigacha shifrlashni yoqdi.",
    angle: -30,
  },
  {
    year: "2016–2018",
    t: "«Qonuniy kirish» qonunlari",
    d: "Britaniya va Avstraliya kompaniyalardan zarurat bo‘lganda shifrlangan ma’lumotga kirishda yordam berishni talab qilishga imkon beruvchi qonunlar qabul qildi.",
    angle: 20,
  },
  { year: "Bugun", t: "Bahs davom etmoqda", d: "Shifrlangan xabarlarni skanerlash takliflari ko‘plab mamlakatlarda qizg‘in muhokama qilinmoqda. Mayatnik hamon tebranadi.", angle: 4 },
];

const PX = 200;
const PY = 24;
const LEN = 150;

/** Kriptografik siyosat mayatnigi: erkinlik va nazorat orasida. */
export function PolicyPendulum() {
  const [mode, setMode] = useState<Mode>("book");
  const [i, setI] = useState(0);
  const [fear, setFear] = useState(50); // 0 — hukumatdan qo‘rqadi, 100 — jinoyatchilardan

  const events = mode === "real" ? REAL : BOOK;
  const ev = events[Math.min(i, events.length - 1)];
  const angle = mode === "you" ? Math.round((fear - 50) * 0.84) : ev.angle;

  const choose = (m: Mode) => {
    setMode(m);
    setI(0);
  };

  return (
    <div>
      <div className="inline-flex flex-wrap rounded-lg border border-lab-3 p-0.5 text-xs">
        {(
          [
            ["book", "Singxning bashorati"],
            ["real", "Kitobdan keyin nima bo‘ldi"],
            ["you", "O‘zingiz hal qiling"],
          ] as [Mode, string][]
        ).map(([m, l]) => (
          <button key={m} type="button" onClick={() => choose(m)} className={`rounded-md px-3 py-1.5 transition ${mode === m ? "bg-neon text-lab" : "text-slate-300 hover:text-white"}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-center gap-4 md:grid-cols-[1.1fr_1fr]">
        <svg viewBox="0 0 400 210" className="w-full rounded-xl border border-lab-3 bg-[#0b0e14]" role="img" aria-label="Siyosat mayatnigi">
          <path d={`M ${PX - 128} ${PY + 100} A ${LEN} ${LEN} 0 0 0 ${PX + 128} ${PY + 100}`} fill="none" stroke="#232a36" strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${PX - 128} ${PY + 100} A ${LEN} ${LEN} 0 0 0 ${PX - 60} ${PY + 138}`} fill="none" stroke="#5eead4" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${PX + 60} ${PY + 138} A ${LEN} ${LEN} 0 0 0 ${PX + 128} ${PY + 100}`} fill="none" stroke="#fb7185" strokeOpacity={0.5} strokeWidth={10} strokeLinecap="round" />
          <text x={22} y={196} className="fill-neon font-sans text-[11px] font-semibold">
            Kriptografik erkinlik
          </text>
          <text x={378} y={196} textAnchor="end" className="fill-rose-300 font-sans text-[11px] font-semibold">
            Majburiy omonat
          </text>
          <rect x={PX - 40} y={PY - 10} width={80} height={6} rx={3} className="fill-slate-600" />
          <motion.g animate={{ rotate: -angle }} transition={{ type: "spring", stiffness: 30, damping: 3.5 }}>
            <circle cx={PX} cy={PY} r={LEN + 20} fill="transparent" />
            <line x1={PX} y1={PY} x2={PX} y2={PY + LEN} stroke="#94a3b8" strokeWidth={2} />
            <circle cx={PX} cy={PY + LEN} r={17} className="fill-amber stroke-lab" strokeWidth={3} />
            <text x={PX} y={PY + LEN + 4} textAnchor="middle" className="fill-lab font-sans text-[11px] font-bold">
              ⚖
            </text>
          </motion.g>
          <circle cx={PX} cy={PY} r={4} className="fill-slate-300" />
        </svg>

        <div>
          {mode !== "you" ? (
            <>
              <AnimatePresence mode="wait">
                <motion.div key={`${mode}${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="rounded-xl border border-lab-3 bg-lab-2 p-4">
                  <p className="font-mono text-xs text-amber">{ev.year}</p>
                  <p className="mt-0.5 font-semibold text-white">{ev.t}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{ev.d}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-3 flex items-center gap-2">
                <LabButton onClick={() => setI((k) => Math.min(events.length - 1, k + 1))} disabled={i >= events.length - 1}>
                  Keyingi voqea →
                </LabButton>
                <LabButton variant="ghost" onClick={() => setI(0)}>
                  Boshidan
                </LabButton>
                <span className="ml-auto font-mono text-xs text-slate-500">
                  {i + 1}/{events.length}
                </span>
              </div>
              {mode === "real" && <p className="mt-2 text-[11px] text-slate-500">Bu bo‘lim kitobdan tashqari: kitob yozilgandan keyingi voqealar, qisqa va soddalashtirilgan.</p>}
            </>
          ) : (
            <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
              <p className="text-sm font-semibold text-white">Jamiyat ko‘proq kimdan qo‘rqadi?</p>
              <input type="range" min={0} max={100} value={fear} onChange={(e) => setFear(+e.target.value)} className="mt-3 w-full accent-amber" aria-label="Qo‘rquv" />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>hukumatdan</span>
                <span>jinoyatchilardan</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {fear < 35
                  ? "Odamlar kuzatuvdan ko‘proq xavotirda — qonunlar kuchli shifrni himoya qiladi, omonat talab qilinmaydi."
                  : fear > 65
                    ? "Odamlar jinoyatdan ko‘proq qo‘rqadi — kalitlarni omonatga topshirish majburiy bo‘lishi mumkin."
                    : "Muvozanat: bahs davom etadi, murosaga keluvchi yechimlar izlanadi."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
