# Shifrlar kitobi — 1-bob (o‘zbekcha interaktiv bayon)

Saymon Singxning *The Code Book* kitobi 1-bobi («The Cipher of Mary Queen of Scots») asosida
tayyorlangan bir sahifalik Next.js veb-ilova. Matn — so‘zma-so‘z tarjima emas, balki bob mazmunining
o‘zbek tilida qayta hikoya qilingan bayoni: atamalar izohlari, hayotiy misollar va interaktiv
laboratoriyalar bilan.

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Tuzilma

- `src/app/page.tsx` — yagona sahifa (bob bo‘limlarini yig‘adi)
- `src/components/sections/` — bob matni (Part1…Part6) va bosh qism (Hero)
- `src/components/interactive/` — animatsiyali tajribalar: mum taxtacha, ko‘rinmas siyoh, skitala,
  panjara shifri, Sezar diski, to‘liq saralash, kalit so‘z, chastotalar grafigi, shifrmatnni buzish
  mashg‘uloti, nullar, kod va shifr, nomenklator, pivo bochkasi, maktub yo‘li, test va boshqalar
- `src/components/ui/` — umumiy komponentlar (Section, Lab, Callout, Term, mundarija, progress)
- `src/lib/cipher.ts` — shifrlash yordamchi funksiyalari; `src/lib/frequencies.ts` — harf chastotalari

Texnologiyalar: Next.js 16 (App Router), React 19, Tailwind CSS 4, `motion` (animatsiyalar).

`source/thecodebook.pdf` — manba kitob (ilovaga kiritilmaydi).
