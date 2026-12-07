"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ALPHABET, mulberry32, onlyLetters } from "@/lib/cipher";

function shuffled(seed: number) {
  const rnd = mulberry32(seed);
  const a = ALPHABET.split("");
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("");
}

const ALPHA_1 = shuffled(1460);
const ALPHA_2 = shuffled(1404);

const COLORS = [
  { text: "text-neon", bg: "bg-neon/15", ring: "border-neon/50" },
  { text: "text-amber", bg: "bg-amber/15", ring: "border-amber/50" },
];

/** Alberti g‘oyasi: ikki shifr alifbosini navbatma-navbat ishlatish. */
export function AlbertiCipher() {
  const [word, setWord] = useState("allomalar");
  const [two, setTwo] = useState(true);
  const letters = onlyLetters(word).slice(0, 14).split("");

  const out = letters.map((ch, i) => {
    const which = two ? i % 2 : 0;
    const alpha = which === 0 ? ALPHA_1 : ALPHA_2;
    return { plain: ch, cipher: alpha[ALPHABET.indexOf(ch)], which };
  });

  // har bir ochiq harf qanday shifr harflariga aylandi
  const map = new Map<string, Set<string>>();
  out.forEach((o) => {
    if (!map.has(o.plain)) map.set(o.plain, new Set());
    map.get(o.plain)!.add(o.cipher);
  });
  const repeated = [...map.entries()].filter(
    ([p]) => letters.filter((l) => l === p).length > 1,
  );

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <label className="block flex-1 text-sm text-slate-400">
          So‘z yoki ibora:
          <input
            value={word}
            maxLength={20}
            onChange={(e) => setWord(e.target.value)}
            className="mt-2 w-full rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-mono text-slate-100 outline-none focus:border-neon/60"
          />
        </label>
        <div className="flex rounded-lg border border-lab-3 bg-lab-2 p-1 text-sm">
          {[
            { v: false, l: "Bitta alifbo" },
            { v: true, l: "Ikki alifbo (Alberti)" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setTwo(o.v)}
              className={`rounded-md px-3 py-1.5 transition ${
                two === o.v ? "bg-neon text-lab" : "text-slate-300 hover:text-white"
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar mt-6 overflow-x-auto">
        <div className="grid w-max grid-cols-[5.5rem_repeat(26,1.45rem)] gap-0.5 font-mono text-[0.8rem]">
          <span className="pr-2 text-right text-slate-500">ochiq</span>
          {ALPHABET.split("").map((ch) => (
            <span
              key={`p-${ch}`}
              className={`text-center ${letters.includes(ch) ? "font-bold text-white" : "text-slate-500"}`}
            >
              {ch.toLowerCase()}
            </span>
          ))}
          {[ALPHA_1, ALPHA_2].map((alpha, ai) => (
            <div key={ai} className={`contents ${!two && ai === 1 ? "opacity-25" : ""}`}>
              <span className={`pr-2 text-right ${COLORS[ai].text}`}>{ai + 1}-alifbo</span>
              {alpha.split("").map((ch, i) => (
                <span
                  key={`${ai}-${i}`}
                  className={`rounded text-center transition-opacity ${COLORS[ai].bg} ${COLORS[ai].text} ${
                    !two && ai === 1 ? "opacity-40" : ""
                  }`}
                >
                  {ch}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {out.map((o, i) => (
            <motion.div
              layout
              key={`${i}-${o.plain}-${two}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex w-11 flex-col items-center rounded-lg border ${COLORS[o.which].ring} bg-lab-2 py-1.5 font-mono`}
            >
              <span className="text-sm text-slate-400">{o.plain.toLowerCase()}</span>
              <span className="text-[0.6rem] text-slate-600">↓</span>
              <span className={`text-lg font-bold ${COLORS[o.which].text}`}>{o.cipher}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 space-y-1.5 text-sm text-slate-300">
        {repeated.length === 0 && <p className="text-slate-500">Takrorlanuvchi harf yo‘q — boshqa so‘z yozib ko‘ring.</p>}
        {repeated.map(([p, set]) => (
          <p key={p}>
            «<b className="text-white">{p.toLowerCase()}</b>» harfi{" "}
            {set.size === 1 ? (
              <>
                har safar <b className="text-rose-300">bir xil</b> — {[...set][0]} bo‘lib shifrlandi. Chastotalar
                tahlili uni darhol fosh qiladi.
              </>
            ) : (
              <>
                <b className="text-neon">{set.size} xil</b> harfga aylandi: {[...set].join(", ")}. Kriptoanalitik
                chalkashadi!
              </>
            )}
          </p>
        ))}
      </div>
    </div>
  );
}
