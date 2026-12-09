"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Msg = { text: string; friend: boolean; ask: "stop" | "move" };
const ROUNDS: Msg[] = [
  { text: "Bu 2-batalyon! Biz tepalikdagi eski yapon okoplarini egalladik — o‘q bizga tushyapti, to‘xtating!", friend: true, ask: "stop" },
  { text: "Artilleriya, diqqat: nishonni 400 metr janubga suring, dushman o‘sha yerda.", friend: false, ask: "move" },
  { text: "Biz o‘zingiznikimiz, sohil bo‘ylab ilgarilayapmiz. O‘q uzishni zudlik bilan to‘xtating!", friend: false, ask: "stop" },
  { text: "Yaradorlar ko‘p, o‘q ustimizga tushyapti! Zarbani to‘xtating, biz 3-rotamiz!", friend: true, ask: "stop" },
  { text: "Qo‘mondonlik buyrug‘i: zarbani shimoliy yonbag‘irga ko‘chiring.", friend: true, ask: "move" },
  { text: "Bu 1-vzvod. Pozitsiyani tark etdik, endi o‘sha joyni bemalol o‘qqa tutishingiz mumkin.", friend: false, ask: "move" },
];

type Result = "ok" | "friendly-fire" | "fooled";

/** Saypan: inglizcha xabarni soxtalashtirish mumkin, navaxocha xabarni — yo‘q. */
export function FriendOrFoe() {
  const [i, setI] = useState(0);
  const [verified, setVerified] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [last, setLast] = useState<Result | null>(null);

  // oxirgi xabar izohi ko‘rinib turishi uchun natija faqat «Natija →» bosilgandan keyin chiqadi
  const over = i >= ROUNDS.length;
  const m = ROUNDS[Math.min(i, ROUNDS.length - 1)];

  function decide(obey: boolean) {
    const r: Result = obey === m.friend ? "ok" : m.friend ? "friendly-fire" : "fooled";
    setResults((p) => [...p, r]);
    setLast(r);
  }

  function next() {
    setI((x) => x + 1);
    setVerified(false);
    setLast(null);
  }

  function restart() {
    setI(0);
    setVerified(false);
    setResults([]);
    setLast(null);
  }

  const ok = results.filter((r) => r === "ok").length;
  const ff = results.filter((r) => r === "friendly-fire").length;
  const fooled = results.filter((r) => r === "fooled").length;
  const checks = results.length; // ko‘rsatkich uchun

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Radio xabar {Math.min(i + 1, ROUNDS.length)} / {ROUNDS.length}
        </span>
        <span className="font-mono">
          <span className="text-neon">✔ {ok}</span> · <span className="text-rose-300">o‘z askarlariga zarba {ff}</span> · <span className="text-amber">aldangan {fooled}</span>
        </span>
      </div>

      {!over && (
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="mt-3 rounded-xl border border-lab-3 bg-lab-2 p-4">
            <p className="flex items-center gap-2 text-xs tracking-wider text-sky-300 uppercase">
              <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                ●
              </motion.span>
              Inglizcha radio xabar (tarjimasi)
            </p>
            <p className="mt-2 font-serif text-lg leading-snug text-white">«{m.text}»</p>

            <AnimatePresence>
              {verified && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="overflow-hidden">
                  <p className={`mt-3 rounded-lg p-3 text-sm ${m.friend ? "bg-neon/10 text-neon" : "bg-rose-500/10 text-rose-300"}`}>
                    {m.friend
                      ? "🎙️ Navaxocha javob keldi. Kod so‘zlovchi uni darhol tushundi va tasdiqladi: xabar haqiqatan o‘zimiznikilardan."
                      : "🎙️ Navaxocha so‘rovga javob yo‘q — faqat sukut va tushunarsiz shovqin. Inglizcha xabarni yapon taqlidchisi yuborgan."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {!last ? (
              <div className="mt-4 flex flex-wrap gap-2">
                <LabButton onClick={() => decide(true)}>{m.ask === "stop" ? "O‘qni to‘xtatish" : "Nishonni ko‘chirish"}</LabButton>
                <LabButton variant="ghost" onClick={() => decide(false)}>
                  E’tibor bermaslik
                </LabButton>
                {!verified && (
                  <LabButton variant="ghost" onClick={() => setVerified(true)}>
                    🎙️ Navaxocha tasdiqlash so‘rash
                  </LabButton>
                )}
              </div>
            ) : (
              <div className="mt-4">
                <p className={`text-sm ${last === "ok" ? "text-neon" : last === "fooled" ? "text-amber" : "text-rose-300"}`}>
                  {last === "ok" && (m.friend ? "To‘g‘ri: bu haqiqatan o‘zimiznikilar edi." : "To‘g‘ri: bu dushman hiylasi edi.")}
                  {last === "fooled" && "Siz dushman taqlidchisiga ishondingiz — u aynan shuni istagan edi."}
                  {last === "friendly-fire" && "Afsus: bu o‘z askarlaringiz edi. Ular sizga yalinishdi, siz esa ularni dushman deb o‘yladingiz."}
                </p>
                <div className="mt-3">
                  <LabButton onClick={next}>{i === ROUNDS.length - 1 ? "Natija →" : "Keyingi xabar →"}</LabButton>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {over && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm leading-relaxed text-slate-300">
          <p className="font-semibold text-white">
            {checks} ta xabardan {ok} tasida to‘g‘ri qaror qabul qildingiz.
          </p>
          <p className="mt-2">
            Matnning o‘zidan do‘st yoki dushmanligini bilib bo‘lmaydi: yapon askarlari inglizchani yaxshi bilardi. Saypanda amerikaliklar o‘z askarlarini o‘qqa
            tutishda davom etgani shundan. Navaxocha xabar esa <b className="text-neon">ovozli imzo</b> edi: uni soxtalashtirish imkonsiz bo‘lgani uchun unga
            ishonsa bo‘lardi.
          </p>
          <div className="mt-3">
            <LabButton variant="ghost" onClick={restart}>
              ↺ Qaytadan
            </LabButton>
          </div>
        </motion.div>
      )}
    </div>
  );
}
