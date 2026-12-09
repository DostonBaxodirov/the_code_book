# Shifrlar kitobi — o‘zbekcha interaktiv bayon

Saymon Singxning *The Code Book* kitobi asosida tayyorlangan Next.js veb-ilova. Har bir bob — alohida sahifa.
Matn so‘zma-so‘z tarjima emas, balki bob mazmunining o‘zbek tilida qayta hikoya qilingan bayoni: atamalar
izohlari, hayotiy misollar va interaktiv laboratoriyalar bilan.

| Sahifa   | Bob                                                                 |
| -------- | ------------------------------------------------------------------- |
| `/`      | Muqova va boblar ro‘yxati                                           |
| `/bob/1` | 1-bob. Shotlandiya qirolichasi Meri shifri («The Cipher of Mary Queen of Scots») |
| `/bob/2` | 2-bob. Noma’lum shifr buzuvchi («The Anonymous Codebreaker»)        |
| `/bob/3` | 3-bob. Maxfiylikning mexanizatsiyasi («The Mechanization of Secrecy») |
| `/bob/4` | 4-bob. Til to‘sig‘i («The Language Barrier»)                        |
| `/bob/5` | 5-bob. Alisa va Bob ommaga chiqadi («Alice and Bob Go Public»)      |

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Tuzilma

- `src/app/page.tsx` — bosh sahifa; `src/app/bob/1` … `src/app/bob/5` — bob sahifalari
- `src/components/bob1/` … `src/components/bob5/` — boblar matni (Part1…) va bosh qismi (Hero)
- `src/components/interactive/` — animatsiyali tajribalar:
  - 1-bob: mum taxtacha, ko‘rinmas siyoh, skitala, panjara shifri, Sezar diski, to‘liq saralash, kalit so‘z,
    chastotalar grafigi, shifrmatnni buzish mashg‘uloti, nullar, nomenklator, pivo bochkasi, maktub yo‘li…
  - 2-bob: Alberti alifbolari, Vijener kvadrati, chastotalarning tekislanishi, telegraf (Morze), farqlar mashinasi,
    takrorlar, Kasiski testi, ustunlarni ochish, gazeta e’lonlari, teshikchali shifr, odamchalar shifri,
    Beyl voqeasi, kitob shifri, deklaratsiya bilan ochish, uslub tahlili…
  - 3-bob: sim va radio, Tsimmerman telegrammasi, bo‘sh otkritka, Alberti diski, aylanuvchi skrembler, rotorlar
    spidometri, uch rotor va reflektor, to‘liq Enigma simulyatori, kalitlar kalkulyatori, kun/xabar kaliti,
    Reyevski zanjirlari, bombalar qidiruvi, beshtadan uchta rotor, cillylar, krib, Ultra dilemmasi…
  - 4-bob: Midway hiylasi («AF qayerda?»), navaxo harbiy lug‘ati, navaxo alifbosi, chastotalar va qo‘shimcha so‘zlar,
    mashina bilan tezlik poygasi, «do‘stmi yoki dushman?», bir so‘zda butun gap, Misr yozuvlari umri,
    rasmli va tovushli o‘qish, Rozetta toshi, Yangning jadvali, Shampolyon kartushlari, Ramzes va rebuslar…
  - 5-bob: Colossus hisoblagichi (Lorenz g‘ildiragini topish), ASCII va XOR, kuryerlar tarmog‘i, ikki qulfli quti,
    ochiq qulf (pochta qutisi), bir tomonlama funksiyalar saralashi, soat arifmetikasi, «issiq-sovuq» darajalar
    (453^x mod 21997), ko‘paytuvchilarga ajratish poygasi, o‘yinchoq RSA, RSA-129 tarixi, shovqinli kanal (Ellis),
    bo‘yoq almashish (Diffi–Hellman), GCHQ va ochiq dunyo — ikki yo‘lak…
- `src/components/ui/` — umumiy komponentlar (ChapterHero, Section, Lab, Callout, Term, mundarija, progress, ChapterNav);
  `ChapterHero` uchib yuruvchi belgilarni `glyphs` orqali almashtirishga imkon beradi
- `src/lib/cipher.ts` — shifrlash yordamchi funksiyalari (Sezar, Vijener, Morze…);
  `src/lib/frequencies.ts` — harf chastotalari; `src/lib/ch2data.ts` — 2-bob ma’lumotlari; `src/lib/toc.ts` — mundarijalar;
  `src/lib/enigma.ts` — «Enigma I» modeli (I–V rotorlar, «B» reflektori, plata, Reyevski zanjirlari);
  `src/lib/navajo.ts` — navaxo alifbosi va lug‘ati; `src/lib/hieroglyphs.ts` — iyerogliflar va kartushlar
  (4-bob sahifasida Noto Sans Egyptian Hieroglyphs shrifti yuklanadi: `src/components/bob4/font.ts`);
  `src/lib/rsa.ts` — modul arifmetikasi, darajaga ko‘tarish, teskari element (Evklid), tub sonlar va RSA yordamchilari

Texnologiyalar: Next.js 16 (App Router), React 19, Tailwind CSS 4, `motion` (animatsiyalar).

`source/thecodebook.pdf` — manba kitob (repozitoriyga va ilovaga kiritilmaydi).
