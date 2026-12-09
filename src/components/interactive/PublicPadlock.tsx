"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type Phase = "idle" | "locked" | "sent" | "arrived";

const SENDERS = [
  { name: "Bob", icon: "👨", text: "Ertaga kinoga boramizmi?" },
  { name: "Charli", icon: "🧔", text: "Kitobingni pochta qutingga qoldirdim." },
  { name: "Don", icon: "👱‍♀️", text: "Tug‘ilgan kuning muborak!" },
];

/** Asimmetrik g‘oya: Alisaning qulflari hamma pochtada, kaliti esa faqat o‘zida. */
export function PublicPadlock() {
  const [who, setWho] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [note, setNote] = useState<string | null>(null);
  const [inbox, setInbox] = useState<{ from: string; text: string }[]>([]);
  const [shake, setShake] = useState(0);
  const [eveTry, setEveTry] = useState(false);

  const s = SENDERS[who];

  useEffect(() => {
    if (phase !== "sent") return;
    const t1 = setTimeout(() => {
      setEveTry(true);
      setShake((k) => k + 1);
      setNote("Eva qutini ushlab qoldi va ochishga urindi. Qulfni yopish oson edi, lekin ochish uchun Alisaning kaliti kerak — Evada esa u yo‘q.");
    }, 1100);
    const t2 = setTimeout(() => setPhase("arrived"), 3300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);

  function lock() {
    setEveTry(false);
    setPhase("locked");
    setNote(`${s.name} pochtadan «Alisa qulfi»ni so‘rab oldi va qutini chiq etib yopdi. Buning uchun hech qanday sir bilish shart emas.`);
  }

  function senderTry() {
    setShake((k) => k + 1);
    setNote(`${s.name} xatini qayta o‘qimoqchi bo‘ldi — lekin endi o‘zi ham ocholmaydi! Qulfni yopgan odam uni ochishi shart emas.`);
  }

  function open() {
    setInbox((p) => [...p, { from: s.name, text: s.text }]);
    setPhase("idle");
    setNote("Alisa yagona kaliti bilan qulfni ochdi va xatni o‘qidi.");
    setWho((w) => (w + 1) % SENDERS.length);
  }

  const boxPos = phase === "idle" || phase === "locked" ? 0 : phase === "arrived" ? 100 : 50;
  const lockedNow = phase !== "idle";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        Yuboruvchi:
        {SENDERS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            disabled={phase !== "idle"}
            onClick={() => setWho(i)}
            className={`rounded-md border px-2.5 py-1 transition disabled:opacity-50 ${i === who ? "border-neon bg-neon/10 text-neon" : "border-lab-3 text-slate-300 hover:border-neon/50"}`}
          >
            {x.icon} {x.name}
          </button>
        ))}
      </div>

      <div className="relative mt-4 h-40 rounded-xl border border-lab-3 bg-[#0b0e14]">
        <div className="absolute top-3 left-4 text-center text-xs text-slate-300">
          <div className="text-2xl">{s.icon}</div>
          {s.name}
        </div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-center text-xs text-slate-400">
          <motion.div key={`eve${shake}`} animate={phase === "sent" && eveTry ? { rotate: [0, -12, 12, -8, 0] } : {}} className="text-xl">
            🕵️‍♀️
          </motion.div>
          Eva
        </div>
        <div className="absolute top-3 right-4 text-center text-xs text-rose-300">
          <div className="text-2xl">👩</div>
          Alisa 🔑
        </div>
        <div className="absolute right-16 bottom-10 left-16 h-px bg-slate-600/50" />
        <div className="absolute right-16 bottom-3 left-16">
          <motion.div className="absolute bottom-0 -translate-x-1/2" initial={false} animate={{ left: `${boxPos}%` }} transition={{ duration: 1, ease: "easeInOut" }}>
            <motion.div
              key={`box${shake}`}
              animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : {}}
              transition={{ duration: 0.45 }}
              className="relative flex h-12 w-16 items-center justify-center rounded-md border-2 border-slate-400 bg-slate-700 text-xl"
            >
              ✉️
              <AnimatePresence>
                {lockedNow && (
                  <motion.span
                    initial={{ y: -14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-4 -right-3 rounded-full bg-rose-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-lab"
                  >
                    🔒 Alisa
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {phase === "idle" && <LabButton onClick={lock}>1. «Alisa qulfi»ni olib, qutini yopish</LabButton>}
        {phase === "locked" && (
          <>
            <LabButton onClick={() => setPhase("sent")}>2. Pochta orqali jo‘natish →</LabButton>
            <LabButton variant="ghost" onClick={senderTry}>
              Qutini o‘zim ochib ko‘ray
            </LabButton>
          </>
        )}
        {phase === "sent" && <span className="text-xs text-slate-400">Quti yo‘lda…</span>}
        {phase === "arrived" && <LabButton onClick={open}>3. Alisa o‘z kaliti bilan ochadi 🔑</LabButton>}
      </div>

      <p className="mt-2 min-h-5 text-xs text-slate-500">
        Xat matni: <span className="text-slate-300">«{s.text}»</span>
      </p>

      <AnimatePresence mode="wait">
        {note && (
          <motion.p key={note} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-lg border border-lab-3 bg-lab-2 p-3 text-sm text-slate-300">
            {note}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-lab-3 p-3 text-xs">
          <p className="mb-2 font-semibold text-slate-200">Alisaning pochta qutisi</p>
          {inbox.length === 0 ? (
            <p className="text-slate-500">Hozircha bo‘sh.</p>
          ) : (
            <ul className="space-y-1">
              {inbox.map((m, i) => (
                <motion.li key={`in${i}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-slate-300">
                  <b className="text-neon">{m.from}:</b> {m.text}
                </motion.li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-lg border border-lab-3 p-3 text-xs leading-relaxed text-slate-400">
          <p className="mb-1 font-semibold text-slate-200">Kim nimaga ega?</p>
          <p>
            <span className="text-rose-300">🔓 Ochiq qulflar</span> — dunyoning har bir pochtasida. Bu — <b className="text-slate-200">ochiq kalit</b>.
          </p>
          <p className="mt-1">
            <span className="text-amber">🔑 Yagona kalit</span> — faqat Alisaning cho‘ntagida. Bu — <b className="text-slate-200">yopiq (shaxsiy) kalit</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
