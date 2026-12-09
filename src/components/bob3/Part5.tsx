import Link from "next/link";
import { CipherRace, type RaceEvent } from "@/components/interactive/CipherRace";
import { Quiz, type QuizQuestion } from "@/components/interactive/Quiz";
import { Callout } from "@/components/ui/Callout";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const RACE_3: RaceEvent[] = [
  { year: "1854 / 1863", t: "Vijener shifri buzildi", d: "XIX asr oxirida kriptograflar ishonchli shifrsiz qoldi.", score: -70, side: "b" },
  { year: "1894–1899", t: "Markoni radiosi", d: "Aloqa simsiz bo‘ldi — endi dushman ham hamma narsani eshitadi.", score: -80, side: "b" },
  { year: "1917", t: "Tsimmerman telegrammasi", d: "40-xona diplomatik kodni ochdi va Amerika urushga kirdi.", score: -85, side: "b" },
  { year: "1926", t: "Enigma armiyada", d: "10 kvadrillion kalit. Ingliz, fransuz va amerikaliklar taslim bo‘ldi.", score: 85, side: "c" },
  { year: "1932", t: "Reyevski zanjirlari", d: "Shmidt hujjatlari + matematika: Polsha Enigmani o‘qiy boshladi.", score: -55, side: "b" },
  { year: "1938–1939", t: "5 rotor va 10 kabel", d: "Kalitlar 159 kvintillionga yetdi, polyaklar ko‘r bo‘lib qoldi.", score: 70, side: "c" },
  { year: "1939–1941", t: "Bletchli va Tyuring bombalari", d: "Kriblar, cillylar va o‘nlab bombalar. Ultra butun urush davomida ishladi.", score: -80, side: "b" },
];

const LESSONS = [
  { t: "Har bir yangi aloqa vositasi — yangi zaiflik", d: "Radio aloqani osonlashtirdi, lekin xabarni dushmanga ham yetkazdi. Shifrlash zarurat bo‘lib qoldi." },
  { t: "Mashina emas, kalit sir bo‘lishi kerak", d: "Nemislar dushman Enigmani qo‘lga kiritishini oldindan hisobga olgan. Xavfsizlik faqat kalitga tayanardi." },
  { t: "Takror — xavfsizlikning dushmani", d: "Ikki marta shifrlangan xabar kaliti Reyevskiga zanjirlarni berdi. Bitta ehtiyot chorasi eng katta darzga aylandi." },
  { t: "Masalani bo‘laklarga ajrating", d: "Reyevski rotorlarni platadan ajratib, vazifani yuz milliard marta osonlashtirdi." },
  { t: "Inson — eng zaif bo‘g‘in", d: "Xoin Shmidt, dangasa operatorlarning cillylari, qolip so‘zlardan iborat kriblar — Enigmani asosan odamlar fosh qildi." },
  { t: "Mexanik shifrga — mexanik javob", d: "Enigma shifrlashni mexanizatsiyalashtirdi, bombalar shifr ochishni. Bu kompyuter davrining boshlanishi edi." },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "Radio", def: "Elektromagnit to‘lqinlar orqali simsiz aloqa. Signal har tomonga tarqaladi.", ex: "Markoni, 1894–1899." },
  { term: "Kod kitobi", def: "Kod belgilari yoki kun kalitlari yozilgan kitob.", ex: "Tsimmerman telegrammasi; Enigma kun kalitlari." },
  { term: "40-xona", def: "Birinchi jahon urushidagi Britaniya Admiraltyning shifr byurosi.", ex: "Montgomeri va de Grey." },
  { term: "Shifr diski", def: "Ikki aylanuvchi alifbo halqasidan iborat qurilma.", ex: "Alberti diski, LEON kalit so‘zi." },
  { term: "Enigma", def: "Sherbius ixtiro qilgan elektromexanik rotorli shifrlash mashinasi.", ex: "1926-yildan nemis armiyasida." },
  { term: "Skrembler (rotor)", def: "Ichidagi simlar bilan harflarni almashtiradigan, har harfdan keyin aylanadigan disk.", ex: "I, II, III, IV, V rotorlar." },
  { term: "Reflektor", def: "Signalni rotorlar orqali ortga qaytaradigan qo‘zg‘almas disk.", ex: "Shifrlash = ochish; harf o‘ziga shifrlanmaydi." },
  { term: "Kommutatsiya platasi", def: "Harflarni rotorlarga kirishdan oldin juft-juft almashtiradigan kabelli panel.", ex: "A/L, P/R, T/D…" },
  { term: "Kun kaliti", def: "Kod kitobida bir kun uchun belgilangan mashina sozlamasi.", ex: "Plata + 2–3–1 + QCW." },
  { term: "Xabar kaliti", def: "Har bir xabar uchun tanlanadigan uch harfli rotorlar holati.", ex: "PGH → PGHPGH ikki marta shifrlanadi." },
  { term: "Zanjir (sikl)", def: "Munosabatlar jadvalida boshlang‘ich harfga qaytadigan harflar ketma-ketligi.", ex: "A → D → H → W → … → A." },
  { term: "Barmoq izi", def: "Zanjir uzunliklari to‘plami: platadan mustaqil, faqat rotorlarga bog‘liq.", ex: "11·11·1·1·1·1 | …" },
  { term: "Katalog", def: "105 456 ta rotor sozlamasi va ular beradigan zanjir uzunliklari ro‘yxati.", ex: "Reyevski jamoasi bir yilda tuzgan." },
  { term: "Bomba", def: "Enigma sozlamalarini avtomatik tekshiradigan mashina.", ex: "Reyevski (1938), Tyuring (1940-yillar)." },
  { term: "Blitskrig", def: "Tezkor aloqaga tayangan «yashin urushi» strategiyasi.", ex: "Tanklar + piyoda + «Shtuka»lar." },
  { term: "Cilly", def: "Operator dangasaligi tufayli oldindan taxmin qilinadigan xabar kaliti.", ex: "QWE, BNM, CIL." },
  { term: "Krib", def: "Shifrmatnning ma’lum joyiga to‘g‘ri keladi deb taxmin qilingan ochiq matn.", ex: "WETTER — ertalabki ob-havo ma’lumoti." },
  { term: "Ultra", def: "Enigma va boshqa shifrlarni ochishdan olingan razvedka ma’lumotlari kod nomi.", ex: "Atlantika jangi, «D kuni»." },
];

const QUESTIONS: QuizQuestion[] = [
  {
    q: "Radioning harbiylar uchun eng katta zaifligi nima edi?",
    options: ["Juda qimmat edi", "Signal har tomonga tarqalib, dushmanga ham yetib boradi", "Faqat kunduzi ishlardi", "Sim tortish kerak edi"],
    answer: 1,
    why: "Radio to‘lqinlari hamma qabul qiluvchiga yetadi, shuning uchun har bir xabarni dushman ham ushlaydi — shifrlash majburiy bo‘lib qoldi.",
  },
  {
    q: "Tsimmerman telegrammasida Germaniya Meksikaga nimani taklif qildi?",
    options: ["Savdo shartnomasini", "Ittifoq va AQShga o‘tib ketgan yerlarni qaytarishni", "Betaraflikni", "Qurol sotishni"],
    answer: 1,
    why: "Birga urushish, birga sulh, moliyaviy yordam va Texas, Nyu-Meksiko, Arizonani qaytarib olish.",
  },
  {
    q: "Admiral Xoll nega ochilgan telegrammani darhol oshkor qilmadi?",
    options: ["Unga ishonmadi", "Dengiz hujumi baribir Amerikani urushga tortadi deb kutdi va manbani fosh qilishni istamadi", "Uni o‘qiy olmadi", "Telegramma yo‘qolib qoldi"],
    answer: 1,
    why: "Vilson betaraf qolishini e’lon qilgandan keyingina Xoll telegrammani ishga solishga majbur bo‘ldi.",
  },
  {
    q: "Uch rotorli Enigmada nechta rotor holati bor?",
    options: ["78", "676", "17 576", "10 kvadrillion"],
    answer: 2,
    why: "26 × 26 × 26 = 17 576. 10 kvadrillion esa tartib va plata bilan birga hisoblangan barcha kalitlar soni.",
  },
  {
    q: "Reflektor tufayli Enigma qanday xususiyatga ega bo‘ldi?",
    options: ["Kalitlar soni oshdi", "Shifrlash va ochish bir xil amal bo‘ldi, harf o‘ziga shifrlanmaydigan bo‘ldi", "Mashina yengillashdi", "Rotorlar tezroq aylandi"],
    answer: 1,
    why: "Signal reflektordan boshqa yo‘l bilan qaytadi: b → D bo‘lsa, d → B. Lekin a hech qachon A bo‘lmaydi — bu keyinchalik kriblarni tekshirishda ishlatildi.",
  },
  {
    q: "Kalitlar sonining eng katta qismini nima beradi va nega u yolg‘iz o‘zi yetarli emas?",
    options: ["Rotorlar — ular tez aylanadi", "Plata — lekin u o‘zgarmaydigan monoalifboli almashtirish", "Reflektor — lekin u aylanmaydi", "Kod kitobi — lekin u yo‘qolishi mumkin"],
    answer: 1,
    why: "Plata ~10¹¹ variant beradi, ammo yolg‘iz o‘zi chastotalar tahlili bilan ochiladi. Rotorlar esa alifboni har harfda o‘zgartiradi.",
  },
  {
    q: "Reyevskining eng muhim kashfiyoti nima edi?",
    options: ["Rotorlar simlarini topgani", "Zanjirlar uzunligi plataga bog‘liq emasligi", "Kod kitobini o‘g‘irlagani", "Radio to‘lqinlarini tutgani"],
    answer: 1,
    why: "Bu 10 kvadrillion kalit o‘rniga faqat 105 456 rotor sozlamasini tekshirish imkonini berdi.",
  },
  {
    q: "Langer nega Shmidtdan kelgan kalitlarni Reyevskidan yashirdi?",
    options: ["Ularni soxta deb o‘yladi", "Urushda kalitlar kelmasligini bilib, Reyevskini mustaqil ishlashga o‘rgatdi", "Fransuzlar taqiqladi", "Kalitlar nemis tilida edi"],
    answer: 1,
    why: "Urush boshlansa, Shmidt bilan uchrashuvlar to‘xtashini Langer oldindan ko‘ra bildi.",
  },
  {
    q: "«Krib» nima?",
    options: ["Enigma rotorining nomi", "Shifrmatnning ma’lum joyiga to‘g‘ri keladi deb taxmin qilingan ochiq matn parchasi", "Dangasa operator", "Kod kitobi"],
    answer: 1,
    why: "Masalan, ertalab soat 6:05 dagi xabarda «WETTER» bo‘lishi deyarli aniq. Bomba aynan krib asosida ishlaydi.",
  },
  {
    q: "Krib shifrmatnga qo‘yilganda «c» harfi «C» bilan ustma-ust tushdi. Bu nimani anglatadi?",
    options: ["Krib to‘g‘ri joyda", "Krib bu joyda bo‘la olmaydi", "Plata noto‘g‘ri", "Bu tasodif, ahamiyati yo‘q"],
    answer: 1,
    why: "Enigma harfni o‘ziga shifrlay olmaydi, shuning uchun bunday holat imkonsiz — kribni boshqa joyga surish kerak.",
  },
];

export function Epilogue3() {
  return (
    <Section id="xotima" number="XVIII" title="Xotima: bobdan saboqlar" lead="Mashina shifrlaydi, mashina ochadi — lekin hal qiluvchi bo‘g‘in baribir inson.">
      <p>
        Bu bobda kriptografiya qalam va qog‘ozdan elektr simlari va aylanuvchi rotorlarga o‘tdi. Radio xabarni dunyoning istalgan nuqtasiga yetkazdi, lekin
        dushmanga ham. Javob sifatida Enigma tug‘ildi — astronomik kalitlar soni bilan. Ammo Enigma ham yengildi: xoin josus, takror qilingan bitta ehtiyot
        chorasi, polyak matematiklari, ingliz «professorlari» va ularning bombalari tufayli.
      </p>

      <Lab title="Arqon tortish: 1850–1941" hint="Shkalani surib, bu bobdagi voqealarda kuchlar muvozanati qanday o‘zgarganini kuzating.">
        <CipherRace events={RACE_3} />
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

      <Callout kind="life" title="ikki bosqichli tasdiqlash">
        Bugun hisobingizga kirishda parol va SMS kod so‘raladi. Bu ham Enigmadan olingan saboq: bitta himoya qatlami qanchalik kuchli ko‘rinmasin, uning
        ortida inson xatosi turadi. Parolingiz cilly bo‘lishi, kod kitobi (parollar fayli) o‘g‘irlanishi yoki kimdir Shmidt kabi uni sotishi mumkin. Ikkinchi
        qatlam — xuddi Ultra ofitserlarining razvedka samolyoti kabi — xavfsizlikni bitta bo‘g‘inga bog‘lab qo‘ymaydi.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Keyingi bobda</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Til to‘sig‘i</p>
          <p className="mt-3 font-serif leading-relaxed text-slate-300">
            Inglizlar Enigmani o‘qiyotgan paytda Tinch okeanida amerikaliklar yapon shifrlarini ochardi. O‘z aloqasini himoya qilish uchun esa ular
            shifr o‘rniga… <b className="text-neon">til</b>dan foydalanishdi: navaxo hindulari — «kod so‘zlovchilar». Noma’lum tillarning
            «buzib bo‘lmasligi» va Misr iyerogliflarining ochilishi — oldinda.
          </p>
          <Link
            href="/bob/4"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neon px-4 py-2 font-sans text-sm font-medium text-lab transition hover:bg-teal-200"
          >
            4-bobni o‘qish <span aria-hidden>→</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary3() {
  return (
    <Section id="lugat" number="XIX" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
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

export function TestSection3() {
  return (
    <Section id="test" number="XX" title="O‘zingizni sinang" lead="O‘nta savol — radio, Enigma, Reyevski va Tyuring haqida.">
      <Lab title="Test">
        <Quiz questions={QUESTIONS} perfect="Mukammal! Bletchli-park sizni darhol kulbalaridan biriga olardi — faqat hech kimga aytmaslik sharti bilan." />
      </Lab>
    </Section>
  );
}

export function Footer3() {
  return (
    <>
      <ChapterNav
        prev={{ href: "/bob/2", label: "Oldingi bob", title: "2-bob. Noma’lum shifr buzuvchi" }}
        next={{ href: "/bob/4", label: "Keyingi bob", title: "4-bob. Til to‘sig‘i" }}
      />
      <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
        <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
          <p className="mt-2">
            Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i> (2001) kitobining 3-bobi — «The
            Mechanization of Secrecy» asosida tayyorlangan. Bu so‘zma-so‘z tarjima emas: bob mazmuni o‘quv maqsadida o‘zbek tilida qisqartirib, o‘z
            so‘zlarimiz bilan qayta hikoya qilingan, izohlar, hayotiy misollar va interaktiv tajribalar bilan to‘ldirilgan.
          </p>
          <p className="mt-2">
            Enigma simulyatori tarixiy «Enigma I» rotorlari (I–V) va «B» reflektorining ochiq ma’lumotlariga asoslangan; Reyevski jadvali, bomba
            qidiruvi va krib mashqidagi barcha shifrmatnlar shu model bilan sahifa uchun yaratilgan. Telegrammadagi kod raqamlari, kemalar o‘yini va
            boshqa tajribalar ham o‘quv maqsadida o‘ylab topilgan. To‘liq va aniq ma’lumot uchun kitobning asl nusxasiga murojaat qiling.
          </p>
        </div>
      </footer>
    </>
  );
}
