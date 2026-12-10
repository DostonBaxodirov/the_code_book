"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET, caesar, letterCounts, mulberry32, onlyLetters, vigenereLetters } from "@/lib/cipher";
import { UZ_FREQ } from "@/lib/frequencies";

/* ---------- topshiriqlar (o‘zimiz tuzgan matnlar; tutuq belgilari olib tashlangan) ---------- */

const T1_PLAIN = "BILIM KUCHDIR ILM OLISH HAR BIR INSONNING ENG KATTA BOYLIGIDIR";
const T1_SHIFT = 5;
const T1_CT = caesar(T1_PLAIN, T1_SHIFT);

const T2_PLAIN = "OLTIN KALIT";
const T2_SHIFT = 19;
const T2_CT = caesar(T2_PLAIN, T2_SHIFT);

const T3_PLAIN =
  "SHIFRLAR TARIXI SHIFR YARATUVCHILAR BILAN SHIFR BUZUVCHILAR ORASIDAGI MINGYILLIK BELLASHUVDIR HAR SAFAR KIMDIR BUZIB BOLMAYDIGAN SHIFR YARATDIM DESA BOSHQA BIRI UNING ZAIF JOYINI TOPADI CHASTOTALAR TAHLILI VIJENER SHIFRINI ENIGMANI VA BOSHQA KOPLAB SIRLARNI OCHIB BERDI ENDI NAVBAT SIZGA";

function derangement(seed: number) {
  const r = mulberry32(seed);
  for (;;) {
    const a = [...ALPHABET];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (a.every((ch, i) => ch !== ALPHABET[i])) return a.join("");
  }
}
const T3_KEY = derangement(1991); // ochiq harf → shifr harf
const T3_CT = T3_PLAIN.replace(/[A-Z]/g, (ch) => T3_KEY[ALPHABET.indexOf(ch)]);

const T4_PLAIN =
  "KRIPTOGRAFIYA FAQAT MATEMATIKA EMAS BU SABR VA ZIYRAKLIK SAN ATIDIR HAR BIR SHIFRMATN ORTIDA BIR ODAM TURADI UNING ODATLARI VA XATOLARI SHIFRNI OCHISHGA YORDAM BERADI ESDA TUTING ENG KUCHLI SHIFR HAM ODAM XATOSI TUFAYLI QULAYDI";
const T4_KEY = "XIVA";
const T4_LETTERS = onlyLetters(T4_PLAIN);
const T4_CT = vigenereLetters(T4_LETTERS, T4_KEY);
const groups5 = (s: string) => s.match(/.{1,5}/g)?.join(" ") ?? s;

const TASKS = [
  { t: "Sezar (oson)", d: "Har bir harf alifboda bir xil qadamga surilgan." },
  { t: "Sezar (qisqa)", d: "Matn juda qisqa — chastotalar yordam bermaydi. Barcha siljishlarni ko‘rib chiqing." },
  { t: "Almashtirish", d: "Har bir harf boshqa bitta harf bilan almashtirilgan. O‘zbek tilidagi harflar chastotasidan foydalaning." },
  { t: "Vijener", d: "Kalit so‘z bir necha harfdan iborat. Avval kalit uzunligini, keyin har bir harfini toping." },
];

/** Kodbuzar sinovi: kitobdagi usullar bilan to‘rtta shifrmatnni ochish. */
export function CodebreakerChallenge() {
  const [tab, setTab] = useState(0);
  const [solved, setSolved] = useState([false, false, false, false]);
  const markSolved = (k: number) => setSolved((s) => (s[k] ? s : s.map((v, i) => (i === k ? true : v))));
  const count = solved.filter(Boolean).length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {TASKS.map((t, k) => (
          <button
            key={t.t}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-lg border px-3 py-1.5 text-xs transition ${k === tab ? "border-neon bg-neon text-lab" : solved[k] ? "border-neon/50 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {solved[k] ? "✓ " : `${k + 1}. `}
            {t.t}
          </button>
        ))}
        <span className="ml-auto font-mono text-xs text-slate-400">
          ochildi: <b className="text-neon">{count}</b>/4
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-400">{TASKS[tab].d}</p>

      <div className="mt-3">
        {tab === 0 && <CaesarTask onSolve={() => markSolved(0)} solved={solved[0]} />}
        {tab === 1 && <ShortCaesarTask onSolve={() => markSolved(1)} solved={solved[1]} />}
        {tab === 2 && <SubstTask onSolve={() => markSolved(2)} solved={solved[2]} />}
        {tab === 3 && <VigenereTask onSolve={() => markSolved(3)} solved={solved[3]} />}
      </div>

      <AnimatePresence>
        {count === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mt-5 rounded-xl border border-amber/40 bg-amber/10 p-4 text-center">
            <p className="font-display text-2xl font-bold text-amber">Tabriklaymiz, kodbuzar!</p>
            <p className="mt-1 text-sm text-slate-300">
              Siz al-Kindiy, Bebbij va Kasiski bosib o‘tgan yo‘lni bir necha daqiqada takrorladingiz. Ikki ming yillik tarixning eng muhim saboqlari endi sizning
              qo‘lingizda.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CipherBox({ text }: { text: string }) {
  return <p className="rounded-lg border border-lab-3 bg-[#0b0e14] p-3 font-mono text-sm leading-relaxed tracking-wider break-words text-rose-200">{text}</p>;
}

function Solved({ show, text }: { show: boolean; text: string }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-lg border border-neon/40 bg-neon/5 p-3 text-sm text-slate-200">
          <b className="text-neon">Ochildi!</b> {text}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/* ---------- 1. Sezar ---------- */
function CaesarTask({ onSolve, solved }: { onSolve: () => void; solved: boolean }) {
  const [shift, setShift] = useState(0);
  const plain = caesar(T1_CT, -shift, false);
  const ok = shift === T1_SHIFT;
  return (
    <div>
      <CipherBox text={T1_CT} />
      <label className="mt-3 flex items-center gap-3 text-xs text-slate-400">
        Orqaga siljitish: <b className="w-6 font-mono text-base text-white">{shift}</b>
        <input
          type="range"
          min={0}
          max={25}
          value={shift}
          onChange={(e) => {
            const v = +e.target.value;
            setShift(v);
            if (v === T1_SHIFT) onSolve();
          }}
          className="flex-1 accent-neon"
        />
      </label>
      <p className={`mt-2 rounded-lg border p-3 font-mono text-sm tracking-wide ${ok ? "border-neon/40 text-neon" : "border-lab-3 text-slate-400"}`}>{plain}</p>
      <Solved show={solved} text="Sezar o‘zi ishlatgan usul — har bir harf 5 qadam surilgan. Bor-yo‘g‘i 25 ta kalit: hammasini sinash bir daqiqalik ish." />
    </div>
  );
}

/* ---------- 2. Qisqa Sezar ---------- */
function ShortCaesarTask({ onSolve, solved }: { onSolve: () => void; solved: boolean }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div>
      <CipherBox text={T2_CT} />
      <p className="mt-3 text-xs text-slate-400">Barcha 25 siljish. Ma’noli o‘zbekcha ibora qaysi qatorda?</p>
      <div className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-5">
        {Array.from({ length: 25 }, (_, k) => k + 1).map((s) => {
          const txt = caesar(T2_CT, -s, false);
          const chosen = pick === s;
          const good = chosen && s === T2_SHIFT;
          return (
            <button
              key={s}
              type="button"
              onClick={() => {
                setPick(s);
                if (s === T2_SHIFT) onSolve();
              }}
              className={`rounded border px-1.5 py-1 text-left font-mono text-[11px] transition ${
                good ? "border-neon bg-neon/10 text-neon" : chosen ? "border-rose-400/60 bg-rose-500/10 text-rose-200" : "border-lab-3 text-slate-400 hover:border-slate-400"
              }`}
            >
              <span className="text-slate-600">{s}:</span> {txt}
            </button>
          );
        })}
      </div>
      {pick !== null && pick !== T2_SHIFT && <p className="mt-2 text-xs text-rose-300">Bu ma’noli emas. Boshqasini qidiring.</p>}
      <Solved show={solved} text="«Oltin kalit». Qisqa matnda chastotalar ishlamaydi — lekin kalitlar kam bo‘lsa, hammasini ko‘zdan kechirish kifoya." />
    </div>
  );
}

/* ---------- 3. Monoalfavit almashtirish ---------- */
const T3_COUNTS = letterCounts(T3_CT);
const T3_TOTAL = onlyLetters(T3_CT).length;
const T3_PRESENT = ALPHABET.split("")
  .filter((c) => T3_COUNTS[c] > 0)
  .sort((a, b) => T3_COUNTS[b] - T3_COUNTS[a]);
const UZ_SORTED = Object.entries(UZ_FREQ)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 12);
const T3_ANSWER: Record<string, string> = Object.fromEntries(ALPHABET.split("").map((p, i) => [T3_KEY[i], p]));

function SubstTask({ onSolve, solved }: { onSolve: () => void; solved: boolean }) {
  const [map, setMap] = useState<Record<string, string>>({});
  const setOne = (c: string, v: string) => {
    const ch = v.toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
    const next = { ...map, [c]: ch };
    setMap(next);
    if (T3_PRESENT.every((x) => next[x] === T3_ANSWER[x])) onSolve();
  };
  const hint = () => {
    const c = T3_PRESENT.find((x) => map[x] !== T3_ANSWER[x]);
    if (c) setOne(c, T3_ANSWER[c]);
  };
  const reveal = () => {
    const full = Object.fromEntries(T3_PRESENT.map((x) => [x, T3_ANSWER[x]]));
    setMap(full);
    onSolve();
  };
  const used = new Set(Object.values(map).filter(Boolean));

  return (
    <div>
      <p className="rounded-lg border border-lab-3 bg-[#0b0e14] p-3 font-mono text-sm leading-relaxed tracking-wide break-words">
        {T3_CT.split("").map((ch, i) =>
          ch === " " ? (
            <span key={i}> </span>
          ) : map[ch] ? (
            <span key={i} className="text-neon">
              {map[ch].toLowerCase()}
            </span>
          ) : (
            <span key={i} className="text-rose-200/60">
              {ch}
            </span>
          ),
        )}
      </p>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_12rem]">
        <div>
          <p className="text-xs text-slate-400">Shifrmatn harflari (ko‘pdan kamga) — tagiga taxminiy ochiq harfni yozing:</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {T3_PRESENT.map((c) => {
              const pct = (T3_COUNTS[c] / T3_TOTAL) * 100;
              return (
                <div key={c} className="flex w-10 flex-col items-center">
                  <div className="flex h-16 w-full items-end justify-center">
                    <div className="w-4 rounded-t bg-rose-300/60" style={{ height: `${Math.max(4, pct * 4)}px` }} title={`${pct.toFixed(1)}%`} />
                  </div>
                  <span className="mt-0.5 font-mono text-sm text-rose-200">{c}</span>
                  <input
                    value={map[c] ?? ""}
                    onChange={(e) => setOne(c, e.target.value)}
                    aria-label={`${c} harfi o‘rniga`}
                    className={`mt-0.5 h-7 w-8 rounded border bg-lab text-center font-mono text-sm uppercase ${
                      map[c] && used.has(map[c]) && Object.values(map).filter((v) => v === map[c]).length > 1 ? "border-amber text-amber" : "border-lab-3 text-neon"
                    }`}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <LabButton variant="ghost" onClick={hint}>
              Bitta maslahat
            </LabButton>
            <LabButton variant="ghost" onClick={() => setMap({})}>
              Tozalash
            </LabButton>
            <LabButton variant="ghost" onClick={reveal}>
              Javobni ko‘rsatish
            </LabButton>
          </div>
        </div>
        <div className="rounded-lg border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs text-slate-400">O‘zbek tilida eng ko‘p uchraydigan harflar:</p>
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {UZ_SORTED.map(([ch, p]) => (
              <li key={ch} className="flex items-center gap-2">
                <span className="w-3 text-neon">{ch}</span>
                <span className="h-1.5 rounded bg-neon/50" style={{ width: `${p * 5}px` }} />
                <span className="text-slate-500">{p}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-slate-500">Maslahat: «SH» va «CH» juftlari ko‘p uchraydi.</p>
        </div>
      </div>
      <Solved show={solved} text="Al-Kindiyning IX asrdagi usuli bugun ham ishlaydi: matn yetarlicha uzun bo‘lsa, harflar o‘z «barmoq izini» qoldiradi." />
    </div>
  );
}

/* ---------- 4. Vijener ---------- */
function coincidence(col: string) {
  const n = col.length;
  if (n < 2) return 0;
  const c = letterCounts(col);
  return Object.values(c).reduce((s, x) => s + x * (x - 1), 0) / (n * (n - 1));
}
const column = (s: string, L: number, k: number) => s.split("").filter((_, i) => i % L === k).join("");
const IC_BY_L = Array.from({ length: 8 }, (_, i) => {
  const L = i + 1;
  const cols = Array.from({ length: L }, (_, k) => coincidence(column(T4_CT, L, k)));
  return cols.reduce((s, x) => s + x, 0) / L;
});
function bestShift(col: string) {
  const c = letterCounts(col);
  let best = 0;
  let bestScore = Infinity;
  for (let s = 0; s < 26; s++) {
    let chi = 0;
    for (let p = 0; p < 26; p++) {
      const exp = Math.max(0.05, UZ_FREQ[ALPHABET[p]]) / 100 * col.length;
      const obs = c[ALPHABET[(p + s) % 26]];
      chi += ((obs - exp) * (obs - exp)) / exp;
    }
    if (chi < bestScore) {
      bestScore = chi;
      best = s;
    }
  }
  return best;
}

const decryptWith = (key: number[]) =>
  T4_CT.split("")
    .map((ch, i) => ALPHABET[(ALPHABET.indexOf(ch) - key[i % key.length] + 26) % 26])
    .join("");

function VigenereTask({ onSolve, solved }: { onSolve: () => void; solved: boolean }) {
  const [L, setL] = useState<number | null>(null);
  const [key, setKey] = useState<number[]>([]);
  const maxIc = Math.max(...IC_BY_L);

  const chooseL = (l: number) => {
    setL(l);
    setKey(Array.from({ length: l }, () => 0));
  };
  const setShift = (k: number, s: number) => {
    if (!L) return;
    const next = key.map((v, i) => (i === k ? ((s % 26) + 26) % 26 : v));
    setKey(next);
    if (decryptWith(next) === T4_LETTERS) onSolve();
  };
  const suggest = (k: number) => {
    if (L) setShift(k, bestShift(column(T4_CT, L, k)));
  };

  const plain = L ? decryptWith(key) : "";

  return (
    <div>
      <CipherBox text={groups5(T4_CT)} />

      <p className="mt-4 text-xs text-slate-400">
        1-qadam. Kalit uzunligini tanlang. Ustunlar soni to‘g‘ri bo‘lsa, har bir ustun oddiy Sezar shifriga aylanadi va harflar «o‘zbekcha» taqsimlanadi — bir xil
        harflar uchrashish ehtimoli (tasodif indeksi) ko‘tariladi:
      </p>
      <div className="mt-2 flex items-end gap-2">
        {IC_BY_L.map((ic, i) => (
          <button key={i} type="button" onClick={() => chooseL(i + 1)} className="flex flex-col items-center gap-1">
            <span className="font-mono text-[9px] text-slate-500">{(ic * 100).toFixed(1)}</span>
            <motion.span
              className={`w-7 rounded-t ${L === i + 1 ? "bg-neon" : "bg-slate-500/60 hover:bg-slate-400"}`}
              initial={{ height: 0 }}
              animate={{ height: Math.max(4, (ic / maxIc) * 70) }}
            />
            <span className={`font-mono text-xs ${L === i + 1 ? "text-neon" : "text-slate-400"}`}>{i + 1}</span>
          </button>
        ))}
      </div>

      {L && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <p className="text-xs text-slate-400">2-qadam. Har bir ustun uchun kalit harfini tanlang (yoki chastotalar bo‘yicha taklif oling):</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {key.map((s, k) => (
              <div key={k} className="flex flex-col items-center gap-1 rounded-lg border border-lab-3 bg-lab-2 p-2">
                <span className="text-[10px] text-slate-500">{k + 1}-ustun</span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setShift(k, s - 1)} className="h-6 w-6 rounded border border-lab-3 text-slate-300" aria-label="oldingi harf">
                    ‹
                  </button>
                  <span className="w-6 text-center font-mono text-lg text-amber">{ALPHABET[s]}</span>
                  <button type="button" onClick={() => setShift(k, s + 1)} className="h-6 w-6 rounded border border-lab-3 text-slate-300" aria-label="keyingi harf">
                    ›
                  </button>
                </div>
                <button type="button" onClick={() => suggest(k)} className="text-[10px] text-neon hover:underline">
                  taklif
                </button>
              </div>
            ))}
          </div>
          <p className="mt-3 rounded-lg border border-lab-3 p-3 font-mono text-xs leading-relaxed tracking-wide break-words text-slate-300">{groups5(plain).toLowerCase()}</p>
          {L !== T4_KEY.length && L % T4_KEY.length !== 0 && <p className="mt-2 text-xs text-amber">Matn ma’noli chiqmayaptimi? Ehtimol, kalit uzunligi boshqacha.</p>}
        </motion.div>
      )}
      <Solved show={solved} text={`Kalit — «${T4_KEY}». Bebbij va Kasiski aynan shunday qilgan: avval kalit uzunligi, keyin har bir ustun alohida chastotalar bilan.`} />
    </div>
  );
}
