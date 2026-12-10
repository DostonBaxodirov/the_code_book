import Link from "next/link";
import { CipherRace, type RaceEvent } from "@/components/interactive/CipherRace";
import { Quiz, type QuizQuestion } from "@/components/interactive/Quiz";
import { Callout } from "@/components/ui/Callout";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** score: −100 — buzuvchilar mutlaq ustun … +100 — shifr yaratuvchilar mutlaq ustun */
const RACE_5: RaceEvent[] = [
  { year: "1943–1945", t: "Colossus", d: "Lorents shifri ochiladi. Bletchli Gitler va generallarining yozishmalarini o‘qiydi.", score: -85, side: "b" },
  { year: "1950–1960-yillar", t: "Kompyuter shifrlari", d: "Kompyuter xayoliy murakkab mashinalarga taqlid qiladi — shifrlar kuchayadi.", score: 35, side: "c" },
  { year: "1970-yillar", t: "Kalit muammosi", d: "Shifr mustahkam, lekin kalitni yetkazadigan kuryer — zaif bo‘g‘in.", score: 5, side: "b" },
  { year: "1975–1977", t: "Ochiq kalit va RSA", d: "Kalitni yetkazish shart emas. Shifr yaratuvchilar tarixdagi eng katta ustunlikka erishadi.", score: 85, side: "c" },
  { year: "1977", t: "Gardner chaqirig‘i", d: "129 xonali N — «millionlab yil kerak bo‘ladi».", score: 90, side: "c" },
  { year: "1994", t: "RSA-129 ajraldi", d: "600 ko‘ngilli kichik N ni yengdi. Javob — kattaroq N; RSA o‘z kuchini saqlaydi.", score: 70, side: "b" },
];

const LESSONS = [
  { t: "Kalit — eng zaif bo‘g‘in", d: "Shifr qanchalik mustahkam bo‘lmasin, kalitni olib boradigan odam yoki yo‘l butun tizimni xavf ostiga qo‘yadi." },
  { t: "Sir almashish uchun sir shart emas", d: "Ochiq kalitni hamma bilsa ham bo‘ladi: u faqat yopadi. Ochadigan kalit esa hech qachon yo‘lga chiqmaydi." },
  { t: "Qilish oson — qaytarish qiyin", d: "Zamonaviy kriptografiyaning poydevori — bir tomonlama funksiyalar: bo‘yoq aralashtirish, modul darajasi, tub sonlar ko‘paytmasi." },
  { t: "Kalitli qulf kerak", d: "Oddiy bir tomonlama funksiya yetmaydi. Faqat kalit egasi uchun ortga qaytadigan «maxfiy eshik» kerak." },
  { t: "Muvaffaqiyatsizlik — yo‘lning bir qismi", d: "Hellmanning «ahmoqlari» va RSA uchligining bir yillik rad etilgan g‘oyalari bir xil saboq beradi." },
  { t: "Sirning narxi", d: "Ellis, Koks va Uilyamson birinchi bo‘lishdi, lekin dunyoni o‘zgartirgan — ochiq e’lon qilganlar." },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "Colossus", def: "Bletchli-parkda qurilgan birinchi dasturlanadigan elektron mashina.", ex: "1943-yil, 1500 ta lampa, Lorents shifriga qarshi." },
  { term: "Lorents shifri", def: "Gitler va generallari aloqasida ishlatilgan teleprinter shifri.", ex: "Lorenz SZ40 mashinasi." },
  { term: "Bit", def: "Ikkilik raqam: 0 yoki 1.", ex: "Har qanday kompyuter ma’lumoti bitlardan iborat." },
  { term: "ASCII", def: "Har bir belgiga 7 bitli son mos qo‘yadigan standart.", ex: "A = 1000001, X = 1011000 (88)." },
  { term: "XOR", def: "Bitlarni «qo‘shish»: bir xil — 0, har xil — 1.", ex: "HELLO ⊕ DAVID; yana ⊕ DAVID — HELLO." },
  { term: "Kalit taqsimlash", def: "Kalitni qabul qiluvchiga xavfsiz yetkazish muammosi.", ex: "Qulflangan portfelli bank kuryerlari." },
  { term: "Alisa, Bob, Eva", def: "Kriptografiyadagi an’anaviy qahramonlar: yuboruvchi, qabul qiluvchi, tinglovchi.", ex: "Eva liniyani tinglaydi." },
  { term: "Simmetrik shifr", def: "Shifrlash va ochish uchun bir xil kalit ishlatiladi.", ex: "Enigma, Vijener." },
  { term: "Asimmetrik shifr", def: "Shifrlash kaliti va ochish kaliti har xil.", ex: "RSA." },
  { term: "Ochiq kalit", def: "Hammaga e’lon qilinadigan, faqat shifrlashga yaraydigan kalit.", ex: "RSA da (N, e)." },
  { term: "Yopiq kalit", def: "Faqat egasi biladigan, ochishga imkon beradigan kalit.", ex: "RSA da d (p va q dan hisoblanadi)." },
  { term: "Bir tomonlama funksiya", def: "Bajarish oson, ortga qaytarish juda qiyin bo‘lgan funksiya.", ex: "Bo‘yoq aralashtirish, 453ˣ (mod 21 997)." },
  { term: "Modul arifmetikasi", def: "Sonlar halqa bo‘ylab joylashgan arifmetika; natija — qoldiq.", ex: "9 + 8 = 5 (mod 12)." },
  { term: "Tub son", def: "Faqat 1 ga va o‘ziga bo‘linadigan son.", ex: "7, 13, 17 159." },
  { term: "Ko‘paytuvchilarga ajratish", def: "Sonni uni hosil qilgan tub sonlarga ajratish.", ex: "1 709 023 = 1 201 × 1 423." },
  { term: "RSA", def: "Tub sonlar ko‘paytmasiga asoslangan asimmetrik shifr.", ex: "Rivest, Shamir, Adleman, 1977." },
  { term: "Kalit almashuvi", def: "Ochiq kanal orqali umumiy maxfiy kalitga kelishish usuli.", ex: "Diffi–Hellman–Merkle; GCHQ da Uilyamson." },
  { term: "Mavjudlik teoremasi", def: "Narsa mumkinligini isbotlaydi, lekin uni qanday qurishni ko‘rsatmaydi.", ex: "Ellis, 1969: «maxfiy bo‘lmagan shifrlash» mumkin." },
  { term: "GCHQ", def: "Bletchli-park o‘rnida tuzilgan Britaniya hukumat aloqa shtab-kvartirasi.", ex: "Cheltenxem; Ellis, Koks, Uilyamson." },
];

const QUESTIONS: QuizQuestion[] = [
  {
    q: "Colossusni bombalardan farqlaydigan eng muhim xususiyat nima edi?",
    options: ["U elektr tokisiz ishlardi", "Uni dasturlash mumkin edi", "U Enigmani ham buzardi", "U yapon shifrlariga qarshi qurilgan"],
    answer: 1,
    why: "Elektron lampalar tezlik berdi, lekin asosiysi — Colossusni turli masalalarga moslab dasturlash mumkin edi. Shu sabab u zamonaviy kompyuterning ajdodi.",
  },
  {
    q: "HELLO ni DAVID kaliti bilan XOR qilib shifrlashdi. Qabul qiluvchi qanday ochadi?",
    options: ["Boshqa kalit bilan", "Shifrmatnni yana DAVID bilan XOR qiladi", "Bitlarni teskari tartibda o‘qiydi", "Chastotalar tahlili bilan"],
    answer: 1,
    why: "XOR ning xossasi: bir xil kalit bilan ikki marta qo‘llansa, boshlang‘ich bitlar qaytadi.",
  },
  {
    q: "Kalit taqsimlash muammosining mohiyati nima?",
    options: [
      "Kalitlar juda uzun",
      "Sir almashish uchun avval sirli kalitni xavfsiz yetkazish kerak",
      "Kompyuterlar kalitni eslab qololmaydi",
      "Kalitni hamma bilishi kerak",
    ],
    answer: 1,
    why: "Ikki tomon shifrlangan xabar almashishdan oldin umumiy kalitga ega bo‘lishi kerak — uni yetkazish esa eng zaif bo‘g‘in.",
  },
  {
    q: "Ikki qulfli quti g‘oyasi nega oddiy shifrlar bilan ishlamaydi?",
    options: [
      "Shifrlar qulfdan og‘irroq",
      "Ko‘p shifrlarda «oxirgi kiyilgan — birinchi yechiladi» tartibi buzilmasligi kerak",
      "Eva qutini o‘g‘irlaydi",
      "Bob o‘z kalitini yo‘qotadi",
    ],
    answer: 1,
    why: "Alisa o‘z shifrini Bobning shifri ustidan olib tashlaydi — bu paypoqni oyoq kiyimni yechmasdan yechishga o‘xshaydi.",
  },
  {
    q: "Asimmetrik shifrda Bob Alisaning ochiq kaliti bilan xabar shifrladi. Uni kim ocha oladi?",
    options: ["Bob ham, Alisa ham", "Faqat Alisa", "Ochiq kalitni bilgan har kim", "Hech kim"],
    answer: 1,
    why: "Ochiq kalit faqat yopadi. Ochish uchun yopiq kalit kerak va u faqat Alisada. Hatto Bob ham o‘z xabarini qayta ocholmaydi.",
  },
  {
    q: "Quyidagilardan qaysi biri bir tomonlama funksiya?",
    options: ["Sonni ikkiga ko‘paytirish", "Chiroqni yoqish", "Sariq va ko‘k bo‘yoqni aralashtirish", "Soat millarini oldinga surish"],
    answer: 2,
    why: "Bo‘yoqni aralashtirish oson, ajratish imkonsiz. Qolganlari osongina ortga qaytadi.",
  },
  {
    q: "11 × 9 (mod 13) nechaga teng?",
    options: ["99", "7", "8", "11"],
    answer: 2,
    why: "11 × 9 = 99; 99 ÷ 13 = 7, qoldiq 8. Demak, 8 (mod 13).",
  },
  {
    q: "RSA da Alisaning ochiq kaliti N = p × q. Nima uchun Eva N dan p va q ni topa olmaydi?",
    options: [
      "N maxfiy saqlanadi",
      "Katta sonni tub ko‘paytuvchilarga ajratish juda uzoq davom etadi",
      "p va q tub son emas",
      "N har kuni o‘zgaradi",
    ],
    answer: 1,
    why: "Ko‘paytirish bir zumda, ajratish esa N yetarlicha katta bo‘lsa, butun dunyo kompyuterlariga ham ming yillab vaqt oladi.",
  },
  {
    q: "Ellisni ilhomlantirgan urush davri g‘oyasi qanday edi?",
    options: [
      "Xabarni ikki marta shifrlash",
      "Qabul qiluvchi liniyaga o‘zi biladigan shovqin qo‘shadi va keyin uni ayiradi",
      "Xabarni ko‘rinmas siyohda yozish",
      "Kalitni radioda takrorlash",
    ],
    answer: 1,
    why: "Shovqin kalit vazifasini bajaradi va uni faqat qabul qiluvchi biladi — demak, hech kim kalit yubormaydi.",
  },
  {
    q: "Nega ochiq kalitli kriptografiyaning ixtirochilari sifatida uzoq vaqt faqat amerikalik olimlar tanilgan?",
    options: [
      "Britaniyaliklar uni faqat 1990-yillarda kashf etgan",
      "GCHQ dagi kashfiyotlar 1997-yilgacha davlat siri bo‘lib qolgan",
      "Ellis kashfiyotidan voz kechgan",
      "Koksning hisob-kitoblari noto‘g‘ri bo‘lgan",
    ],
    answer: 1,
    why: "Ellis (1969), Koks (1973) va Uilyamson (1974) birinchi bo‘lgan, lekin GCHQ buni faqat 1997-yil dekabrida ochiq aytdi.",
  },
];

export function Epilogue5() {
  return (
    <Section id="xotima" number="XX" title="Xotima: bobdan saboqlar" lead="Ikki ming yillik aksioma yiqildi: sir almashish uchun oldindan sir shart emas.">
      <p>
        Bu bob Bletchli-parkdagi lampali mashinadan boshlanib, cho‘ntagimizdagi telefon har kuni bajaradigan matematikada tugadi. Kompyuter shifrlarni beqiyos murakkab
        qildi, lekin eng og‘ir muammoni — kalitni yetkazishni hal qila olmadi. Uni texnika emas, g‘oya hal qildi: yopish va ochish uchun ikki xil kalit. Diffi g‘oyani
        topdi, Rivest, Shamir va Adleman uni tub sonlar yordamida haqiqatga aylantirdi — Cheltenxemda esa xuddi shu yo‘l bir necha yil oldin, hech kimga bildirmasdan
        bosib o‘tilgan edi.
      </p>

      <Lab title="Arqon tortish: sir va ochilish" hint="Shkalani surib, bu bobdagi voqealarda kim ustun bo‘lganini kuzating.">
        <CipherRace events={RACE_5} />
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

      <Callout kind="life" title="bugun ertalab siz ham RSA dan foydalandingiz">
        Telefoningizda bank ilovasini ochdingizmi, messenjerda xabar yozdingizmi yoki brauzerda qulf belgili saytga kirdingizmi? Har safar qurilmangiz siz hech qachon
        uchrashmagan serverlar bilan bir zumda kalit kelishib oldi. Buning ortida shu bobdagi g‘oyalar turibdi: ochiq kalitlar, kalit almashuvi va bir tomonlama
        funksiyalar. 1970-yillarda «imkonsiz» deb hisoblangan narsa bugun shunchalik oddiyki, biz uni sezmaymiz ham.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Keyingi bobda</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Ancha yaxshi maxfiylik</p>
          <p className="mt-3 font-serif leading-relaxed text-slate-300">
            RSA kuchli shifrni hukumatlar va banklardan tashqariga olib chiqdi. Endi savol texnikada emas, siyosatda: oddiy odamlar ham buzib bo‘lmas shifrga ega bo‘lishi
            kerakmi? Fil Zimmermann va uning <b className="text-neon">PGP</b> dasturi, maxfiylik va xavfsizlik o‘rtasidagi bahs, kriptografiyaning kelajagi va buzib
            bo‘lmas kodni izlash haqida — kitobning navbatdagi bobida.
          </p>
          <Link
            href="/bob/6"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-neon px-4 py-2 font-sans text-sm font-medium text-lab transition hover:bg-teal-200"
          >
            6-bobni o‘qish <span aria-hidden>→</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary5() {
  return (
    <Section id="lugat" number="XXI" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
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

export function TestSection5() {
  return (
    <Section id="test" number="XXII" title="O‘zingizni sinang" lead="O‘nta savol — Colossusdan RSA va GCHQ sirlarigacha.">
      <Lab title="Test">
        <Quiz questions={QUESTIONS} perfect="Mukammal! Siz Alisaning ochiq kalitini ham, Evaning hiylalarini ham bilasiz. Yopiq kalitingizni hech kimga bermang!" />
      </Lab>
    </Section>
  );
}

export function Footer5() {
  return (
    <>
      <ChapterNav
        prev={{ href: "/bob/4", label: "Oldingi bob", title: "4-bob. Til to‘sig‘i" }}
        next={{ href: "/bob/6", label: "Keyingi bob", title: "6-bob. Ancha yaxshi maxfiylik" }}
      />
      <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
        <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
          <p className="mt-2">
            Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i> (2001) kitobining 5-bobi — «Alice and Bob Go Public» va RSA
            matematikasiga bag‘ishlangan E ilovasi asosida tayyorlangan. Bu so‘zma-so‘z tarjima emas: bob mazmuni o‘quv maqsadida o‘zbek tilida qisqartirib, o‘z
            so‘zlarimiz bilan qayta hikoya qilingan, izohlar, hayotiy misollar va interaktiv tajribalar bilan to‘ldirilgan. Kitobdagi iqtiboslar ham qayta hikoya
            shaklida berilgan.
          </p>
          <p className="mt-2">
            «Kitobdan tashqari» deb belgilangan qismlar (Lorents xabaridagi xato, Colossusning ishlash tamoyili va tezligi, kalit almashuvining ishlash usuli, bugungi
            kalit uzunliklari va boshqalar) ochiq tarixiy manbalarga tayanadi. Colossus hisoblagichi, shovqinli kanal, ikki qulfli quti va bo‘yoq bilan kalit almashish
            tajribalari o‘quv maqsadida soddalashtirilgan. Gardner chaqirig‘idagi N, e = 9 007, shifrmatn va 1994-yilda topilgan ko‘paytuvchilar haqiqiy qiymatlar:
            sahifa ularni brauzerning o‘zida tekshiradi va xabarni ochadi. To‘liq va aniq ma’lumot uchun kitobning asl nusxasiga murojaat qiling.
          </p>
        </div>
      </footer>
    </>
  );
}
