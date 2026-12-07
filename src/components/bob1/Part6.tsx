import Link from "next/link";
import { Quiz } from "@/components/interactive/Quiz";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const LESSONS = [
  { t: "Yashirishning o‘zi yetarli emas", d: "Steganografiya topilgan zahoti barcha sir ochiladi. Shuning uchun xabarning ma’nosini ham himoya qilish kerak." },
  { t: "Algoritmni emas, kalitni sir tuting", d: "Kerkxofs tamoyili: dushman usulni bilishi mumkin, xavfsizlik faqat kalitga tayanishi lozim." },
  { t: "Kalitlar ko‘pligi — hali kafolat emas", d: "4 × 10²⁶ ta kalit to‘liq saralashdan himoya qiladi, lekin chastotalar tahlili oldida ojiz." },
  { t: "Til o‘z izini qoldiradi", d: "Har bir harfning «xarakteri» niqob ostida ham saqlanadi — kriptoanalitik aynan shundan foydalanadi." },
  { t: "Kuchsiz shifr — xavfli ishonch", d: "Meri shifrga ishongani uchun rejani ochiq-oydin yozdi. Shifr bo‘lmaganida, u ehtiyotkorroq bo‘lardi." },
  { t: "Eng zaif bo‘g‘in — inson", d: "Eng zo‘r shifr ham sotqin choparni yenga olmaydi. Gifford — XVI asrning «fishing» hujumi edi." },
];

const GLOSSARY: { term: string; def: string; ex: string }[] = [
  { term: "Steganografiya", def: "Xabarning borligini yashirish.", ex: "Mum ostidagi yozuv, ko‘rinmas siyoh, banknotdagi suv belgisi." },
  { term: "Kriptografiya", def: "Xabarning ma’nosini yashirish.", ex: "Messenjerdagi shifrlangan yozishma." },
  { term: "Kriptoanaliz", def: "Kalitni bilmasdan shifrni ochish ilmi.", ex: "Al-Kindiy va Felippesning ishi." },
  { term: "Ochiq matn", def: "Shifrlashdan oldingi asl xabar (kichik harflarda).", ex: "keldim, ko‘rdim, yengdim" },
  { term: "Shifrmatn", def: "Shifrlangan xabar (KATTA harflarda).", ex: "NHOGLP, NR‘UGLP, BHQJGLP" },
  { term: "Transpozitsiya", def: "Harflarning o‘rnini almashtirish.", ex: "Panjara shifri, skitala, anagramma." },
  { term: "Almashtirish", def: "Harflarni boshqa harf yoki belgiga almashtirish.", ex: "Sezar shifri, juft harflar shifri." },
  { term: "Monoalifboli shifr", def: "Butun xabar uchun bitta shifr alifbosi ishlatiladigan almashtirish.", ex: "Kalit so‘zli shifr." },
  { term: "Algoritm", def: "Umumiy shifrlash usuli — «retsept».", ex: "«Har bir harfni n qadam sur»." },
  { term: "Kalit", def: "Aniq shifrlashni belgilovchi sir.", ex: "Sezar shifrida siljish soni (masalan, 3)." },
  { term: "Kerkxofs tamoyili", def: "Xavfsizlik faqat kalitning sirligiga tayanishi kerak.", ex: "Qulf mexanizmi ochiq, kalit — sizda." },
  { term: "To‘liq saralash", def: "Barcha kalitlarni birma-bir sinash (brute-force).", ex: "Velosiped qulfining 1000 kombinatsiyasini aylantirish." },
  { term: "Kalit so‘z", def: "Shifr alifbosini yasash uchun yodlanadigan so‘z.", ex: "SAMARQAND → SAMRQND…" },
  { term: "Chastotalar tahlili", def: "Belgilarning uchrash tezligi bo‘yicha shifrni ochish.", ex: "Eng ko‘p uchragan belgi — ehtimol «a»." },
  { term: "Null", def: "Hech narsani anglatmaydigan chalg‘ituvchi belgi.", ex: "Sonli shifrdagi «bo‘sh» sonlar." },
  { term: "Kod", def: "So‘z yoki iborani boshqa belgi bilan almashtirish.", ex: "«hujum» = Ψ, «ertaga» = 12." },
  { term: "Shifr", def: "Harfni boshqa harf yoki belgi bilan almashtirish.", ex: "a → D, b → E …" },
  { term: "Nomenklator", def: "Shifr alifbosi + kod so‘zlar ro‘yxati (+ nullar).", ex: "Meri va Babington ishlatgan tizim." },
];

export function Epilogue() {
  return (
    <Section id="xotima" number="X" title="Xotima: bobdan saboqlar" lead="Bir qirolichaning fojiasi — kriptografiyaning abadiy darsi.">
      <p>
        Merining qatli monoalifboli almashtirish shifrining zaifligini butun Yevropaga ko‘rsatdi. Shifr
        yaratuvchilar va shifr buzuvchilar o‘rtasidagi poygada endi buzuvchilar oldinga chiqqan edi:
        shifrlangan xat yuborgan har kim mohir dushman uni o‘qib qo‘yishi mumkinligini hisobga olishi kerak
        edi.
      </p>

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

      <Callout kind="life" title="bugungi Giffordlar">
        Bugun ham eng ko‘p buziladigan narsa — shifrning o‘zi emas, inson: soxta havolalar, «bankdan
        qo‘ng‘iroq qilyapmiz» degan firibgarlar, hammaga aytib qo‘yilgan parollar. Eng mustahkam shifr ham kodni
        o‘z qo‘li bilan begonaga berib qo‘ygan odamni himoya qila olmaydi.
      </Callout>

      <Reveal>
        <div className="my-12 rounded-2xl bg-lab p-8 text-slate-200">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/80 uppercase">Keyingi bobda</p>
          <p className="mt-3 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">
            Shifr yaratuvchilarning javobi
          </p>
          <p className="mt-3 font-serif leading-relaxed text-slate-300">
            Endi navbat kriptograflarga: ular chastotalar tahlilini aldaydigan yangi shifr o‘ylab topishlari
            kerak. G‘oya oddiy — bitta emas, <b className="text-neon">bir nechta shifr alifbosini</b>{" "}
            navbatma-navbat ishlatish. Bu yo‘l Vijener shifriga olib boradi — uni uzoq vaqt «ochib bo‘lmaydigan
            shifr» deb atashgan…
          </p>
          <Link
            href="/bob/2"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-neon px-5 py-2.5 font-sans text-sm font-medium text-lab transition hover:bg-teal-200"
          >
            2-bobni o‘qish →
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}

export function Glossary() {
  return (
    <Section id="lugat" number="XI" title="Atamalar lug‘ati" lead="Bobdagi asosiy tushunchalar — qisqa ta’rif va misol bilan.">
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

export function TestSection() {
  return (
    <Section id="test" number="XII" title="O‘zingizni sinang" lead="Yetti savol — bobni qanchalik yaxshi o‘zlashtirdingiz?">
      <Lab title="Test">
        <Quiz />
      </Lab>
    </Section>
  );
}

export function Footer() {
  return (
    <>
    <ChapterNav next={{ href: "/bob/2", label: "Keyingi bob", title: "2-bob. Noma’lum shifr buzuvchi" }} />
    <footer className="mt-16 border-t border-ink/10 bg-paper-2/50 font-sans">
      <div className="mx-auto max-w-3xl px-6 py-12 text-sm leading-relaxed text-ink-soft">
        <p className="font-display text-lg font-bold text-ink">Manba haqida</p>
        <p className="mt-2">
          Ushbu sahifa Saymon Singxning <i>The Code Book: How to Make It, Break It, Hack It, Crack It</i>{" "}
          (2001) kitobining 1-bobi — «The Cipher of Mary Queen of Scots» asosida tayyorlangan. Bu so‘zma-so‘z
          tarjima emas: bob mazmuni o‘quv maqsadida o‘zbek tilida qisqartirib, o‘z so‘zlarimiz bilan qayta
          hikoya qilingan, izohlar, hayotiy misollar va interaktiv tajribalar bilan to‘ldirilgan.
        </p>
        <p className="mt-2">
          Amaliy mashg‘ulotdagi shifrmatn, misollar, nomenklator belgilari va barcha interaktiv tajribalar
          ushbu sahifa uchun maxsus yaratilgan. To‘liq va aniq ma’lumot uchun kitobning asl nusxasiga murojaat
          qiling.
        </p>
      </div>
    </footer>
    </>
  );
}
