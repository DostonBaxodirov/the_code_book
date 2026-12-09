"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CartoucheView } from "@/components/interactive/CartoucheView";
import { LabButton } from "@/components/ui/Lab";
import { RAMESSES } from "@/lib/hieroglyphs";

const LANGS = [
  { id: "greek", label: "Yunoncha", word: "helios", verdict: "«Helios-?-s-s» — bunday fir’avn yo‘q. Demak, bu belgilarni yozganlar yunoncha gapirmagan." },
  { id: "coptic", label: "Koptcha", word: "ra", verdict: "" },
  { id: "arabic", label: "Arabcha", word: "shams", verdict: "«Shams-?-s-s»? Arab tili Misrga bu yozuvdan ming yillar keyin kirib kelgan." },
  { id: "uzbek", label: "O‘zbekcha", word: "quyosh", verdict: "«Quyosh-?-s-s» — qadimgi misrliklar o‘zbekcha bilmagan, albatta 🙂" },
] as const;
type LangId = (typeof LANGS)[number]["id"];

const REBUSES = [
  { pics: ["🪨", "🐸"], parts: ["tosh", "baqa"], answer: "toshbaqa", result: "🐢", en: "stone-frog" },
  { pics: ["❄️", "👴"], parts: ["qor", "bobo"], answer: "qorbobo", result: "🎅", en: "snow-grandpa" },
  { pics: ["🐪", "🐦"], parts: ["tuya", "qush"], answer: "tuyaqush", result: "", en: "camel-bird" },
  { pics: ["👁️", "🪞", "K"], parts: ["ko‘z", "oyna", "k"], answer: "ko‘zoynak", result: "👓", en: "eye-mirror-k" },
  { pics: ["🐴", "👂"], parts: ["ot", "quloq"], answer: "otquloq", result: "🌿", en: "horse-ear" },
];
const norm = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ'`\s-]/g, "");

/** Ramzes kartushi va rebus tamoyili. */
export function RamsesRebus() {
  const [lang, setLang] = useState<LangId | null>(null);
  const [faint, setFaint] = useState(false);
  const [ri, setRi] = useState(0);
  const [guess, setGuess] = useState("");
  const [shown, setShown] = useState<boolean[]>(REBUSES.map(() => false));

  useEffect(() => {
    if (!faint) return;
    const t = setTimeout(() => setFaint(false), 2600);
    return () => clearTimeout(t);
  }, [faint]);

  function pickLang(id: LangId) {
    setLang(id);
    if (id === "coptic") setFaint(true);
  }

  const L = LANGS.find((l) => l.id === lang);
  const r = REBUSES[ri];
  const correct = norm(guess) === norm(r.answer);
  const open = shown[ri] || correct;

  function reveal() {
    setShown((s) => s.map((v, i) => (i === ri ? true : v)));
  }
  function go(d: number) {
    setRi((x) => (x + d + REBUSES.length) % REBUSES.length);
    setGuess("");
  }

  return (
    <div className="space-y-6">
      {/* Ramzes */}
      <motion.div animate={faint ? { filter: ["blur(0px)", "blur(3px)", "blur(0px)"], rotate: [0, -1.5, 0] } : { filter: "blur(0px)", rotate: 0 }} transition={{ duration: 2.4 }} className="relative rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-amber uppercase">Abu-Simbel ibodatxonasidan kartush · 14-sentabr, 1822</p>
        <div className="mt-4 flex justify-center">
          <CartoucheView c={RAMESSES} big tone={(i) => (i >= 2 ? "text-neon" : i === 0 && lang === "coptic" ? "text-amber" : undefined)} />
        </div>
        <p className="mt-4 text-center font-mono text-2xl tracking-widest text-white">
          <span className={lang ? "text-amber" : "text-rose-300"}>{L ? L.word : "?"}</span>-<span className="text-rose-300">{lang === "coptic" ? "m" : "?"}</span>-<span className="text-neon">s</span>-
          <span className="text-neon">s</span>
        </p>
        <p className="mt-3 text-center text-sm text-slate-400">Oxirgi ikki belgi — «s», lug‘atdan ma’lum. Birinchisi quyosh rasmi. Agar u semagramma bo‘lsa, qaysi tildagi «quyosh» deb o‘qiladi?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {LANGS.map((l) => (
            <LabButton key={l.id} variant={lang === l.id ? "primary" : "ghost"} onClick={() => pickLang(l.id)}>
              {l.label}: «{l.word}»
            </LabButton>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {L && (
            <motion.div key={L.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 text-center text-sm">
              {L.id === "coptic" ? (
                <p className="text-slate-200">
                  <b className="font-display text-2xl text-amber">RAMSES!</b>
                  <br />
                  «Ra-?-s-s» ga unlilarni qo‘shib, yo‘qolgan harfni «m» deb olsak — eng qadimgi va eng buyuk fir’avnlardan birining ismi chiqadi. Demak, qadimgi
                  misrliklar ismlarini ham tovushlar bilan yozgan va ular kopt tilining ajdodida gapirgan.
                </p>
              ) : (
                <p className="text-slate-400">{L.verdict}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {faint && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-lab/80">
              <motion.p initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="text-center font-display text-3xl font-bold text-amber italic">
                «Je tiens l’affaire!»
                <span className="mt-2 block font-sans text-sm font-normal text-slate-300 not-italic">…va Shampolyon hushidan ketib, besh kun to‘shakda yotdi 😵</span>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Rebuslar */}
      <div className="rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-neon uppercase">O‘zbekcha rebuslar · {ri + 1} / {REBUSES.length}</p>
        <div className="mt-4 flex items-center justify-center gap-3">
          {r.pics.map((p, i) => (
            <span key={`${ri}-${i}`} className="flex items-center gap-3">
              {i > 0 && <span className="text-2xl text-slate-500">+</span>}
              <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.12 }} className={`text-5xl ${p.length === 1 ? "font-mono font-bold text-slate-200" : ""}`}>
                {p}
              </motion.span>
            </span>
          ))}
        </div>
        <div className="mx-auto mt-4 flex max-w-sm gap-2">
          <input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Qanday so‘z?"
            className={`w-full rounded-lg border bg-lab px-3 py-2 text-center font-mono text-white outline-none ${correct ? "border-neon" : "border-lab-3 focus:border-neon/60"}`}
          />
          <LabButton variant="ghost" onClick={reveal} disabled={open}>
            Javob
          </LabButton>
        </div>
        <AnimatePresence mode="wait">
          {open && (
            <motion.div key={`ans-${ri}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-center text-sm">
              <p className="text-slate-200">
                {r.parts.join(" + ")} = <b className="font-display text-xl text-neon">{r.answer}</b> {r.result}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Inglizcha o‘ylaydigan odam esa xuddi shu rasmlarni «{r.en}» deb o‘qiydi — rebus faqat o‘z tilida ishlaydi.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="mt-4 flex justify-center gap-2">
          <LabButton variant="ghost" onClick={() => go(-1)}>
            ←
          </LabButton>
          <LabButton onClick={() => go(1)}>Keyingi rebus →</LabButton>
        </div>
      </div>
    </div>
  );
}
