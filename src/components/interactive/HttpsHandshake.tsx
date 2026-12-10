"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LabButton } from "@/components/ui/Lab";
import { ALPHABET } from "@/lib/cipher";
import { modPow } from "@/lib/rsa";

/** Do‘konning o‘yinchoq RSA kalitlari: N = 47 × 59. */
const N = 2773;
const E = 17;
const D = 157;
const SESSION = "XQMRTW";

const BOOKS = ["Shifrlar kitobi", "O‘tkan kunlar", "Kichkina shahzoda"];

function vig(text: string, key: string, dec = false) {
  let j = 0;
  return text.replace(/[A-Za-z]/g, (ch) => {
    const up = ch === ch.toUpperCase();
    const p = ALPHABET.indexOf(ch.toUpperCase());
    const s = ALPHABET.indexOf(key[j++ % key.length]);
    const o = ALPHABET[(p + (dec ? 26 - s : s)) % 26];
    return up ? o : o.toLowerCase();
  });
}

type Packet = { dir: "r" | "l"; label: string; plain: string; eve: (secure: boolean) => string; tone: string };

/** Brauzerdagi qulf: soddalashtirilgan HTTPS «qo‘l siqishi». */
export function HttpsHandshake() {
  const [secure, setSecure] = useState(true);
  const [book, setBook] = useState(0);
  const [qty, setQty] = useState(1);
  const [step, setStep] = useState(0);

  const order = `Buyurtma: «${BOOKS[book]}» × ${qty}. Alisa, Bog‘ ko‘chasi 12-uy. Karta: **** 1234`;
  const keyCt = [...SESSION].map((ch) => modPow(ch.charCodeAt(0), E, N));
  const keyBack = keyCt.map((c) => String.fromCharCode(modPow(c, D, N))).join("");
  const orderCt = vig(order, SESSION);

  const packets: Packet[] = secure
    ? [
        { dir: "r", label: "Salom!", plain: "Salom! Men shu shifrlarni bilaman: …", eve: () => "«Salom» va shifrlar ro‘yxati — sir emas.", tone: "border-slate-500 text-slate-200" },
        {
          dir: "l",
          label: "Sertifikat",
          plain: `Sertifikat: kitobdokon.uz · ochiq kalit N = ${N}, e = ${E} · tasdiqlovchi idora imzosi ✓`,
          eve: () => "Do‘konning ochiq kaliti — uni hamma bilishi mumkin.",
          tone: "border-amber/60 text-amber",
        },
        {
          dir: "r",
          label: "Seans kaliti (RSA)",
          plain: keyCt.join(" "),
          eve: () => `${keyCt.join(" ")} — d = ${D} siz bu raqamlar hech narsa demaydi.`,
          tone: "border-neon/60 text-neon",
        },
        { dir: "r", label: "Buyurtma (tez shifr)", plain: orderCt, eve: () => orderCt, tone: "border-neon/60 text-neon" },
      ]
    : [{ dir: "r", label: "Buyurtma (ochiq)", plain: order, eve: () => order, tone: "border-rose-400/60 text-rose-200" }];

  const total = packets.length;
  const finished = step >= total;
  const reset = (fn: () => void) => {
    fn();
    setStep(0);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-lab-3 p-0.5 text-xs">
          {[true, false].map((s) => (
            <button
              key={String(s)}
              type="button"
              onClick={() => reset(() => setSecure(s))}
              className={`rounded-md px-3 py-1.5 transition ${secure === s ? (s ? "bg-neon text-lab" : "bg-rose-400 text-lab") : "text-slate-300 hover:text-white"}`}
            >
              {s ? "HTTPS (qulf bilan)" : "HTTP (qulfsiz)"}
            </button>
          ))}
        </div>
        <select
          value={book}
          onChange={(e) => reset(() => setBook(+e.target.value))}
          className="rounded-lg border border-lab-3 bg-lab px-2 py-1.5 text-xs text-slate-200"
          aria-label="Kitob"
        >
          {BOOKS.map((b, i) => (
            <option key={b} value={i}>
              {b}
            </option>
          ))}
        </select>
        <select value={qty} onChange={(e) => reset(() => setQty(+e.target.value))} className="rounded-lg border border-lab-3 bg-lab px-2 py-1.5 text-xs text-slate-200" aria-label="Soni">
          {[1, 2, 3].map((q) => (
            <option key={q} value={q}>
              {q} dona
            </option>
          ))}
        </select>
      </div>

      {/* manzil satri */}
      <div className="mt-4 flex items-center gap-2 rounded-full border border-lab-3 bg-lab-2 px-3 py-1.5 font-mono text-xs">
        <motion.span animate={{ scale: secure && finished ? [1.4, 1] : 1 }} className={secure && finished ? "text-neon" : secure ? "text-slate-500" : "text-rose-300"}>
          {secure ? (finished ? "🔒" : "…") : "⚠"}
        </motion.span>
        <span className={secure ? "text-slate-300" : "text-rose-200"}>{secure ? "https://" : "http://"}kitobdokon.uz/savat</span>
        {!secure && <span className="ml-auto text-[10px] text-rose-300">Xavfsiz emas</span>}
      </div>

      <div className="mt-4 grid grid-cols-2 items-stretch gap-2 sm:grid-cols-[7rem_1fr_7rem]">
        <Node title="Alisaning brauzeri" sub={secure && step >= 3 ? `seans kaliti: ${SESSION}` : ""} />
        <div className="relative order-last col-span-2 min-h-40 rounded-lg border border-dashed border-lab-3 bg-[#0b0e14] p-2 sm:order-none sm:col-span-1">
          <div className="space-y-1.5">
            {packets.slice(0, step).map((p, k) => (
              <motion.div
                key={`${secure}${k}`}
                initial={{ x: p.dir === "r" ? "-40%" : "40%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={`rounded border bg-lab-2 px-2 py-1 text-[10px] ${p.tone}`}
              >
                <p className="font-semibold">
                  {p.dir === "r" ? "→ " : "← "}
                  {p.label}
                </p>
                <p className="font-mono break-all opacity-80">{p.plain.length > 90 ? p.plain.slice(0, 90) + "…" : p.plain}</p>
              </motion.div>
            ))}
            {step === 0 && <p className="pt-12 text-center text-xs text-slate-600">Hali hech narsa yuborilmadi</p>}
          </div>
        </div>
        <Node title="Do‘kon serveri" sub={secure && step >= 3 ? `ochildi: ${keyBack}` : `yopiq kalit d = ${D}`} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <LabButton onClick={() => setStep((s) => Math.min(total, s + 1))} disabled={finished}>
          {step === 0 ? "Buyurtma berish" : "Keyingi paket →"}
        </LabButton>
        <LabButton variant="ghost" onClick={() => setStep(0)}>
          Boshidan
        </LabButton>
      </div>

      <div className="mt-4 rounded-xl border border-rose-400/25 bg-rose-500/5 p-4">
        <p className="text-xs font-semibold tracking-wide text-rose-300 uppercase">Kafe Wi-Fi’sini tinglayotgan Eva</p>
        <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
          {packets.slice(0, step).map((p, k) => (
            <li key={`e${secure}${k}`} className="flex flex-col sm:flex-row sm:gap-2">
              <span className="shrink-0 text-slate-500 sm:w-28">{p.label}:</span>
              <span className={`font-mono break-all ${p.tone.split(" ")[1]}`}>{p.eve(secure)}</span>
            </li>
          ))}
          {step === 0 && <li className="text-slate-500">Eva kutmoqda…</li>}
        </ul>
        <AnimatePresence>
          {finished && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 border-t border-rose-400/20 pt-2 text-xs leading-relaxed text-slate-400">
              {secure
                ? "Qulf paydo bo‘ldi. Eva butun suhbatni ko‘rdi, lekin manzil va karta raqami unga yetmadi. Do‘kon esa yopiq kaliti bilan seans kalitini ochdi va buyurtmani o‘qidi."
                : "Qulfsiz saytda Eva buyurtmani, manzilni va karta ma’lumotini to‘g‘ridan-to‘g‘ri o‘qidi. Brauzerlar shuning uchun bunday saytlarni «Xavfsiz emas» deb belgilaydi."}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">
        Soddalashtirilgan: bugungi brauzerlar seans kalitini RSA bilan yubormaydi, balki Diffi–Hellman usulida kelishib oladi. G‘oya esa o‘sha-o‘sha: sekin ochiq kalit
        bir marta, tez simmetrik shifr qolgan hamma narsa uchun.
      </p>
    </div>
  );
}

function Node({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-lab-3 bg-lab-2 p-2 text-center">
      <span className="text-2xl" aria-hidden>
        {title.includes("brauzer") ? "💻" : "🗄️"}
      </span>
      <p className="mt-1 text-[11px] font-semibold text-slate-200">{title}</p>
      {sub && <p className="mt-1 font-mono text-[9px] break-all text-neon/80">{sub}</p>}
    </div>
  );
}
