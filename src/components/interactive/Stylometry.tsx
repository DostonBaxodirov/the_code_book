"use client";

import { motion } from "motion/react";
import { useState } from "react";

const PRESETS = [
  {
    who: "Risola muallifi",
    color: "bg-neon",
    text: "Men bu qog‘ozlarni jamoatchilikka taqdim etishdan oldin, ular bilan qiziqadiganlarga bir necha so‘z aytmoqchiman, chunki o‘z boshimdan o‘tgan achchiq tajriba meni ko‘p narsaga o‘rgatdi. Va shuni aytishim kerakki, bu ishga faqat bo‘sh vaqtingizni bag‘ishlang, oilangiz va kasbingizni esa unutmang. Biroq kun ishlari tugab, issiq o‘choq yonida o‘tirganingizda, bu jumboqqa bir oz vaqt ajratish hech kimga zarar qilmaydi, aksincha, mukofot ham keltirishi mumkin. Va men, o‘z navbatida, bilganlarimning barchasini shu sahifalarda bayon qildim, bundan ortig‘ini qo‘sha olmayman.",
  },
  {
    who: "«Beyl» maktubi",
    color: "bg-amber",
    text: "Bu qutida mening va men bilan birga ish olib borgan ko‘plab kishilarning taqdiriga daxldor qog‘ozlar bor, shuning uchun uni ehtiyotkorlik bilan saqlashingizni so‘rayman. Va agar o‘n yil ichida men yoki mening vakolatim bilan biror kishi qaytib kelmasa, qutini oching, qulfni buzish kifoya qiladi. Biroq ichidagi ba’zi varaqlarni kalitsiz tushunib bo‘lmaydi, shu bois kalitni bir do‘stimga muhrlab, sizning nomingizga qoldirdim. Va u kalit belgilangan muddatdan oldin sizga topshirilmaydi, bunga ishonchingiz komil bo‘lsin.",
  },
  {
    who: "Boshqa yozuvchi",
    color: "bg-sky-400",
    text: "Kecha shaharga yangi mehmon keldi. U baland bo‘yli, qora sochli odam. Mehmonxonada to‘xtadi. Hamma u bilan tanishmoqchi. Ammo u o‘zi haqida kam gapiradi. Ertalab otini egarladi. Keyin dashtga ketdi. Qachon qaytishini hech kim bilmaydi.",
  },
];

const CONNECTORS = /^(va|biroq|lekin|ammo|shuning|chunki)\b/i;

function features(text: string) {
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const words = text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w));
  const letters = words.reduce((a, w) => a + w.replace(/[^A-Za-z]/g, "").length, 0);
  const commas = (text.match(/,/g) ?? []).length;
  const ns = Math.max(1, sentences.length);
  return [
    words.length / ns,
    commas / ns,
    (sentences.filter((s) => CONNECTORS.test(s)).length / ns) * 100,
    letters / Math.max(1, words.length),
  ];
}

const LABELS = ["Gapdagi so‘zlar (o‘rtacha)", "Gapdagi vergullar", "«Va / biroq…» bilan boshlangan gaplar, %", "So‘z uzunligi (harf)"];

/** Krux usulining soddalashtirilgan ko‘rinishi: matnlarni uslub belgilariga ko‘ra solishtirish. */
export function Stylometry() {
  const [texts, setTexts] = useState(PRESETS.map((p) => p.text));
  const [edit, setEdit] = useState(0);

  const F = texts.map(features);
  const maxes = LABELS.map((_, k) => Math.max(...F.map((f) => f[k]), 0.0001));
  const norm = F.map((f) => f.map((v, k) => v / maxes[k]));
  const dist = (a: number, b: number) => Math.sqrt(norm[a].reduce((s, v, k) => s + (v - norm[b][k]) ** 2, 0) / LABELS.length);
  const pairs = [
    [0, 1],
    [0, 2],
    [1, 2],
  ].map(([a, b]) => ({ a, b, sim: Math.max(0, 1 - dist(a, b)) }));
  const best = pairs.reduce((m, p) => (p.sim > m.sim ? p : m), pairs[0]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p, i) => (
          <button
            key={p.who}
            type="button"
            onClick={() => setEdit(i)}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition ${
              edit === i ? "bg-lab-3 text-white" : "bg-lab-2 text-slate-400 hover:text-white"
            }`}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${p.color}`} />
            {p.who}
          </button>
        ))}
      </div>
      <textarea
        value={texts[edit]}
        onChange={(e) => setTexts((t) => t.map((x, i) => (i === edit ? e.target.value : x)))}
        rows={5}
        className="mt-3 w-full resize-y rounded-lg border border-lab-3 bg-lab-2 px-3 py-2 font-serif text-sm leading-relaxed text-slate-200 outline-none focus:border-neon/60"
      />
      <p className="mt-1 text-xs text-slate-500">Matnni o‘zgartirib yoki o‘zingiznikini qo‘yib ko‘ring — ko‘rsatkichlar darhol qayta hisoblanadi.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {LABELS.map((label, k) => (
          <div key={label}>
            <p className="text-xs text-slate-400">{label}</p>
            <div className="mt-1.5 space-y-1">
              {F.map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-lab-3">
                    <motion.div className={`h-full ${PRESETS[i].color}`} animate={{ width: `${norm[i][k] * 100}%` }} />
                  </div>
                  <span className="w-10 text-right font-mono text-xs text-slate-300">{f[k].toFixed(1).replace(".", ",")}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-lab-2 p-4">
        <p className="text-xs tracking-wider text-slate-500 uppercase">Uslubiy o‘xshashlik</p>
        <div className="mt-2 space-y-2">
          {pairs.map((p) => (
            <div key={`${p.a}-${p.b}`} className="flex items-center gap-3 text-sm">
              <span className="w-56 shrink-0 text-slate-300">
                {PRESETS[p.a].who} ↔ {PRESETS[p.b].who}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-lab-3">
                <motion.div className={`h-full ${p === best ? "bg-rose-400" : "bg-slate-500"}`} animate={{ width: `${p.sim * 100}%` }} />
              </div>
              <span className="w-10 text-right font-mono text-xs text-slate-300">{Math.round(p.sim * 100)}%</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-300">
          Eng o‘xshash juftlik:{" "}
          <b className="text-rose-300">
            {PRESETS[best.a].who} va {PRESETS[best.b].who}
          </b>
          .{" "}
          {best.a === 0 && best.b === 1
            ? "Krux ham xuddi shunday xulosaga kelgan: «Beyl» maktublarini risola muallifining o‘zi yozgan bo‘lishi mumkin."
            : "Matnlarni o‘zgartirganingiz uchun natija ham o‘zgardi — usul aynan shunday ishlaydi."}
        </p>
      </div>
    </div>
  );
}
