import Link from "next/link";
import { CipherRace } from "@/components/interactive/CipherRace";
import { Quiz, type QuizQuestion } from "@/components/interactive/Quiz";
import { Callout } from "@/components/ui/Callout";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const LESSONS = [
  { t: "Bitta alifbo — bitta zaiflik", d: "Monoalifboli shifr tilning izini saqlaydi. Bir nechta alifbo bu izni tekislaydi." },
  { t: "Har qanday takror — sir sizdirishi mumkin", d: "Kalit davriy takrorlangani uchun shifrmatnda ham takrorlar paydo bo‘ldi va kalit uzunligini fosh qildi." },
  { t: "Katta muammoni kichiklarga bo‘ling", d: "Bebbij bitta murakkab shifrni bir nechta oddiy Sezar shifriga ajratdi, ularni esa chastotalar tahlili osongina yengdi." },
  { t: "«Ochilmas» shifr yo‘q", d: "«Le chiffre indéchiffrable» ham uch asrdan keyin ochildi. Haqiqatda faqat «hali ochilmagan» shifrlar bor." },
  { t: "Shifr buzuvchilar jim turishni yaxshi ko‘radi", d: "Bebbij kashfiyoti o‘n yillab noma’lum qoldi. Shifr buzilganini bilmagan dushman uni ishlatishda davom etadi." },
  { t: "Kalit qanchalik noyob, shifr shunchalik mustahkam", d: "Beylning yagona kalit matni shifrni bir asrdan ortiq himoya qilmoqda, lekin bunday usul kundalik aloqa uchun yaramaydi." },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "Polialifboli shifr", def: "Bitta xabarda bir nechta shifr alifbosi navbat bilan ishlatiladigan shifr.", ex: "Alberti shifri, Vijener shifri." },
  { term: "Monoalifboli shifr", def: "Butun xabar uchun bitta shifr alifbosi ishlatiladi.", ex: "Sezar shifri, kalit so‘zli shifr." },
  { term: "Vijener kvadrati", def: "Oddiy alifbo va 26 ta surilgan alifbodan iborat jadval.", ex: "Kalit harfi qatorni, ochiq harf ustunni tanlaydi." },
  { term: "Kalit so‘z", def: "Qaysi harf qaysi qator bilan shifrlanishini belgilovchi so‘z.", ex: "OLTIN → O, L, T, I, N, O, L…" },
  { term: "Kalit uzunligi", def: "Kalit so‘zdagi harflar soni, ya’ni shifrning davri.", ex: "NODIRA — 6 harf." },
  { term: "Kasiski testi", def: "Takrorlar orasidagi masofalardan kalit uzunligini topish usuli.", ex: "Masofalar 96, 114, 252 → hammasi 6 ga bo‘linadi." },
  { term: "Bo‘luvchi", def: "Sonni qoldiqsiz bo‘ladigan son.", ex: "20 ning bo‘luvchilari: 1, 2, 4, 5, 10, 20." },
  { term: "Chastotalar taqsimoti", def: "Matndagi har bir harfning uchrash ulushini ko‘rsatuvchi grafik.", ex: "O‘zbekchada «a» va «i» cho‘qqilari." },
  { term: "Le chiffre indéchiffrable", def: "«Ochib bo‘lmaydigan shifr» — Vijener shifrining laqabi.", ex: "XIX asr telegraf davri." },
  { term: "Morze alifbosi", def: "Harflarni nuqta va tirelar bilan uzatish usuli.", ex: "A = ·–, B = –···" },
  { term: "Farqlar mashinasi", def: "Bebbijning jadvallarni faqat qo‘shish orqali hisoblaydigan mashinasi.", ex: "n² + n + 41 jadvali." },
  { term: "Analitik mashina", def: "Xotira va protsessorga ega, dasturlanadigan mashina loyihasi.", ex: "IF … THEN, LOOP." },
  { term: "Iztirob ustunlari", def: "Viktoriya davri gazetalaridagi shaxsiy e’lonlar.", ex: "Shifrlangan sevgi maktublari." },
  { term: "Teshikchali shifr", def: "Matndagi harflar ostiga igna bilan teshik ochib xabar yashirish.", ex: "Eney Taktik usuli, pochta haqini tejash." },
  { term: "Kitob shifri", def: "Har bir son kalit matndagi so‘zning raqami, harf esa so‘zning bosh harfi.", ex: "115 → «instituted» → i." },
  { term: "Kalit matn", def: "Kitob shifrida kalit vazifasini bajaruvchi matn.", ex: "AQSh Mustaqillik deklaratsiyasi." },
  { term: "Stilometriya", def: "Matn muallifini uslub belgilaridan aniqlash.", ex: "Kruxning Beyl maktublari tahlili." },
];

const QUESTIONS: QuizQuestion[] = [
  {
    q: "Albertining g‘oyasi nimadan iborat edi?",
    options: ["Harflar o‘rnini almashtirish", "Ikki yoki undan ortiq shifr alifbosini navbat bilan ishlatish", "Xabarni ko‘rinmas siyohda yozish", "So‘zlarni kod belgilariga almashtirish"],
    answer: 1,
    why: "Alberti bir nechta alifbo orasida almashib turishni taklif qildi. Vijener bu g‘oyani 26 alifbogacha kengaytirdi.",
  },
  {
    q: "Vijener shifrida qaysi qator bilan shifrlashni nima belgilaydi?",
    options: ["Ochiq matndagi harf", "Kalit so‘zning tegishli harfi", "Tasodifiy tanlov", "Xabar uzunligi"],
    answer: 1,
    why: "Kalit so‘z xabar ustiga qayta-qayta yoziladi. Har bir kalit harfi kvadratdagi bitta qatorni tanlaydi.",
  },
  {
    q: "Nega oddiy chastotalar tahlili Vijener shifriga qarshi ishlamaydi?",
    options: ["Shifrmatn juda qisqa bo‘ladi", "Bir xil harf turli harflarga shifrlanib, chastotalar tekislanadi", "Shifrmatnda faqat raqamlar bo‘ladi", "Harflar o‘rni almashtiriladi"],
    answer: 1,
    why: "Har bir harf kalitdagi o‘rniga qarab har xil shifrlanadi, shuning uchun cho‘qqilar «erib» ketadi.",
  },
  {
    q: "Bebbij–Kasiski usulining birinchi qadami nima?",
    options: ["Barcha kalitlarni sinab chiqish", "Shifrmatndagi takrorlar orasidagi masofani o‘lchash", "Eng ko‘p uchragan harfni «e» deb olish", "Kalit matnni qidirish"],
    answer: 1,
    why: "Takrorlar orasidagi masofalarning umumiy bo‘luvchisi kalit uzunligini ko‘rsatadi.",
  },
  {
    q: "Takrorlar orasidagi masofalar 24, 36, 60 va 84. Kalit uzunligi ehtimol nechaga teng?",
    options: ["4", "6", "12", "24"],
    answer: 2,
    why: "Barcha masofalar 12 ga bo‘linadi (va 12 dan kattaroq umumiy bo‘luvchi yo‘q). 4 va 6 ham bo‘ladi, lekin ular 12 ning bo‘luvchilari.",
  },
  {
    q: "Kalit uzunligi topilgach, shifrmatn ustunlarga bo‘linadi. Har bir ustun qanday shifr?",
    options: ["Polialifboli shifr", "Sezar shifri (bitta surilgan alifbo)", "Transpozitsiya", "Kitob shifri"],
    answer: 1,
    why: "Har bir ustun kalitning bitta harfi, ya’ni Vijener kvadratining bitta qatori bilan shifrlangan.",
  },
  {
    q: "Nima uchun Vijener shifrini buzish usuli «Kasiski testi» deb ataladi?",
    options: ["Bebbij uni Kasiskidan o‘g‘irlagan", "Kasiski usulni 1863-yilda birinchi bo‘lib e’lon qilgan", "Kasiski Vijenerning shogirdi bo‘lgan", "Bebbij usulni hech qachon topmagan"],
    answer: 1,
    why: "Bebbij usulni taxminan 1854-yilda topgan, lekin e’lon qilmagan. Kasiski uni mustaqil ravishda topib, 1863-yilda nashr ettirgan.",
  },
  {
    q: "Ikkinchi Beyl shifrining kaliti nima bo‘lib chiqdi?",
    options: ["Bibliya", "AQSh Mustaqillik deklaratsiyasi", "Beylning kundaligi", "Poning «Oltin qo‘ng‘iz» hikoyasi"],
    answer: 1,
    why: "Deklaratsiya so‘zlari raqamlanganda, 115 → «instituted» → i, 73 → «hold» → h va hokazo.",
  },
];

export function Epilogue2() {
  return (
    <Section id="xotima" number="XV" title="Xotima: bobdan saboqlar" lead="«Ochilmas» shifr ochildi, lekin bitta kitob shifri hanuz taslim bo‘lmayapti.">
      <p>
        XIX asr o‘rtalariga kelib, Bebbij va Kasiski Vijener shifrining xavfsizligini yo‘qqa chiqardi. Kriptograflar yana
        himoyasiz qoldi. Endi ular telegrafning tezligidan foydalanib, xabarlarni o‘g‘irlatmaydigan yangi shifr qidira
        boshladi. Beyl shifrlari esa alohida misol: ular tasodifiy sharoit tufayli emas, kalitning noyobligi tufayli
        chidamoqda.
      </p>

      <Lab title="Arqon tortish: kim yutyapti?" hint="Shkalani surib, 1- va 2-boblardagi asosiy voqealarda kuchlar muvozanati qanday o‘zgarganini kuzating.">
        <CipherRace />
      </Lab>

      <Reveal>
        <div className="my-10 grid gap-4 font-sans sm:grid-cols-2">
          {LESSONS.map((l, i) => (
            <div key={l.t} className="rounded-xl border border-ink/10 bg-paper-2/60 p-5">
              <p className="font-display text-3xl font-bold text-gold/60">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-semibold text-ink">{l.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{l.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Callout kind="life" title="parolingizdagi «takror»">
        «Qwerty123», «Aziza2024!», tug‘ilgan kun va sevimli jamoa nomi… Bunday parollarda ham Vijener kalitidagi kabi
        «takror»lar bor: odamlar bir xil andozalarni qayta-qayta ishlatadi. Zamonaviy parol buzuvchi dasturlar Bebbij
        kabi aynan shu andozalardan tayanch nuqta qidiradi. Eng yaxshi himoya — takrorsiz, tasodifiy, uzun kalit.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Keyingi bobda</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Maxfiylikning mexanizatsiyasi</p>
          <p className="mt-3 font-serif leading-relaxed text-slate-300">
            XIX asr oxirida kriptografiya tanglikda edi. Ustiga-ustak, Markoni yanada qudratli aloqa vositasi —{" "}
            <b className="text-neon">radio</b>ni ixtiro qildi. Endi xabarni nafaqat telegrafchi, balki havoni tinglagan har
            kim ushlab olishi mumkin. Tsimmerman telegrammasi, «Enigma» shifrlash mashinasi va shifrlar ikki jahon urushi
            taqdirini qanday hal qilgani — oldinda.
          </p>
          <Link
            href="/bob/3"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neon px-4 py-2 font-sans text-sm font-medium text-lab transition hover:bg-teal-200"
          >
            3-bobni o‘qish <span aria-hidden>→</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary2() {
  return (
    <Section id="lugat" number="XVI" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
      <Reveal>
        <dl className="my-8 grid gap-3 font-sans sm:grid-cols-2">
          {GLOSSARY.map((g) => (
            <div key={g.term} className="rounded-lg border border-ink/10 bg-paper/70 p-4 transition hover:border-crimson/40 hover:shadow-md">
              <dt className="font-display text-lg font-bold text-crimson">{g.term}</dt>
              <dd className="mt-1 text-sm text-ink">{g.def}</dd>
              <dd className="mt-1.5 text-xs text-ink-soft">
                <span className="font-semibold">Misol: </span>
                {g.ex}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

export function TestSection2() {
  return (
    <Section id="test" number="XVII" title="O‘zingizni sinang" lead="Sakkiz savol — Vijener, Bebbij va Beyl haqida.">
      <Lab title="Test">
        <Quiz questions={QUESTIONS} perfect="Ajoyib! Bebbij ham sizni shogirdlikka olardi — balki natijani sir saqlashni so‘rardi." />
      </Lab>
    </Section>
  );
}

export function Footer2() {
  return (
    <>
      <ChapterNav
        prev={{ href: "/bob/1", label: "Oldingi bob", title: "1-bob. Shotlandiya qirolichasi Meri shifri" }}
        next={{ href: "/bob/3", label: "Keyingi bob", title: "3-bob. Maxfiylikning mexanizatsiyasi" }}
      />
      <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
        <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
          <p className="mt-2">
            Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i> (2001) kitobining
            2-bobi — «The Anonymous Codebreaker» asosida tayyorlangan. Bu so‘zma-so‘z tarjima emas: bob mazmuni o‘quv
            maqsadida o‘zbek tilida qisqartirib, o‘z so‘zlarimiz bilan qayta hikoya qilingan, izohlar, hayotiy misollar va
            interaktiv tajribalar bilan to‘ldirilgan.
          </p>
          <p className="mt-2">
            Kasiski mashg‘ulotidagi shifrmatn va kalit, gazeta e’lonlari, kitob shifrining kalit matni, odamchalar shifri,
            uslub tahlili matnlari va barcha interaktiv tajribalar ushbu sahifa uchun maxsus yaratilgan. Mustaqillik
            deklaratsiyasi matni va Beyl shifrlaridagi sonlar — jamoat mulki. To‘liq va aniq ma’lumot uchun kitobning asl
            nusxasiga murojaat qiling.
          </p>
        </div>
      </footer>
    </>
  );
}
