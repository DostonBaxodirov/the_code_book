import Link from "next/link";
import { CipherRace, type RaceEvent } from "@/components/interactive/CipherRace";
import { Quiz, type QuizQuestion } from "@/components/interactive/Quiz";
import { Callout } from "@/components/ui/Callout";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** score: −100 — matn ochildi (buzuvchilar ustun) … +100 — matn sirligicha qoldi */
const RACE_4: RaceEvent[] = [
  { year: "394 / 450", t: "Iyerogliflar unutiladi", d: "Oxirgi iyeroglif va demotik yozuvlar. Endi fir’avnlar matnini hech kim o‘qiy olmaydi.", score: 90, side: "c" },
  { year: "1652", t: "Kirxer adashadi", d: "Iyerogliflar rasmli yozuv deb e’lon qilinadi. Xato ikki asr hukm suradi.", score: 80, side: "c" },
  { year: "1799", t: "Rozetta toshi", d: "Uch yozuvli tosh — tayyor krib. Lekin tovushlar hali noma’lum.", score: 35, side: "c" },
  { year: "1814–1819", t: "Tomas Yang", d: "Ptolemey va Berenika ismlarida tovushlarning yarmi topildi — so‘ng ish to‘xtadi.", score: -10, side: "b" },
  { year: "1822–1824", t: "Shampolyon", d: "Kleopatra, Iskandar, Ramzes. Iyerogliflar yana o‘qila boshladi.", score: -90, side: "b" },
  { year: "1942", t: "Midway", d: "Amerikalik kod buzuvchilar yapon rejasini o‘qib, pistirma qo‘yishdi.", score: -70, side: "b" },
  { year: "1942–1945", t: "Navaxo kodi", d: "Yapon razvedkasi uni yozib ham ololmadi. Kod hech qachon buzilmadi.", score: 95, side: "c" },
];

const LESSONS = [
  { t: "Til ham kod bo‘la oladi", d: "Begona ona tili tinglovchi uchun har qanday shifrdan qiyinroq bo‘lishi mumkin — ayniqsa, uni dunyoda juda kam odam bilsa." },
  { t: "Tezlik — xavfsizlikning bir qismi", d: "Mustahkam, lekin sekin mashina jangda kerak paytda yordam bera olmadi. Navaxolar ikkala talabni ham bajardi." },
  { t: "Kitob emas, xotira", d: "Yod olingan kodni o‘g‘irlab bo‘lmaydi. Kod kitobi esa dushman qo‘liga tushishi mumkin." },
  { t: "Haqiqiylik ham sir kabi muhim", d: "Saypanda xabarni o‘qish emas, uni kim yuborganini bilish hayotni saqlab qoldi." },
  { t: "Krib — eng yaxshi kalit", d: "Rozetta toshi ham, Bletchli kriblari ham bir g‘oyaga tayanadi: ochiq matn va shifrmatnni yonma-yon qo‘yish." },
  { t: "Obro‘ dalil emas", d: "Kirxerning obro‘si xatoni ikki asrga cho‘zdi, Yangni esa to‘xtatib qo‘ydi. Shampolyon o‘z dalillariga ishondi." },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "Purple", def: "Yapon diplomatik shifr mashinasining amerikaliklar bergan nomi.", ex: "AQSh kriptoanalitiklari uni ochgan." },
  { term: "Kod so‘zlovchi", def: "Radio orqali o‘z ona tilida kodlangan xabar uzatgan aloqachi.", ex: "420 nafar navaxo, 1942–1945." },
  { term: "Kod lug‘ati", def: "Tilda yo‘q harbiy atamalar uchun kelishilgan so‘zlar ro‘yxati.", ex: "Temir baliq — suv osti kemasi." },
  { term: "Fonetik alifbo", def: "Har bir harfni bitta so‘z bilan aytish usuli.", ex: "P — pig — bi-sodih." },
  { term: "Choktav kodi", def: "Birinchi jahon urushida choktav tilida uzatilgan xabarlar.", ex: "Kamchiligi: harbiy atamalar yo‘q edi." },
  { term: "Autentifikatsiya", def: "Xabar haqiqatan da’vo qilingan manbadan kelganini tekshirish.", ex: "Saypan: navaxocha xabar — ovozli imzo." },
  { term: "Na-Dene", def: "Navaxo tili mansub bo‘lgan Shimoliy Amerika tillar oilasi.", ex: "Fe’l to‘ldiruvchining turiga qarab o‘zgaradi." },
  { term: "Chindi", def: "Navaxo e’tiqodida marosimsiz qolgan marhumning ruhi.", ex: "Kod so‘zlovchilar bu qo‘rquvni yengishgan." },
  { term: "Iyeroglif", def: "Qadimgi Misrning muqaddas, bezakli yozuvi.", ex: "Mil. av. 3000 — milodiy 394." },
  { term: "Ieratika", def: "Iyerogliflarning tez yoziladigan kundalik shakli.", ex: "Papirusdagi hisob-kitoblar." },
  { term: "Demotika", def: "Mil. av. 600-yildan ishlatilgan eng sodda «xalqona» Misr yozuvi.", ex: "Rozetta toshining o‘rta qismi." },
  { term: "Kopt tili", def: "Qadimgi Misr tilining so‘nggi bosqichi; yunon alifbosi + 6 demotik belgi.", ex: "Quyosh — «ra»." },
  { term: "Semagramma", def: "Butun so‘z yoki g‘oyani bildiruvchi rasm-belgi.", ex: "Quyosh rasmi — «quyosh»." },
  { term: "Fonogramma", def: "Tovushni bildiruvchi belgi.", ex: "Sher rasmi — «l» tovushi." },
  { term: "Kartush", def: "Fir’avn yoki malikaning ismi yozilgan oval halqa.", ex: "Ptolemey, Kleopatra, Ramzes." },
  { term: "Rozetta toshi", def: "Bir farmon uch yozuvda: iyeroglif, demotika va yunoncha.", ex: "Mil. av. 196-yil; 1799-yilda topilgan." },
  { term: "Rebus", def: "So‘zni tovushi mos rasmlar bilan yozish.", ex: "Tosh + baqa = toshbaqa; quyosh (ra) + ms + s = Ramzes." },
  { term: "Ayollik belgisi", def: "Malika va ma’budalar ismidan keyin qo‘yiladigan belgi.", ex: "Berenika va Kleopatra kartushlari oxirida." },
];

const QUESTIONS: QuizQuestion[] = [
  {
    q: "Nega shifr mashinalari Tinch okeani orollaridagi janglarga yaramasdi?",
    options: ["Ularni dushman oson buzardi", "Ular juda sekin edi: har bir harfni terish, yozish, sozlash va ochish kerak edi", "Ular faqat kemada ishlardi", "Ularni ko‘tarib bo‘lmasdi"],
    answer: 1,
    why: "Amerika mashinalari hech qachon buzilmagan, lekin jangda xabar soniyalar ichida yetib borishi kerak edi.",
  },
  {
    q: "Birinchi jahon urushidagi choktav kodining asosiy kamchiligi nima edi?",
    options: ["Nemislar choktav tilini bilardi", "Choktav tilida zamonaviy harbiy atamalar yo‘q edi", "Choktavlar radioni ishlata olmasdi", "Kod kitobi yo‘qolib qolgan"],
    answer: 1,
    why: "Aniq texnik atama noaniq ibora bilan almashtirilardi va noto‘g‘ri tushunilishi mumkin edi. Navaxolar buni maxsus lug‘at bilan hal qilishdi.",
  },
  {
    q: "Navaxo kodida «temir baliq» nimani anglatardi?",
    options: ["Esminetsni", "Suv osti kemasini", "Torpedani", "Linkorni"],
    answer: 1,
    why: "Besh-lo — temir baliq — suv osti kemasi. Kemalar baliq nomlari, samolyotlar esa qush nomlari bilan atalgan.",
  },
  {
    q: "Lug‘atda yo‘q joy nomlari qanday uzatilgan?",
    options: ["Inglizcha aytilgan", "Har bir harf inglizcha so‘z bilan aytilib, u navaxochaga o‘girilgan", "Raqamlar bilan", "Umuman uzatilmagan"],
    answer: 1,
    why: "Pacific → pig, ant, cat… → bi-sodih, wol-la-chee, moasi… Dushman inglizcha harflarni ham, so‘zlarni ham eshitmasdi.",
  },
  {
    q: "Navaxo kod so‘zlovchilari nega kod kitobidan foydalanmagan?",
    options: ["Kitob chop etishga ulgurishmagan", "Lug‘at va alifboni yod olishgan, shuning uchun dushman o‘g‘irlaydigan narsa yo‘q edi", "Ular o‘qishni bilmasdi", "Kitob taqiqlangan edi"],
    answer: 1,
    why: "Navaxo tili an’anaviy ravishda yozuvsiz bo‘lgani uchun ular rivoyat va tarixlarni yod bilishga odatlangan edi.",
  },
  {
    q: "Saypanda nega faqat navaxocha xabarga ishonishdi?",
    options: ["U balandroq eshitildi", "Uni yapon taqlidchilari soxtalashtira olmasdi", "U qisqaroq edi", "U shifrlangan emas edi"],
    answer: 1,
    why: "Inglizcha xabarni inglizchani biladigan yapon askari ham yuborishi mumkin edi. Navaxocha xabar — o‘ziga xos ovozli imzo.",
  },
  {
    q: "Rozetta toshi nega Bletchli-parkdagi kribga o‘xshatiladi?",
    options: ["U Angliyada saqlanadi", "Unda bir xil matn o‘qiladigan yunoncha va o‘qilmaydigan Misr yozuvlarida berilgan", "U qora rangda", "Uni askarlar topgan"],
    answer: 1,
    why: "Yunoncha matn — ochiq matn, demotika va iyerogliflar — shifrmatn. Ularni yonma-yon qo‘yish — kribning o‘zi.",
  },
  {
    q: "Tomas Yang nega iyerogliflarni ochishni davom ettirmadi?",
    options: ["Kasal bo‘lib qoldi", "Kirxerga ergashib, tovushli yozuv faqat chet el ismlari uchun ishlatilgan deb hisobladi", "Rozetta toshi yo‘qolib qoldi", "Shampolyon unga xalaqit berdi"],
    answer: 1,
    why: "Yang Ptolemeylar chet ellik bo‘lgani uchun ularning ismi harflab yozilgan, deb tushuntirdi va o‘z kashfiyotining ahamiyatini kamsitdi.",
  },
  {
    q: "Kartushda unlilar ko‘pincha yo‘q edi. Shampolyon bundan qanday xulosa chiqardi?",
    options: ["Kartush noto‘g‘ri ko‘chirilgan", "Kotiblar unlilarni tushirib qoldirgan, o‘quvchi ularni o‘zi qo‘shib o‘qigan", "Misr tilida unli yo‘q", "Bu boshqa til"],
    answer: 1,
    why: "a-l-?-s-e-?-t-r-? → alksentrs → Aleksandros. Bugungi «slm, qlsn?» ham xuddi shu tamoyilda.",
  },
  {
    q: "Ramzes kartushi kotiblar kopt tilida gapirganini qanday isbotladi?",
    options: ["Kartushda koptcha so‘z yozilgan edi", "Quyosh rasmi koptcha «ra» deb o‘qilgandagina mashhur fir’avn ismi chiqdi", "Kartush cherkovda topilgan", "Unda yunoncha tarjima bor edi"],
    answer: 1,
    why: "Yunoncha o‘qilsa «helios-meses» — ma’nosiz. Koptcha «ra-meses» esa Ramzes. Rebus faqat o‘z tilida ishlaydi.",
  },
];

export function Epilogue4() {
  return (
    <Section id="xotima" number="XIX" title="Xotima: bobdan saboqlar" lead="Til — eng qadimgi va eng tabiiy shifr.">
      <p>
        Bu bobda shifr mashinasi emas, inson tili asosiy qahramon bo‘ldi. Navaxolar ona tilini buzib bo‘lmaydigan kodga aylantirdi: dushman uni o‘qiy olmadi,
        soxtalashtira olmadi, hatto yozib ham ololmadi. Misr iyerogliflari esa aksincha — hech kim yashirmagan, lekin o‘n to‘rt asr davomida o‘qib bo‘lmaydigan
        «shifr»ga aylangan edi. Ularni ochish uchun krib (Rozetta toshi), bardoshli kriptoanalitik (Shampolyon) va tirik til bilan bog‘lovchi ko‘prik (kopt tili)
        kerak bo‘ldi.
      </p>

      <Lab title="Arqon tortish: sir va ochilish" hint="Shkalani surib, bu bobdagi voqealarda matnlar sir bo‘lib qolganmi yoki ochilganmi — kuzating.">
        <CipherRace events={RACE_4} />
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

      <Callout kind="life" title="bolalikdagi «maxfiy til»">
        Ko‘pchilik bolaligida do‘stlari bilan «maxfiy til» o‘ylab topgan: har bo‘g‘indan keyin qo‘shimcha bo‘g‘in qo‘shib gapirish kabi. Kattalar avvaliga
        hech narsa tushunmaydi, lekin bir necha kun eshitgach, qoidani payqab qolishadi. Navaxo kodi ham shu g‘oyaga tayangan, faqat bitta farq bor edi: uning
        ortida o‘ylab topilgan qoida emas, ming yillik tirik til turardi. Uni «payqab qolish» uchun butun bir tilni o‘rganish kerak edi.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Keyingi bobda</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Alisa va Bob ommaga chiqadi</p>
          <p className="mt-3 font-serif leading-relaxed text-slate-300">
            Shu paytgacha ko‘rgan barcha shifrlarda bitta umumiy muammo bor: yuboruvchi va qabul qiluvchi oldindan sirli <b className="text-neon">kalit</b>ni
            almashishi kerak. Enigma uchun kod kitoblari, navaxolar uchun esa oylab yod olingan lug‘at kerak edi. Kompyuterlar davrida bu «kalit taqsimlash
            muammosi» hal qilib bo‘lmaydigandek tuyulardi — toki 1970-yillarda bir guruh olimlar kalitni umuman uchrashmasdan kelishib olish yo‘lini topmaguncha.
          </p>
          <Link
            href="/bob/5"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-neon px-4 py-2 font-sans text-sm font-medium text-lab transition hover:bg-teal-200"
          >
            5-bobni o‘qish <span aria-hidden>→</span>
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary4() {
  return (
    <Section id="lugat" number="XX" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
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

export function TestSection4() {
  return (
    <Section id="test" number="XXI" title="O‘zingizni sinang" lead="O‘nta savol — navaxo kod so‘zlovchilari va Misr iyerogliflari haqida.">
      <Lab title="Test">
        <Quiz questions={QUESTIONS} perfect="Mukammal! Siz ham kod so‘zlovchi, ham misrshunos bo‘la olasiz — Shampolyon kabi hushdan ketmasangiz bo‘lgani." />
      </Lab>
    </Section>
  );
}

export function Footer4() {
  return (
    <>
      <ChapterNav
        prev={{ href: "/bob/3", label: "Oldingi bob", title: "3-bob. Maxfiylikning mexanizatsiyasi" }}
        next={{ href: "/bob/5", label: "Keyingi bob", title: "5-bob. Alisa va Bob ommaga chiqadi" }}
      />
      <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
        <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
          <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
          <p className="mt-2">
            Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i> (2001) kitobining 4-bobi — «The Language Barrier»
            asosida tayyorlangan. Bu so‘zma-so‘z tarjima emas: bob mazmuni o‘quv maqsadida o‘zbek tilida qisqartirib, o‘z so‘zlarimiz bilan qayta hikoya qilingan,
            izohlar, hayotiy misollar va interaktiv tajribalar bilan to‘ldirilgan.
          </p>
          <p className="mt-2">
            Navaxo alifbosi kitobdagi jadval asosida berilgan. Harbiy lug‘atdagi ba’zi so‘zlar ochiq e’lon qilingan navaxo kod lug‘ati bo‘yicha aniqlashtirilgan
            (masalan, qiruvchi samolyot — kolibri, kuzatuv samolyoti — boyqush). Iyerogliflar Unicode belgilari va Noto Sans Egyptian Hieroglyphs shrifti bilan
            ko‘rsatilgan. Midway hiylasi, radio xabarlar o‘yini, Rozetta toshi chizmasidagi matn qatorlari va boshqa tajribalar o‘quv maqsadida soddalashtirilgan
            yoki o‘ylab topilgan. To‘liq va aniq ma’lumot uchun kitobning asl nusxasiga murojaat qiling.
          </p>
        </div>
      </footer>
    </>
  );
}
