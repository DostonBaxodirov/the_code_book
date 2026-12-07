"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

const SHIPS = ["1-tanker", "2-tanker", "3-tanker", "4-tanker", "5-ta’minot kemasi", "6-ta’minot kemasi", "7-ta’minot kemasi", "«Gedaniya»", "«Gonzenxaym»"];
type Choice = "skip" | "attack" | "cover";

/** Ultra dilemmasi: dushman kemalarini cho‘ktirish va Enigma sirini saqlash orasidagi muvozanat. */
export function UltraDilemma() {
  const [ch, setCh] = useState<Choice[]>(SHIPS.map(() => "skip"));
  const [story, setStory] = useState(false);

  const attacked = ch.filter((c) => c !== "skip").length;
  const naked = ch.filter((c) => c === "attack").length;
  const covered = ch.filter((c) => c === "cover").length;
  const suspicion = Math.min(100, naked * 16 + covered * 5 + (attacked === SHIPS.length ? 25 : 0));
  const level = suspicion >= 70 ? "high" : suspicion >= 40 ? "mid" : "low";

  function cycle(i: number) {
    const order: Choice[] = ["skip", "attack", "cover"];
    setCh((prev) => prev.map((c, j) => (j === i ? order[(order.indexOf(c) + 1) % 3] : c)));
  }

  return (
    <div>
      <p className="text-sm text-slate-400">
        Bletchli to‘qqizta nemis tanker va ta’minot kemasining aniq joyini ochdi. Har bir kemani bosing: <span className="text-slate-300">tegmaslik</span> →{" "}
        <span className="text-rose-300">hujum</span> → <span className="text-sky-300">avval razvedka samolyoti, keyin hujum</span>.
      </p>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-lab-3 bg-gradient-to-b from-[#0d2236] to-[#081521] p-4">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-20">
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M0 ${30 + i * 34} Q 80 ${20 + i * 34} 160 ${30 + i * 34} T 320 ${30 + i * 34} T 640 ${30 + i * 34} T 960 ${30 + i * 34}`} stroke="#5eead4" fill="none" strokeWidth={0.6} />
          ))}
        </svg>
        <div className="relative grid grid-cols-3 gap-3">
          {SHIPS.map((s, i) => {
            const c = ch[i];
            return (
              <motion.button
                key={s}
                type="button"
                onClick={() => cycle(i)}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center rounded-xl border px-2 py-3 text-xs transition ${
                  c === "attack" ? "border-rose-400/70 bg-rose-500/15" : c === "cover" ? "border-sky-400/70 bg-sky-500/15" : "border-white/10 bg-white/5 hover:border-white/30"
                }`}
              >
                <motion.span animate={c === "skip" ? { y: [0, -3, 0] } : { y: 0, rotate: 0 }} transition={c === "skip" ? { repeat: Infinity, duration: 2.4, delay: i * 0.2 } : {}} className="text-2xl">
                  {c === "skip" ? "🚢" : c === "attack" ? "💥" : "✈️"}
                </motion.span>
                <span className="mt-1 text-slate-200">{s}</span>
                <span className={`mt-0.5 text-[0.65rem] ${c === "attack" ? "text-rose-300" : c === "cover" ? "text-sky-300" : "text-slate-500"}`}>
                  {c === "skip" ? "tegilmaydi" : c === "attack" ? "to‘g‘ridan-to‘g‘ri hujum" : "razvedka + hujum"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Cho‘ktirilgan kemalar</p>
          <p className="mt-1 font-mono text-3xl font-bold text-white">{attacked} / 9</p>
          <p className="text-xs text-slate-400">Har bir kema — dushman uchun yoqilg‘i va o‘q-dorining yo‘qotilishi.</p>
        </div>
        <div className="rounded-xl bg-lab-2 p-4">
          <p className="text-xs tracking-wider text-slate-500 uppercase">Nemislarning shubhasi</p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-lab-3">
            <motion.div className={`h-full ${level === "high" ? "bg-rose-500" : level === "mid" ? "bg-amber" : "bg-neon"}`} animate={{ width: `${suspicion}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-300">
            {level === "high" && "Xavf! Berlin Enigmani almashtirishi mumkin — shunda Ultra butunlay yo‘qoladi."}
            {level === "mid" && "Nemis kontrrazvedkasi bu tasodiflarga qiziqib qoldi."}
            {level === "low" && (attacked === 0 ? "Hech narsa qilmaslik ham yutqazish: ma’lumotdan foyda yo‘q." : "Hujumlar tasodifga o‘xshaydi — sir saqlanmoqda.")}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <LabButton variant="ghost" onClick={() => setStory((v) => !v)}>
          {story ? "Yashirish" : "Tarixda nima bo‘lgan?"}
        </LabButton>
      </div>
      <AnimatePresence>
        {story && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <p className="mt-3 rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm leading-relaxed text-slate-300">
              Ultra ma’lumotlari uchun mas’ul ofitserlar to‘qqiz kemaning faqat yettitasi haqida xabar berishdi: «Gedaniya» va «Gonzenxaym» ataylab qoldirildi.
              Ammo Enigma sirini bilmagan ingliz esminetslari bu ikki kemaga tasodifan duch kelib, ularni ham cho‘ktirdi. Berlinda admiral Kurt Frikke tergov
              boshladi. Xulosa: yo‘qotishlar yo omadsizlik, yo flotga kirib olgan ingliz josusining ishi. Enigmani buzish esa «imkonsiz» deb topildi.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
