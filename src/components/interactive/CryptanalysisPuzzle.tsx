"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, keywordAlphabet, letterCounts, substitute } from "@/lib/cipher";
import { LabButton } from "@/components/ui/Lab";

// O‘zimiz yozgan o‘zbekcha matn — kalit so‘z bilan shifrlangan
const PLAIN =
  "BAG‘DODDAGI HIKMAT UYIDA OLIMLAR KECHAYU KUNDUZ KITOB O‘QISHAR EDI. ULARDAN BIRI AL-KINDIY EDI. " +
  "U SHIFRLANGAN MAKTUBNI QO‘LIGA OLIB, HAR BIR BELGINI SANAB CHIQDI VA ENG KO‘P UCHRAGAN BELGI " +
  "TILDAGI ENG KO‘P UCHRAYDIGAN HARF BO‘LSA KERAK, DEB O‘YLADI. BU ODDIY FIKR ASRLAR DAVOMIDA " +
  "SINDIRIB BO‘LMAYDI DEB HISOBLANGAN SHIFRLARNI BIR NECHA DAQIQADA OCHISHGA IMKON BERDI.";
const KEY = keywordAlphabet("XORAZMIY ALGORITM");
const CIPHER = substitute(PLAIN, KEY);
/** to‘g‘ri javob: shifr harfi → ochiq harf */
const TRUTH: Record<string, string> = Object.fromEntries(
  KEY.split("").map((c, i) => [c, ALPHABET[i].toLowerCase()]),
);
const COUNTS = letterCounts(CIPHER);
const USED = ALPHABET.split("").filter((l) => COUNTS[l] > 0);
const SORTED = [...USED].sort((a, b) => COUNTS[b] - COUNTS[a]);
const WORDS = CIPHER.split(" ");
const SOLVED_TEXT = PLAIN.toLowerCase()
  .replace(/(^|\.\s+)([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase())
  .replace("bag‘dod", "Bag‘dod")
  .replace("al-kindiy", "al-Kindiy");

function neighbours(letter: string) {
  const s = new Set<string>();
  for (let i = 0; i < CIPHER.length; i++) {
    if (CIPHER[i] !== letter) continue;
    for (const j of [i - 1, i + 1]) {
      const c = CIPHER[j];
      if (c && ALPHABET.includes(c)) s.add(c);
    }
  }
  return s.size;
}

function pick(...letters: string[]): Record<string, string> {
  return Object.fromEntries(letters.map((l) => [l, TRUTH[l]]));
}

type Step = { title: string; body: React.ReactNode; apply?: Record<string, string>; focus: string[] };

function buildSteps(): Step[] {
  const [t1, t2, t3] = SORTED;
  const top4 = SORTED.slice(0, 4);
  const single = WORDS.find((w) => w.replace(/[^A-Z]/g, "").length === 1 && /^[A-Z][.,]?$/.test(w))!.replace(/[^A-Z]/g, "");
  const ganWords = WORDS.filter((w) => w.replace(/[.,]/g, "").endsWith(KEY[6] + KEY[0] + KEY[13]));
  const beforeApos: Record<string, number> = {};
  for (let i = 1; i < CIPHER.length; i++) if (CIPHER[i] === "‘") beforeApos[CIPHER[i - 1]] = (beforeApos[CIPHER[i - 1]] ?? 0) + 1;
  const apos = Object.entries(beforeApos).sort((a, b) => b[1] - a[1]);
  const g = KEY[6];
  const o = KEY[14];
  const edi = substitute("EDI", KEY);
  const bir = substitute("BIR", KEY);
  const va = substitute("VA", KEY);
  const bu = substitute("BU", KEY);

  return [
    {
      title: "1. Belgilarni sanaymiz",
      focus: [t1, t2],
      body: (
        <>
          Eng ko‘p uchragan belgilar: <b>{t1}</b> ({COUNTS[t1]} marta), <b>{t2}</b> ({COUNTS[t2]}) va{" "}
          <b>{t3}</b> ({COUNTS[t3]}). O‘zbek tilida eng ko‘p uchraydigan harflar — <b>a</b> va <b>i</b>.{" "}
          {t1} va {t2} deyarli teng, demak ular <b>a</b> va <b>i</b> bo‘lishi ehtimoli katta. Lekin qaysi
          biri qaysi? Shoshilmaymiz — matn qisqa, ko‘r-ko‘rona ishonib bo‘lmaydi.
        </>
      ),
    },
    {
      title: "2. Unlilar — «dilkash» harflar",
      focus: top4,
      body: (
        <>
          Unli harf deyarli har qanday harf bilan qo‘shni bo‘la oladi, undosh esa ko‘p harflardan
          «qochadi». Har bir belgining nechta turli qo‘shnisi borligini sanaymiz:{" "}
          {top4.map((l, i) => (
            <span key={l}>
              <b>{l}</b> — {neighbours(l)} ta{i < top4.length - 1 ? ", " : ""}
            </span>
          ))}
          . {t1} va {t2} eng «dilkash» — ular, ehtimol, unlilar. Bu birinchi qadamdagi taxminni
          tasdiqlaydi.
        </>
      ),
    },
    {
      title: "3. Bir harfli so‘z",
      focus: [single],
      apply: pick(single),
      body: (
        <>
          Shifrmatnda yolg‘iz turgan bitta belgi bor: <b>{single}</b>. O‘zbek tilida tez-tez uchraydigan
          yagona bir harfli so‘z — <b>«u»</b> (olmosh). Demak, <b>{single} = u</b>. (Muhim: bu hiyla faqat
          so‘zlar orasidagi bo‘sh joylar saqlanganda ishlaydi!)
        </>
      ),
    },
    {
      title: "4. «-gan» qo‘shimchasi",
      focus: [KEY[6], KEY[0], KEY[13]],
      apply: pick(KEY[6], KEY[0], KEY[13], KEY[8]),
      body: (
        <>
          {ganWords.length} ta so‘z bir xil uch belgi bilan tugaydi: <b>…{KEY[6] + KEY[0] + KEY[13]}</b> (
          {ganWords.slice(0, 3).join(", ")} …). O‘zbek tilida eng ko‘p uchraydigan qo‘shimchalardan biri —{" "}
          <b>«-gan»</b> (o‘qigan, yozgan). O‘rtadagi harf {t1}/{t2} juftligidan biri — demak u <b>a</b>!
          Shunday qilib: <b>{KEY[6]} = g</b>, <b>{KEY[0]} = a</b>, <b>{KEY[13]} = n</b>, qolgan unli esa{" "}
          <b>{KEY[8]} = i</b>.
        </>
      ),
    },
    {
      title: "5. Tutuq belgisi ‘ yordam beradi",
      focus: apos.map(([l]) => l),
      apply: pick(o),
      body: (
        <>
          O‘zbek lotin yozuvida ‘ belgisi faqat <b>o‘</b> va <b>g‘</b> harflarida uchraydi. Undan oldin
          kelgan belgilar: {apos.map(([l, n]) => `${l} (${n} marta)`).join(", ")}. {g} = g ekanini bilamiz,
          demak <b>{o} = o</b>. Har bir harfning o‘z «xarakteri» bor — u niqob ostida ham sezilib turadi.
        </>
      ),
    },
    {
      title: "6. Qisqa so‘zlarni taxmin qilamiz",
      focus: [edi[0], edi[1], bir[0], bir[2], va[0]],
      apply: pick(edi[0], edi[1], bir[0], bir[2], va[0]),
      body: (
        <>
          <b>{edi}</b> ikki marta uchraydi va «i» bilan tugaydi: bu — <b>«edi»</b>. <b>{bir}</b> ham ikki
          marta: «?i?» → <b>«bir»</b>. <b>{va}</b> → «?a» → <b>«va»</b>. Tekshiramiz: <b>{bu}</b> → «bu»
          — mos keldi! Endi matnning yarmidan ko‘pi o‘qila boshladi.
        </>
      ),
    },
    {
      title: "7. Qolganini so‘zlardan tiklaymiz",
      focus: [],
      apply: pick(...USED),
      body: (
        <>
          Bir nechta harf aniqlangach, ish tezlashadi. Masalan, <b>{substitute("BAG", KEY)}‘{substitute("DODDAGI", KEY)}</b>{" "}
          endi «bag‘doddagi» deb o‘qiladi, <b>{substitute("HIKMAT", KEY)}</b> — «?i??a?» → «hikmat». Shu
          tarzda qolgan harflar ham birin-ketin topiladi.
        </>
      ),
    },
    {
      title: "8. Kalitning o‘zini topamiz",
      focus: [],
      apply: { ...pick(...USED), ...Object.fromEntries(KEY.split("").map((c) => [c, TRUTH[c]])) },
      body: (
        <>
          Pastdagi «kalit jadvali»ga qarang: shifr alifbosi <b>X O R A Z M I Y …</b> bilan boshlanadi. Bu
          — kalit ibora: <b>XORAZMIY ALGORITM</b> (takrorlar olib tashlansa: XORAZMIYLGT), qolgan harflar
          esa alifbo tartibida. Matnda umuman uchramagan harflar (j, w, x) ham shu tariqa aniqlandi.
        </>
      ),
    },
  ];
}

const STEPS = buildSteps();

export function CryptanalysisPuzzle() {
  const steps = STEPS;
  const [map, setMap] = useState<Record<string, string>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState(0);
  const [focus, setFocus] = useState<string[]>([]);

  const assign = (cipherLetter: string, plain: string) => {
    setMap((m) => {
      const next = { ...m };
      if (!plain) {
        delete next[cipherLetter];
        return next;
      }
      for (const k of Object.keys(next)) if (next[k] === plain) delete next[k];
      next[cipherLetter] = plain;
      return next;
    });
  };

  const applyStep = (i: number) => {
    const s = steps[i];
    if (s.apply) setMap((m) => ({ ...m, ...s.apply }));
    setFocus(s.focus);
    setDone((d) => Math.max(d, i + 1));
  };

  const correct = USED.filter((l) => map[l] === TRUTH[l]).length;
  const solved = correct === USED.length;
  const inverse: Record<string, string> = {};
  for (const [c, p] of Object.entries(map)) inverse[p] = c;

  return (
    <div
      tabIndex={0}
      className="outline-none"
      onKeyDown={(e) => {
        if (!sel) return;
        if (/^[a-zA-Z]$/.test(e.key)) {
          assign(sel, e.key.toLowerCase());
          e.preventDefault();
        } else if (e.key === "Backspace" || e.key === "Delete") {
          assign(sel, "");
          e.preventDefault();
        } else if (e.key === "Escape") setSel(null);
      }}
    >
      {/* Shifrmatn */}
      <div className="rounded-xl bg-lab-2 p-4 leading-none">
        <div className="flex flex-wrap gap-x-3 gap-y-3">
          {WORDS.map((w, wi) => (
            <span key={wi} className="flex">
              {w.split("").map((ch, ci) => {
                const isL = ALPHABET.includes(ch);
                if (!isL)
                  return (
                    <span key={ci} className="flex w-2.5 flex-col items-center justify-end pb-1 font-mono text-slate-500">
                      {ch}
                    </span>
                  );
                const guess = map[ch];
                const on = sel === ch;
                const foc = focus.includes(ch);
                return (
                  <button
                    key={ci}
                    type="button"
                    onClick={() => setSel(on ? null : ch)}
                    className={`flex w-[1.15rem] flex-col items-center rounded-sm py-0.5 transition sm:w-5 ${
                      on ? "bg-neon/25" : foc ? "bg-amber/20" : "hover:bg-lab-3"
                    }`}
                  >
                    <span className="font-mono text-[0.7rem] text-slate-500">{ch}</span>
                    <span className={`h-5 font-mono text-base font-bold ${guess ? "text-neon" : "text-slate-700"}`}>
                      {guess ?? "·"}
                    </span>
                  </button>
                );
              })}
            </span>
          ))}
        </div>
      </div>

      {/* Tanlangan belgi uchun kiritish */}
      <div className="mt-3 flex min-h-10 flex-wrap items-center gap-3 text-sm">
        {sel ? (
          <>
            <span className="text-slate-300">
              <b className="font-mono text-amber">{sel}</b> belgisi ({COUNTS[sel]} marta) qaysi harf?
            </span>
            <input
              key={sel}
              autoFocus
              maxLength={1}
              value={map[sel] ?? ""}
              onChange={(e) => assign(sel, e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
              className="w-12 rounded-md border border-neon/50 bg-lab-2 px-2 py-1 text-center font-mono text-lg text-neon outline-none"
              aria-label={`${sel} belgisi uchun harf`}
            />
            <span className="text-xs text-slate-500">yoki klaviaturada harfni bosing · Esc — bekor qilish</span>
          </>
        ) : (
          <span className="text-slate-500">Shifrmatndagi istalgan belgini bosing va uning o‘rniga qaysi harf turishini taxmin qiling.</span>
        )}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Chastota paneli */}
        <div>
          <p className="mb-2 text-xs tracking-wider text-slate-500 uppercase">Shifrmatn chastotalari</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-2">
            {SORTED.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setSel(l)}
                className={`flex items-center gap-2 rounded px-1.5 py-0.5 text-left text-xs transition ${
                  sel === l ? "bg-neon/20" : "hover:bg-lab-3"
                }`}
              >
                <span className="w-3 font-mono font-bold text-amber">{l}</span>
                <span className="h-2 flex-1 overflow-hidden rounded bg-lab-3">
                  <span className="block h-full bg-amber/70" style={{ width: `${(COUNTS[l] / COUNTS[SORTED[0]]) * 100}%` }} />
                </span>
                <span className="w-5 text-right font-mono text-slate-400">{COUNTS[l]}</span>
                <span className="w-3 font-mono font-bold text-neon">{map[l] ?? ""}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Maslahatlar */}
        <div>
          <p className="mb-2 text-xs tracking-wider text-slate-500 uppercase">Kriptoanalitik qadamlari</p>
          <div className="space-y-2">
            {steps.map((s, i) => {
              const open = i <= done;
              return (
                <div
                  key={s.title}
                  className={`rounded-lg border px-3 py-2 transition ${
                    i < done ? "border-neon/30 bg-neon/5" : open ? "border-amber/40 bg-lab-2" : "border-lab-3 opacity-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100">{s.title}</span>
                    {open && (
                      <button
                        type="button"
                        onClick={() => applyStep(i)}
                        className="shrink-0 rounded-md bg-neon/15 px-2 py-0.5 text-xs text-neon hover:bg-neon/25"
                      >
                        {i < done ? "Qayta ko‘rsatish" : s.apply ? "Qo‘llash" : "Ko‘rsatish"}
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {i < done && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pt-1 text-[0.82rem] leading-relaxed text-slate-300"
                      >
                        {s.body}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kalit jadvali */}
      <div className="no-scrollbar mt-6 overflow-x-auto">
        <p className="mb-1 text-xs tracking-wider text-slate-500 uppercase">Kalit jadvali (ochiq alifbo → shifr alifbosi)</p>
        <div className="grid w-max grid-cols-[repeat(26,1.6rem)] gap-0.5 font-mono text-sm">
          {ALPHABET.split("").map((ch) => (
            <span key={ch} className="text-center text-slate-500">
              {ch.toLowerCase()}
            </span>
          ))}
          {ALPHABET.split("").map((ch) => {
            const c = inverse[ch.toLowerCase()];
            return (
              <motion.span
                key={`k-${ch}-${c ?? ""}`}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`rounded py-1 text-center font-bold ${c ? "bg-amber text-lab" : "bg-lab-3 text-slate-600"}`}
              >
                {c ?? "–"}
              </motion.span>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-lab-3">
            <motion.div className="h-full bg-neon" animate={{ width: `${(correct / USED.length) * 100}%` }} />
          </div>
          To‘g‘ri topildi: {correct} / {USED.length}
        </div>
        <LabButton
          variant="ghost"
          onClick={() => {
            setMap({});
            setDone(0);
            setFocus([]);
            setSel(null);
          }}
        >
          Boshidan boshlash
        </LabButton>
      </div>

      <AnimatePresence>
        {solved && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 rounded-xl border border-neon/40 bg-neon/10 p-4 text-sm leading-relaxed text-teal-50"
          >
            <p className="mb-2 font-semibold text-neon">Shifr buzildi! Ochiq matn:</p>
            <p className="font-serif text-base italic">{SOLVED_TEXT}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
