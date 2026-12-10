import Link from "next/link";
import { ScrambleText } from "@/components/interactive/ScrambleText";
import { ResumeReading } from "@/components/ui/ResumeReading";
import { ALPHABET } from "@/lib/cipher";

const CHAPTERS = [
  {
    n: "1",
    href: "/bob/1",
    title: "Shotlandiya qirolichasi Meri shifri",
    blurb:
      "Steganografiya, Sezar shifri, kalit so‘z va al-Kindiyning chastotalar tahlili. Bir qirolichaning hayoti shifrning mustahkamligiga bog‘liq bo‘lib qoldi.",
    tags: ["Mum taxtacha", "Sezar diski", "Chastotalar tahlili", "Nomenklator"],
    era: "mil. av. V asr — 1587",
  },
  {
    n: "2",
    href: "/bob/2",
    title: "Noma’lum shifr buzuvchi",
    blurb:
      "Alberti va Vijenerning «ochib bo‘lmaydigan» shifri, Charlz Bebbijning yashirin g‘alabasi, gazetadagi shifrlangan sevgi maktublari va hanuz topilmagan Beyl xazinasi.",
    tags: ["Vijener kvadrati", "Kasiski testi", "Telegraf", "Kitob shifri"],
    era: "1460 — 1885",
  },
  {
    n: "3",
    href: "/bob/3",
    title: "Maxfiylikning mexanizatsiyasi",
    blurb:
      "Radio va Tsimmerman telegrammasi, «Enigma» shifrlash mashinasi, Reyevskining zanjirlari, Bletchli-park va Alan Tyuringning bombalari.",
    tags: ["Enigma simulyatori", "Reyevski zanjirlari", "Bomba", "Krib"],
    era: "1894 — 1945",
  },
  {
    n: "4",
    href: "/bob/4",
    title: "Til to‘sig‘i",
    blurb:
      "Navaxo «kod so‘zlovchilari» va hech qachon buzilmagan kod, Rozetta toshi, Tomas Yang va Shampolyon Misr iyerogliflarini qanday ochgani.",
    tags: ["Navaxo kodi", "Rozetta toshi", "Kartushlar", "Rebus"],
    era: "mil. av. 3000 — 1945",
  },
  {
    n: "5",
    href: "/bob/5",
    title: "Alisa va Bob ommaga chiqadi",
    blurb:
      "Colossus va kompyuter shifrlari, kalit taqsimlash muammosi, Diffi va Hellmanning asimmetrik kaliti, RSA va GCHQ da o‘nlab yillar yashirilgan kashfiyot.",
    tags: ["Colossus", "Kalit taqsimlash", "Ochiq kalit", "RSA"],
    era: "1943 — 1997",
  },
  {
    n: "6",
    href: "/bob/6",
    title: "Ancha yaxshi maxfiylik",
    blurb:
      "Fil Zimmermann va PGP, kuchli shifr atrofidagi siyosiy bahs, Echelon va kalit omonati, kvant kriptografiya — va kitobdan keyingi postkvant davri.",
    tags: ["PGP", "Kalit omonati", "Kvant kalit", "Postkvant"],
    era: "1991 — bugun",
  },
];

/** Kitobning bosh sahifasi: muqova va boblar ro‘yxati. */
export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-lab text-paper">
      {/* aylanuvchi alifbo halqalari */}
      <div aria-hidden className="pointer-events-none absolute top-[-12rem] left-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 opacity-[0.12]">
        {[0, 1].map((ring) => (
          <div
            key={ring}
            className="absolute inset-0 animate-[spin_120s_linear_infinite]"
            style={{ inset: ring * 70, animationDirection: ring ? "reverse" : "normal" }}
          >
            {ALPHABET.split("").map((ch, i) => (
              <span
                key={ch}
                className={`absolute top-1/2 left-1/2 font-mono text-2xl ${ring ? "text-amber" : "text-neon"}`}
                style={{
                  transform: `rotate(${(i * 360) / 26}deg) translateY(-${ring ? 16 : 21}rem) rotate(0deg)`,
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(16,19,26,0.6)_45%,#10131a_80%)]" />

      <main className="mx-auto max-w-5xl px-6 pt-28 pb-20">
        <p className="text-center font-mono text-xs tracking-[0.35em] text-neon/80 uppercase">Saymon Singx · «The Code Book» asosida</p>
        <h1 className="mt-6 text-center font-display text-5xl leading-[1.05] font-bold sm:text-7xl">
          <ScrambleText text="SHIFRLAR KITOBI" className="tracking-wide" />
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-center font-serif text-lg leading-relaxed text-slate-300">
          Shifrlar tarixi — o‘zbek tilida, hayotiy misollar va qo‘l bilan sinab ko‘rsa bo‘ladigan interaktiv tajribalar
          bilan. Har bir bob — alohida sahifa.
        </p>

        <ResumeReading chapters={CHAPTERS.map(({ n, title }) => ({ n, title }))} />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {CHAPTERS.map((c) => (
            <Link
              key={c.n}
              href={c.href}
              className="group relative overflow-hidden rounded-2xl border border-lab-3 bg-lab-2/80 p-7 backdrop-blur transition hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_20px_60px_-25px_rgba(94,234,212,0.35)]"
            >
              <span className="pointer-events-none absolute -top-6 -right-2 font-display text-[9rem] leading-none font-bold text-white/[0.04] transition group-hover:text-neon/10">
                {c.n}
              </span>
              <p className="font-mono text-xs tracking-[0.25em] text-amber uppercase">
                {c.n}-bob · {c.era}
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-white">{c.title}</h2>
              <p className="mt-3 font-serif leading-relaxed text-slate-300">{c.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full border border-lab-3 px-3 py-1 font-sans text-xs text-slate-400">
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm font-medium text-neon">
                O‘qishni boshlash
                <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mx-auto mt-16 max-w-2xl text-center font-sans text-xs leading-relaxed text-slate-500">
          Diqqat: bu sayt kitobning so‘zma-so‘z tarjimasi emas. Boblar mazmuni o‘quv maqsadida o‘z so‘zlarimiz bilan qayta
          hikoya qilingan, izohlar va tajribalar bilan boyitilgan o‘zbekcha bayon. To‘liq ma’lumot uchun kitobning asl
          nusxasiga murojaat qiling.
        </p>
      </main>
    </div>
  );
}
