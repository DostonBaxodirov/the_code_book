"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CartoucheView } from "@/components/interactive/CartoucheView";
import { LabButton } from "@/components/ui/Lab";
import { ALEXANDER, CLEOPATRA, flat, PTOLEMY, SIGNS, type Cartouche, type SignId } from "@/lib/hieroglyphs";

type Stage = {
  title: string;
  source: string;
  c: Cartouche;
  answer: string[]; // har bir belgi uchun to‘g‘ri tovush
  given: number[]; // oldindan ma’lum (lug‘atdan) belgilar
  palette: string[];
  learns: SignId[];
};

const P_IDS = flat(PTOLEMY);
const FEM = "♀";

const STAGES: Stage[] = [
  { title: "1. Ptolemey", source: "Benks obeliski · yunoncha: ΠΤΟΛΕΜΑΙΟΣ", c: PTOLEMY, answer: ["p", "t", "o", "l", "m", "e", "s"], given: [], palette: ["e", "l", "s", "p", "m", "o", "t"], learns: P_IDS },
  {
    title: "2. Kleopatra",
    source: "Benks obeliski · yunoncha: ΚΛΕΟΠΑΤΡΑ",
    c: CLEOPATRA,
    answer: ["k", "l", "e", "o", "p", "a", "t", "r", "a", FEM, FEM],
    given: [1, 2, 3, 4, 9, 10],
    palette: ["t", "r", "k", "a", "p", "e", "o", "l"],
    learns: ["hill", "vulture", "hand", "mouth"],
  },
  { title: "3. Sirli kartush", source: "Yunoncha tarjimasi yo‘q", c: ALEXANDER, answer: ["a", "l", "k", "s", "e", "n", "t", "r", "s"], given: [0, 1, 3, 4, 6, 7], palette: [], learns: ["basket", "water", "bolt"] },
];
const NAMES = ["Arsinoe", "Aleksandros", "Antonius", "Tiberius"];
const RIGHT_NAME = "Aleksandros";

/** Shampolyon izidan: kartushdan kartushga tovushlar lug‘atini to‘plash. */
export function CartoucheSolver() {
  const [stage, setStage] = useState(0);
  const [unlocked, setUnlocked] = useState(0);
  const [assign, setAssign] = useState<Record<string, string>>({});
  const [sel, setSel] = useState<number | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [name, setName] = useState<string | null>(null);

  const s = STAGES[stage];
  const ids = flat(s.c);
  const k = (st: number, i: number) => `${st}-${i}`;

  useEffect(() => {
    if (shake === null) return;
    const t = setTimeout(() => setShake(null), 500);
    return () => clearTimeout(t);
  }, [shake]);

  const value = (st: number, i: number): string | undefined =>
    STAGES[st].given.includes(i) || (st === 2 && name === RIGHT_NAME) ? STAGES[st].answer[i] : assign[k(st, i)];
  const solved = (st: number) =>
    st === 2 ? name === RIGHT_NAME : STAGES[st].answer.every((_, i) => value(st, i) === STAGES[st].answer[i]);

  // o‘rganilgan belgilar lug‘ati
  const dict: { id: SignId; sound: string; st: number }[] = [];
  STAGES.forEach((st, si) => {
    if (!solved(si)) return;
    st.learns.forEach((id) => {
      if (dict.some((d) => d.id === id)) return;
      const idx = flat(st.c).indexOf(id);
      dict.push({ id, sound: st.answer[idx], st: si });
    });
  });

  function choose(letter: string) {
    if (sel === null) return;
    if (s.answer[sel] === letter) {
      const same = ids.map((id, i) => (id === ids[sel] ? i : -1)).filter((i) => i >= 0);
      setAssign((a) => ({ ...a, ...Object.fromEntries(same.map((i) => [k(stage, i), letter])) }));
      const nextEmpty = s.answer.findIndex((_, i) => i !== sel && !same.includes(i) && value(stage, i) === undefined);
      setSel(nextEmpty >= 0 ? nextEmpty : null);
    } else {
      setShake(sel);
    }
  }

  function autoFill() {
    setAssign((a) => ({ ...a, ...Object.fromEntries(s.answer.map((v, i) => [k(stage, i), v])) }));
    setSel(null);
  }

  function goNext() {
    const n = Math.min(STAGES.length - 1, stage + 1);
    setUnlocked((u) => Math.max(u, n));
    setStage(n);
    setSel(null);
  }

  const done = solved(stage);
  const tone = (i: number) => {
    const v = value(stage, i);
    if (stage === 2 && !done && !s.given.includes(i)) return "text-rose-300";
    if (s.given.includes(i)) return "text-neon";
    return v ? "text-white" : "text-slate-400";
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {STAGES.map((st, i) => (
          <button
            key={st.title}
            type="button"
            disabled={i > unlocked}
            onClick={() => {
              setStage(i);
              setSel(null);
            }}
            className={`rounded-full border px-3 py-1 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
              stage === i ? "border-amber bg-amber/15 text-amber" : solved(i) ? "border-neon/50 text-neon" : "border-lab-3 text-slate-400 hover:text-white"
            }`}
          >
            {solved(i) ? "✔ " : i > unlocked ? "🔒 " : ""}
            {st.title}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_13rem]">
        <div className="min-w-0">
          <p className="text-xs tracking-wider text-slate-500 uppercase">{s.source}</p>
          <div className="mt-3 flex justify-center">
            <CartoucheView c={s.c} active={sel ?? undefined} tone={tone} onSign={stage === 2 ? undefined : (i) => !s.given.includes(i) && setSel(i)} />
          </div>

          {/* tovush katakchalari */}
          <div className="mt-5 flex flex-wrap justify-center gap-1.5">
            {ids.map((id, i) => {
              const v = value(stage, i);
              const given = s.given.includes(i);
              const hidden = stage === 2 && !done && !given;
              return (
                <motion.button
                  key={k(stage, i)}
                  type="button"
                  disabled={given || stage === 2}
                  onClick={() => setSel(i)}
                  animate={shake === i ? { x: [0, -6, 6, -4, 0] } : { x: 0 }}
                  className={`flex w-12 flex-col items-center rounded-lg border px-1 py-1.5 transition ${
                    sel === i ? "border-amber bg-amber/15" : given ? "border-neon/40 bg-neon/5" : shake === i ? "border-rose-400" : "border-lab-3 bg-lab-2 hover:border-slate-500"
                  }`}
                >
                  <span className="font-hiero text-xl leading-none text-slate-200">{SIGNS[id].g}</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={hidden ? "q" : (v ?? "e")}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-1 font-mono text-base font-bold ${hidden ? "text-rose-300" : given ? "text-neon" : v ? "text-white" : "text-slate-600"}`}
                    >
                      {hidden ? "?" : (v ?? "·")}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>

          {stage < 2 && !done && (
            <div className="mt-4">
              <p className="text-center text-sm text-slate-400">
                {sel === null ? "Yashil — lug‘atdan ma’lum. Bo‘sh katakchani tanlang." : `«${SIGNS[ids[sel]].pic}» qaysi tovush?`}
              </p>
              {stage === 1 && <p className="mt-1 text-center text-xs text-slate-500">♀ — ayollik qo‘shimchasi: malika va ma’budalar ismidan keyin qo‘yiladi (uni Yang aniqlagan).</p>}
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {s.palette.map((l) => (
                  <button
                    key={l}
                    type="button"
                    disabled={sel === null}
                    onClick={() => choose(l)}
                    className="h-10 w-10 rounded-lg border border-lab-3 bg-lab-2 font-mono text-lg text-white uppercase transition hover:border-neon disabled:opacity-40"
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="mt-3 text-center">
                <button type="button" onClick={autoFill} className="text-xs text-slate-500 underline-offset-4 hover:text-slate-300 hover:underline">
                  Javobni ko‘rsatish
                </button>
              </div>
            </div>
          )}

          {stage === 2 && !done && (
            <div className="mt-4 text-center">
              <p className="text-sm text-slate-300">
                Ma’lum belgilarni qo‘yganda: <b className="font-mono tracking-widest text-white">a-l-?-s-e-?-t-r-?</b>. Bu kimning ismi?
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {NAMES.map((n) => (
                  <LabButton key={n} variant={name === n ? "primary" : "ghost"} onClick={() => setName(n)}>
                    {n}
                  </LabButton>
                ))}
              </div>
              {name && name !== RIGHT_NAME && <p className="mt-2 text-sm text-rose-300">«{name}» bu andozaga mos kelmaydi — harflarni birma-bir solishtiring.</p>}
            </div>
          )}

          <AnimatePresence>
            {done && (
              <motion.div key={`done-${stage}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-xl border border-neon/30 bg-neon/5 p-4 text-sm leading-relaxed text-slate-300">
                {stage === 0 && "Yettita belgi — yettita tovush. Endi bu belgilar lug‘atingizda. Kleopatra ismida ulardan qaysilari takrorlanarkin?"}
                {stage === 1 && (
                  <>
                    p, o, l va e belgilari ikkala ismda bir xil. Faqat <b className="text-amber">t</b> farq qiladi: Ptolemeyda <span className="font-hiero text-lg">{SIGNS.bread.g}</span>, Kleopatrada{" "}
                    <span className="font-hiero text-lg">{SIGNS.hand.g}</span>. Shampolyon buni bitta tovushni ikki belgi bildirishi mumkinligi bilan izohladi.
                  </>
                )}
                {stage === 2 && (
                  <>
                    <b className="text-white">Aleksandros</b> — Iskandar Zulqarnayn! Yozuvchilar unlilarni ko‘pincha tushirib qoldirgan, shuning uchun aslida «a-l-k-s-e-n-t-r-s». Uchta yangi belgi
                    lug‘atga qo‘shildi. Lekin bularning barchasi hali ham <b className="text-amber">chet elliklarning</b> ismlari edi…
                  </>
                )}
                {stage < 2 && (
                  <div className="mt-3">
                    <LabButton onClick={goNext}>Keyingi kartush →</LabButton>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* lug‘at */}
        <div className="min-w-0 rounded-xl border border-lab-3 bg-lab-2 p-3">
          <p className="text-xs tracking-wider text-amber uppercase">Tovushlar lug‘ati · {dict.length}</p>
          <div className="mt-2 grid grid-cols-4 gap-1.5 lg:grid-cols-3">
            <AnimatePresence>
              {dict.map((d) => (
                <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center rounded-md bg-lab px-1 py-1.5" title={SIGNS[d.id].pic}>
                  <span className="font-hiero text-xl leading-none text-slate-100">{SIGNS[d.id].g}</span>
                  <span className="mt-1 font-mono text-sm text-neon">{d.sound}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {dict.length === 0 && <p className="mt-2 text-xs text-slate-500">Hozircha bo‘sh. Birinchi kartushni o‘qing.</p>}
        </div>
      </div>
    </div>
  );
}
