import Link from "next/link";
import { CipherRace, type RaceEvent } from "@/components/interactive/CipherRace";
import { CodebreakerChallenge } from "@/components/interactive/CodebreakerChallenge";
import { Quiz, type QuizQuestion } from "@/components/interactive/Quiz";
import { Callout } from "@/components/ui/Callout";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Butun kitob bo‘yicha arqon tortish. score: −100 — buzuvchilar ustun … +100 — yaratuvchilar ustun */
const RACE_BOOK: RaceEvent[] = [
  { year: "mil. avv. I asr", t: "Sezar shifri", d: "Harflarni surish dushmanni chalg‘itish uchun yetarli.", score: 50, side: "c" },
  { year: "IX asr", t: "Al-Kindiy: chastotalar tahlili", d: "Har qanday oddiy almashtirish shifri ochiladi.", score: -60, side: "b" },
  { year: "1587", t: "Meri qirolichaning qatli", d: "Nomenklator chastotalar tahliliga bas kela olmadi.", score: -75, side: "b" },
  { year: "XVI–XIX asr", t: "Vijener shifri", d: "«Le chiffre indéchiffrable» — uch asr davomida ochilmadi.", score: 75, side: "c" },
  { year: "1854", t: "Bebbij Vijenerni buzdi", d: "Takrorlar → kalit uzunligi → ustunlar → chastotalar.", score: -60, side: "b" },
  { year: "1920-yillar", t: "Enigma", d: "Mexanik shifr 10 kvadrillion kalit bilan.", score: 80, side: "c" },
  { year: "1932–1945", t: "Reyevski, Tyuring, Colossus", d: "Bletchli-park Enigma va Lorents shifrini o‘qiydi.", score: -85, side: "b" },
  { year: "1942–1945", t: "Navaxo kodi", d: "Tinch okeanidagi urushda hech qachon buzilmadi.", score: 55, side: "c" },
  { year: "1976–1977", t: "Ochiq kalit va RSA", d: "Kalit taqsimlash muammosi hal bo‘ldi.", score: 85, side: "c" },
  { year: "1991", t: "PGP", d: "Kuchli shifr har bir shaxsiy kompyuterga yetib bordi.", score: 90, side: "c" },
  { year: "1994", t: "Shor algoritmi", d: "Kelajakdagi kvant kompyuter RSA ni buzishi mumkinligi isbotlandi.", score: 40, side: "b" },
  { year: "2024", t: "Postkvant standartlar", d: "Kvant kompyuterga chidamli shifrlar ishga tushdi.", score: 85, side: "c" },
  { year: "Kelajak", t: "Kvant kriptografiya", d: "Agar uzoq masofada ishlasa — jang tugaydi.", score: 100, side: "c" },
];

const LESSONS = [
  { t: "Shifr kuchli, odam zaif", d: "Meri qirolichaning ishonchi, Enigma operatorlarining takrorlari, Lorents xabaridagi xato — eng ko‘p shifrlar matematikadan emas, odamdan buzilgan." },
  { t: "«Buzib bo‘lmaydi» — xavfli so‘z", d: "Vijener va Enigma egalari xotirjam edi. O‘ziga ortiqcha ishongan tomon har doim yutqazgan." },
  { t: "Kalit — eng qimmat sir", d: "Usulni dushman bilsa ham bo‘ladi, kalitni — hech qachon. Kalit uzunligi va uni yetkazish yo‘li hal qiluvchi." },
  { t: "Fan va texnika yonma-yon", d: "Chastotalar tahlili, mexanik rotorlar, bombalar, Colossus, tub sonlar va fotonlar — har bir burilish yangi bilimdan boshlangan." },
  { t: "Maxfiylik — siyosat ham", d: "PGP va kalit omonati bahsi ko‘rsatdiki, kriptografiya hukumat va fuqaro o‘rtasidagi kuch muvozanati haqida ham." },
  { t: "Poyga tugamaydi", d: "Kvant kompyuter yangi tahdid, postkvant shifrlar yangi javob. Keyingi bobni tarix hozir yozmoqda." },
];

const CHAPTERS = [
  { href: "/bob/1", n: "1-bob", t: "Shotlandiya qirolichasi Meri shifri" },
  { href: "/bob/2", n: "2-bob", t: "Noma’lum shifr buzuvchi" },
  { href: "/bob/3", n: "3-bob", t: "Maxfiylikning mexanizatsiyasi" },
  { href: "/bob/4", n: "4-bob", t: "Til to‘sig‘i" },
  { href: "/bob/5", n: "5-bob", t: "Alisa va Bob ommaga chiqadi" },
  { href: "/bob/6", n: "6-bob", t: "Ancha yaxshi maxfiylik" },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "PGP", def: "Pretty Good Privacy — oddiy kompyuterlar uchun yaratilgan shifrlash dasturi.", ex: "Fil Zimmermann, 1991." },
  { term: "Gibrid shifrlash", def: "Xat tez simmetrik shifr bilan, uning kaliti esa ochiq kalitli shifr bilan yopiladi.", ex: "PGP: IDEA + RSA." },
  { term: "Seans kaliti", def: "Faqat bitta xat yoki bitta aloqa uchun yaratiladigan tasodifiy simmetrik kalit.", ex: "Brauzer har bir saytga kirganda yangisini kelishadi." },
  { term: "IDEA", def: "128 bitli kalitli simmetrik blok shifr.", ex: "PGP ning dastlabki versiyalarida." },
  { term: "Eksport cheklovlari", def: "Kuchli shifrlash dasturlarini chetga olib chiqishni cheklovchi qoidalar.", ex: "1990-yillarda AQSh da — 40 bitli kalit." },
  { term: "NSA", def: "AQSh Milliy xavfsizlik agentligi — elektron razvedka va shifrlar bilan shug‘ullanadi.", ex: "Uilyam Krouellning hisobi." },
  { term: "Echelon", def: "Besh davlatning xabarlarni ushlab, kalit so‘zlar bo‘yicha saralaydigan tizimi.", ex: "Menvit-Xill bazasi, Angliya." },
  { term: "Kalit omonati", def: "Yopiq kalit nusxasi vositachida saqlanadi va qonuniy asosda politsiyaga beriladi.", ex: "Clipper va Capstone, 1994." },
  { term: "Clipper chipi", def: "Kaliti ikki bo‘lak holida ikki federal idorada saqlanadigan telefon shifrlash chipi.", ex: "Mett Bleyz 1994-yilda zaifligini topgan." },
  { term: "HTTPS", def: "Brauzer va sayt orasidagi shifrlangan aloqa; manzil satridagi qulf belgisi.", ex: "Internet do‘kondagi buyurtma formasi." },
  { term: "Raqamli imzo", def: "Yopiq kalit bilan yaratiladigan, ochiq kalit bilan tekshiriladigan tasdiq.", ex: "Telefon yangilanishining haqiqiyligi." },
  { term: "Ishonch tarmog‘i", def: "Foydalanuvchilar bir-birining kalitlarini imzolab tasdiqlaydigan tizim.", ex: "PGP; «barmoq izini» solishtirish." },
  { term: "Noaniqlik prinsipi", def: "Mikrodunyoda o‘lchashning o‘zi o‘lchanayotgan narsani o‘zgartiradi.", ex: "Geyzenberg, 1927." },
  { term: "Foton", def: "Yorug‘likning eng kichik zarrasi; qutblanishi bitni tashiy oladi.", ex: "↕ ↔ ⤢ ⤡." },
  { term: "Kvant kriptografiya", def: "Tinglashni fizika qonunlari orqali aniqlaydigan kalit taqsimlash usuli.", ex: "Bennet, 1984; Jeneva — Nyon, 1995." },
  { term: "BB84", def: "Bennet va Brassarning qutblangan fotonlar bilan kalit yaratish usuli.", ex: "Bazislar solishtiriladi, mos kelganlari kalitga aylanadi." },
  { term: "Shor algoritmi", def: "Kvant kompyuterda katta sonlarni tez ko‘paytuvchilarga ajratish usuli.", ex: "Piter Shor, 1994 — RSA ga tahdid." },
  { term: "Postkvant kriptografiya", def: "Kvant kompyuter ham yecha olmaydigan muammolarga asoslangan oddiy shifrlar.", ex: "ML-KEM, ML-DSA, SLH-DSA (2024)." },
  { term: "LWE", def: "Learning With Errors — shovqin qo‘shilgan tenglamalar sistemasini yechish muammosi.", ex: "ML-KEM (Kyber) asosida." },
];

const QUESTIONS: QuizQuestion[] = [
  {
    q: "PGP qisqartmasi nimani anglatadi?",
    options: ["Public Government Protocol", "Pretty Good Privacy — «ancha yaxshi maxfiylik»", "Personal Global Password", "Perfect Guaranteed Protection"],
    answer: 1,
    why: "Zimmermann nomni sevimli radioko‘rsatuvidagi xayoliy «durustgina» oziq-ovqat do‘konidan olgan — kamtarona hazil.",
  },
  {
    q: "Nega PGP xatni to‘g‘ridan-to‘g‘ri RSA bilan emas, IDEA bilan shifrlaydi?",
    options: [
      "IDEA RSA dan xavfsizroq",
      "RSA sekin: uzun xatni tez simmetrik shifr bilan, faqat qisqa kalitni RSA bilan yopish tezroq",
      "RSA faqat raqamlarni shifrlaydi",
      "IDEA kalit talab qilmaydi",
    ],
    answer: 1,
    why: "Gibrid sxema: og‘ir RSA faqat bir necha baytlik seans kaliti uchun, xatning o‘zi esa tez IDEA uchun.",
  },
  {
    q: "Zimmermannni nima uchun «qurol sotuvchisi» sifatida tergov qilishgan?",
    options: [
      "U harbiy shifrlarni o‘g‘irlagan",
      "AQSh shifrlash dasturini qurol-yarog‘ qatoriga kiritgan, PGP esa Internet orqali chetga chiqqan",
      "U RSA patentini buzgan",
      "U NSA kompyuterlariga kirgan",
    ],
    answer: 1,
    why: "1990-yillarda kuchli shifrlash dasturini litsenziyasiz eksport qilish raketani eksport qilish bilan teng edi.",
  },
  {
    q: "Zimmermannning «qarmoq va to‘r» o‘xshatishi nimani anglatadi?",
    options: [
      "Qog‘oz xatni kuzatish — bittalab va qimmat, elektron xatni kuzatish — ommaviy va avtomatik",
      "Baliqchilar shifrlardan foydalanadi",
      "Internet to‘rga o‘xshaydi",
      "Eva xatlarni daryoga tashlaydi",
    ],
    answer: 0,
    why: "Qarmoq — bitta-bitta tutish, to‘r — butun dengizni bir yo‘la. Raqamli aloqa ommaviy kuzatuvni arzon qilib qo‘ydi.",
  },
  {
    q: "Echelon kabi kalit so‘z filtri qachon butunlay ko‘r bo‘lib qoladi?",
    options: ["Xabarlar qisqa bo‘lsa", "Xabarlar kuchli shifrlangan bo‘lsa", "Xabarlar kechasi yuborilsa", "Lug‘atda so‘z ko‘p bo‘lsa"],
    answer: 1,
    why: "Shifrmatnda so‘zlar yo‘q — filtr na begunohni, na jinoyatchini taniydi. Ikki lager aynan shu dalildan qarama-qarshi xulosa chiqaradi.",
  },
  {
    q: "Clipper tizimida Alisaning yopiq kaliti qanday saqlanardi?",
    options: ["Faqat Alisaning telefonida", "Ikki bo‘lakka bo‘linib, ikki alohida federal idorada", "NSA serverida to‘liq holda", "Telefon kompaniyasida"],
    answer: 1,
    why: "Har bir bo‘lak alohida hech narsa bermaydi. Kalitni tiklash uchun ikkala idora ham rozi bo‘lishi kerak edi.",
  },
  {
    q: "Saymon Singxning fikricha, kriptografik siyosatni oxir-oqibat nima hal qiladi?",
    options: ["Kompyuterlar tezligi", "Jamiyat ko‘proq kimdan qo‘rqishi — jinoyatchilardanmi yoki hukumatdanmi", "Kalit uzunligi", "Matematiklar soni"],
    answer: 1,
    why: "Siyosat mayatnikdek tebranadi: qaysi xavf kuchliroq sezilsa, qonunlar o‘sha tomonga og‘adi.",
  },
  {
    q: "BB84 da Eva qanday qilib fosh bo‘ladi?",
    options: [
      "Uning kompyuteri issiqlik chiqaradi",
      "Noto‘g‘ri filtr bilan o‘lchab, fotonlarni o‘zgartiradi va tekshiruvda xatolar paydo bo‘ladi",
      "Fotonlar unga kelmaydi",
      "Bob uning ovozini eshitadi",
    ],
    answer: 1,
    why: "Eva filtrni taxmin qiladi va taxminan yarmida adashadi. Natijada Alisa va Bob mos bitlarining qariyb chorakida xato paydo bo‘ladi.",
  },
  {
    q: "RSA va kvant kriptografiya xavfsizligining asosiy farqi nimada?",
    options: [
      "RSA mutlaqo, kvant esa amalda buzilmas",
      "RSA hisoblash qiyinligiga (amalda), kvant kriptografiya fizika qonunlariga (mutlaq) tayanadi",
      "Ikkalasi ham bir xil",
      "Kvant kriptografiya kalit ishlatmaydi",
    ],
    answer: 1,
    why: "RSA ni yangi matematika yoki kvant kompyuter yiqishi mumkin. Kvant kriptografiyani buzish esa fizikaning o‘zi noto‘g‘ri ekanini anglatardi.",
  },
  {
    q: "Postkvant kriptografiya nima?",
    options: [
      "Kvant kompyuterda ishlaydigan shifrlar",
      "Oddiy kompyuterlarda ishlaydigan, lekin kvant kompyuter ham buza olmaydigan yangi shifrlar",
      "Kvant kriptografiyaning boshqa nomi",
      "Eski shifrlarning tarixi",
    ],
    answer: 1,
    why: "Masalan, 2024-yilgi ML-KEM shovqinli tenglamalar muammosiga asoslangan va oddiy telefon yoki brauzerda ishlaydi.",
  },
];

export function ChallengeSection() {
  return (
    <Section id="sinov" number="XX" title="Kodbuzar sinovi" lead="Kitobdagi usullarni o‘zingiz sinab ko‘ring.">
      <p>
        Kitob oxirida o‘quvchi uchun to‘rtta shifrmatnli «Kodbuzar sinovi» bor: ikkita Sezar shifri, bitta almashtirish shifri va bitta Vijener shifri. Har biri
        oldingisidan qiyinroq va ularning javoblari hech qayerda berilmagan. Bu sahifada biz o‘zimiz tuzgan, o‘zbekcha matnli to‘rtta xuddi shunday topshiriqni
        taklif qilamiz. Sahifa javobingizni o‘zi tekshiradi.
      </p>

      <Lab title="Kodbuzar sinovi" hint="To‘rtta topshiriqni tartib bilan yeching. Har birida kerakli vosita bor: siljish, barcha variantlar, harflar chastotasi yoki kalit uzunligi. Matnlarda tutuq belgisi tushirib qoldirilgan: «bo‘lsa» — BOLSA.">
        <CodebreakerChallenge />
      </Lab>

      <Callout kind="life" title="qanday boshlash kerak">
        Har bir topshiriqda avval «bu qaysi turdagi shifr?» deb so‘rang. Harflar bir xil surilganmi — Sezar. Har bir harf o‘z «juftiga» almashtirilganmi — chastotalarga
        qarang: o‘zbek tilida A va I eng ko‘p uchraydi. Bir xil harf turli joylarda turlicha shifrlanganmi — demak, kalit so‘z bor: avval uning uzunligini toping.
      </Callout>
    </Section>
  );
}

export function Epilogue6() {
  return (
    <Section id="xotima" number="XXI" title="Xotima: butun kitob saboqlari" lead="Meri qirolichaning xatlaridan kvant fotonlarigacha.">
      <p>
        Bu kitob qirolichaning hayotini saqlab qololmagan shifr bilan boshlangan edi. Keyin biz uch asr buzilmagan Vijener shifrini, Bebbij va Kasiskining
        g‘alabasini, Enigma va Bletchli-park olimlarini, navaxo kod so‘zlovchilari va Misr iyerogliflarini, kalit taqsimlash muammosini hal qilgan ochiq kalitni ko‘rdik.
        Oxirgi bobda esa savol texnikadan siyosatga ko‘chdi: kuchli shifr kimniki bo‘lishi kerak? Va nihoyat, fizika butun poygani tugatishga va’da berdi — kvant
        kompyuter esa uni yana boshlab yubordi.
      </p>

      <Lab title="Arqon tortish: ikki ming yil" hint="Shkalani surib, butun kitob davomida kim ustun bo‘lganini kuzating.">
        <CipherRace events={RACE_BOOK} />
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

      <Callout kind="life" title="siz ham bu tarixning bir qismisiz">
        Har safar telefoningizni ochganingizda, xabar yozganingizda yoki onlayn to‘lov qilganingizda, siz ikki ming yillik kurash natijasidan foydalanasiz. Endi siz
        uning ortida nima turganini bilasiz: Sezar g‘ildiragidan RSA gacha, Zimmermannning gibrid konvertidan postkvant tenglamalargacha.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Kitob tugadi</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Barcha boblar</p>
          <ul className="mt-5 grid gap-2 font-sans sm:grid-cols-2">
            {CHAPTERS.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  className={`block rounded-lg border px-4 py-3 transition ${c.href === "/bob/6" ? "border-neon/50 bg-neon/10" : "border-lab-3 hover:border-neon/50 hover:bg-white/5"}`}
                >
                  <span className="font-mono text-xs text-neon">{c.n}</span>
                  <span className="mt-0.5 block text-sm text-slate-100">{c.t}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary6() {
  return (
    <Section id="lugat" number="XXII" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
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

export function TestSection6() {
  return (
    <Section id="test" number="XXIII" title="O‘zingizni sinang" lead="O‘nta savol — PGP dan kvant fotonlarigacha.">
      <Lab title="Test">
        <Quiz questions={QUESTIONS} perfect="Mukammal! Siz nafaqat shifrlarni, balki ular atrofidagi bahslarni ham tushunasiz. Yopiq kalitingizni asrang!" />
      </Lab>
    </Section>
  );
}

export function Footer6() {
  return (
    <>
      <ChapterNav
        prev={{ href: "/bob/5", label: "Oldingi bob", title: "5-bob. Alisa va Bob ommaga chiqadi" }}
        next={{ href: "/", label: "Kitob tugadi", title: "Bosh sahifaga qaytish" }}
      />
      <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
        <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
          <p className="mt-2">
            Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i> (2001) kitobining 6-bobi — «Pretty Good Privacy» va
            kitob oxiridagi «The Codebreaker’s Challenge» asosida tayyorlangan. Bu so‘zma-so‘z tarjima emas: bob mazmuni o‘quv maqsadida o‘zbek tilida qisqartirib, o‘z
            so‘zlarimiz bilan qayta hikoya qilingan, izohlar, hayotiy misollar va interaktiv tajribalar bilan to‘ldirilgan. Kitobdagi iqtiboslar qayta hikoya shaklida
            berilgan. Kodbuzar sinovidagi to‘rtta shifrmatn kitobdagilar emas — ular shu sahifa uchun o‘zbek tilida tuzilgan.
          </p>
          <p className="mt-2">
            «Kitobdan tashqari» deb belgilangan qismlar (kundalik shifrlar, eksport kalitlari va ularning buzilishi, Echelon haqidagi 2001-yilgi hisobot, Clipper
            dagi Bleyz kashfiyoti, ishonch tarmog‘i, HTTPS, BB84 tafsilotlari, kvant aloqa rekordlari, Shor algoritmi va 2024-yilgi postkvant standartlar, kitobdan
            keyingi siyosiy voqealar) ochiq manbalarga tayanadi va soddalashtirilgan. Gibrid konvert, HTTPS, kalit omonati va LWE tajribalaridagi kalitlar o‘quv
            maqsadida juda kichik olingan: haqiqiy tizimlarda sonlar yuzlab xonali bo‘ladi. To‘liq va aniq ma’lumot uchun kitobning asl nusxasiga murojaat qiling.
          </p>
        </div>
      </footer>
    </>
  );
}
