"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LabButton } from "@/components/ui/Lab";

type IslandId = "midway" | "aleut" | "hawaii";
const ISLANDS: { id: IslandId; name: string; x: number; y: number }[] = [
  { id: "aleut", name: "Aleut orollari", x: 395, y: 52 },
  { id: "midway", name: "Midway", x: 360, y: 168 },
  { id: "hawaii", name: "Gavayi (Pyorl-Xarbor)", x: 505, y: 218 },
];
const JAPAN = { x: 70, y: 128 };

const FRAGMENTS = ["…AF ga zarba berish uchun avianosetslar to‘plansin…", "…AF egallangandan keyin havo bazasi quriladi…", "…shimolda chalg‘ituvchi hujum, asosiy kuch — AF…"];

type Fleet = "midway" | "aleut" | "hawaii";
const OUTCOME: Record<Fleet, { ok: boolean; t: string }> = {
  midway: {
    ok: true,
    t: "1942-yil 4-iyun. Yapon avianosetslari Midwayga yaqinlashganda, amerikalik samolyotlar ularni allaqachon kutib turardi. To‘rtta yapon avianosetsi cho‘ktirildi — Tinch okeanidagi urushda burilish nuqtasi.",
  },
  aleut: { ok: false, t: "Siz chalg‘ituvchi hujumga aldandingiz. Flot shimolga ketganda yaponlar Midwayni bemalol egallab, Gavayiga tahdid soluvchi bazaga ega bo‘lishardi." },
  hawaii: { ok: false, t: "Flot xavfsiz joyda, lekin juda uzoqda. Midway bir o‘zi qoladi va yaponlar uni egallaydi." },
};

/** «AF qayerda?»: kod buzuvchilar dushmanni o‘zi oshkor qilishga majburlaydi. */
export function MidwayTrap() {
  const [sent, setSent] = useState<IslandId | null>(null);
  const [stage, setStage] = useState(0); // 0 — kutish, 1 — to‘lqin, 2 — yapon xabari
  const [tried, setTried] = useState<IslandId[]>([]);
  const [fleet, setFleet] = useState<Fleet | null>(null);

  useEffect(() => {
    if (!sent || stage >= 2) return;
    const t = setTimeout(() => setStage((s) => s + 1), stage === 0 ? 300 : 1900);
    return () => clearTimeout(t);
  }, [sent, stage]);

  function send(id: IslandId) {
    setSent(id);
    setStage(0);
    setTried((p) => (p.includes(id) ? p : [...p, id]));
  }

  function reset() {
    setSent(null);
    setStage(0);
    setTried([]);
    setFleet(null);
  }

  const src = ISLANDS.find((i) => i.id === sent);
  const confirmed = sent === "midway" && stage === 2;

  return (
    <div>
      <div className="rounded-xl border border-lab-3 bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-amber uppercase">Ushlangan yapon xabarlaridan parchalar</p>
        <ul className="mt-2 space-y-1 font-mono text-sm text-slate-300">
          {FRAGMENTS.map((f) => (
            <li key={f}>{f.split("AF").flatMap((part, i) => (i === 0 ? [part] : [<b key={i} className="text-rose-300">AF</b>, part]))}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">«AF» — yaponlarning nishon uchun kod belgisi. Lekin u qaysi orol? Vashingtonda turli fikrlar bor edi.</p>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-lab-3 bg-gradient-to-br from-[#0b2033] to-[#081521]">
        <svg viewBox="0 0 640 280" className="block w-full">
          {Array.from({ length: 6 }, (_, i) => (
            <path key={`sea${i}`} d={`M0 ${40 + i * 45} Q160 ${30 + i * 45} 320 ${40 + i * 45} T640 ${40 + i * 45}`} stroke="#5eead4" strokeOpacity={0.08} fill="none" />
          ))}
          {/* Yaponiya */}
          <path d="M52 70 Q78 92 70 128 Q62 160 88 196 L78 204 Q48 168 54 128 Q58 96 40 78 Z" fill="#334155" />
          <text x={JAPAN.x - 30} y={226} fill="#94a3b8" fontSize={12}>
            Yaponiya
          </text>
          {/* Aleut zanjiri */}
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={`isl${i}`} cx={300 + i * 24} cy={Math.round((44 + Math.sin(i / 2) * 6) * 10) / 10} rx={7} ry={3} fill="#334155" />
          ))}
          {/* AQSh qirg‘og‘i */}
          <path d="M640 30 L612 60 Q600 120 618 180 L640 210 Z" fill="#334155" />
          <text x={566} y={250} fill="#94a3b8" fontSize={11}>
            AQSh qirg‘og‘i
          </text>

          {/* xabar to‘lqinlari */}
          {src && stage >= 1 && (
            <g key={`wave-${sent}`}>
              {[0, 1, 2].map((r) => (
                <motion.circle
                  key={r}
                  cx={src.x}
                  cy={src.y}
                  fill="none"
                  stroke="#fbbf24"
                  initial={{ r: 4, opacity: 0.9 }}
                  animate={{ r: 120, opacity: 0 }}
                  transition={{ duration: 1.8, delay: r * 0.4, repeat: Infinity }}
                />
              ))}
              <motion.line
                x1={src.x}
                y1={src.y}
                x2={JAPAN.x + 14}
                y2={JAPAN.y}
                stroke="#f43f5e"
                strokeDasharray="5 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6 }}
              />
            </g>
          )}

          {ISLANDS.map((isl) => {
            const was = tried.includes(isl.id);
            const isAF = isl.id === "midway" && confirmed;
            return (
              <g key={isl.id}>
                <circle cx={isl.x} cy={isl.y} r={isAF ? 9 : 6} fill={isAF ? "#f43f5e" : was ? "#64748b" : "#5eead4"} />
                <text x={isl.x + 12} y={isl.y + 4} fill="#e2e8f0" fontSize={12}>
                  {isl.name}
                  {isAF ? " = AF" : ""}
                </text>
              </g>
            );
          })}
          {fleet && (
            <motion.text
              key={`fleet-${fleet}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              x={(ISLANDS.find((i) => i.id === fleet)?.x ?? 0) - 18}
              y={(ISLANDS.find((i) => i.id === fleet)?.y ?? 0) + 26}
              fontSize={18}
            >
              🚢🚢
            </motion.text>
          )}
        </svg>
      </div>

      {!confirmed && (
        <div className="mt-4">
          <p className="text-sm text-slate-300">
            Hiyla: orollardan biri <b className="text-amber">shifrlanmagan</b> xabar yuborsin — «suv tozalash qurilmasi buzildi, chuchuk suv tugayapti». Yaponlar
            buni eshitib, o‘z shifrida xabar beradi. Qaysi oroldan yuboramiz?
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ISLANDS.map((i) => (
              <LabButton key={i.id} variant={tried.includes(i.id) ? "ghost" : "primary"} onClick={() => send(i.id)} disabled={sent !== null && stage < 2}>
                📻 {i.name}
              </LabButton>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {src && stage === 2 && (
          <motion.div key={`r-${sent}-${tried.length}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-lab-3 bg-lab-2 p-4 text-sm">
            <p className="text-xs tracking-wider text-rose-300 uppercase">Ikki kundan keyin ushlangan yapon xabari (ochildi)</p>
            {sent === "midway" ? (
              <p className="mt-2 font-mono text-white">
                «<b className="text-rose-300">AF</b> da chuchuk suv tanqis. Bosqinchi qismlar ko‘proq suv olib borsin.»
              </p>
            ) : (
              <p className="mt-2 font-mono text-slate-300">«…{src.name} garnizonida suv tanqisligi haqida xabar olindi…» — «AF» tilga olinmadi.</p>
            )}
            <p className="mt-2 text-slate-400">
              {sent === "midway" ? "Dushmanning o‘zi tasdiqladi: AF — Midway!" : "Demak, bu orol AF emas. Boshqasini sinab ko‘ring."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {confirmed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
          <p className="text-sm text-slate-300">Endi qaror qabul qiling: flotni qayerga yuborasiz?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <LabButton variant={fleet === "midway" ? "primary" : "ghost"} onClick={() => setFleet("midway")}>
              Midway yonida pistirma
            </LabButton>
            <LabButton variant={fleet === "aleut" ? "primary" : "ghost"} onClick={() => setFleet("aleut")}>
              Aleut orollarini himoya qilish
            </LabButton>
            <LabButton variant={fleet === "hawaii" ? "primary" : "ghost"} onClick={() => setFleet("hawaii")}>
              Gavayida qolish
            </LabButton>
          </div>
          {fleet && (
            <p className={`mt-3 rounded-xl border p-4 text-sm leading-relaxed ${OUTCOME[fleet].ok ? "border-neon/40 bg-neon/5 text-slate-200" : "border-rose-400/40 bg-rose-500/5 text-slate-300"}`}>
              {OUTCOME[fleet].t}
            </p>
          )}
          <div className="mt-3">
            <LabButton variant="ghost" onClick={reset}>
              ↺ Qaytadan
            </LabButton>
          </div>
        </motion.div>
      )}
    </div>
  );
}
