export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const isLetter = (ch: string) => /^[A-Za-z]$/.test(ch);

/** Sezar siljishi. Ochiq matn kichik harfda, shifrmatn katta harfda yoziladi. */
export function caesar(text: string, shift: number, toUpper = true): string {
  const s = ((shift % 26) + 26) % 26;
  return text.replace(/[A-Za-z]/g, (ch) => {
    const i = ALPHABET.indexOf(ch.toUpperCase());
    const out = ALPHABET[(i + s) % 26];
    return toUpper ? out : out.toLowerCase();
  });
}

/** Kalit so‘zdan shifr alifbosini yasaydi: takrorlar olib tashlanadi, qolgan harflar tartib bilan qo‘shiladi. */
export function keywordAlphabet(keyword: string): string {
  const seen = new Set<string>();
  let out = "";
  for (const ch of keyword.toUpperCase()) {
    if (ALPHABET.includes(ch) && !seen.has(ch)) {
      seen.add(ch);
      out += ch;
    }
  }
  for (const ch of ALPHABET) {
    if (!seen.has(ch)) out += ch;
  }
  return out;
}

/** Ochiq matnni shifr alifbosi bo‘yicha almashtiradi. */
export function substitute(text: string, cipherAlphabet: string): string {
  return text.replace(/[A-Za-z]/g, (ch) => {
    const i = ALPHABET.indexOf(ch.toUpperCase());
    return cipherAlphabet[i];
  });
}

/** Shifrmatnni ochish: shifr alifbosining teskarisi. */
export function unsubstitute(text: string, cipherAlphabet: string): string {
  return text.replace(/[A-Za-z]/g, (ch) => {
    const i = cipherAlphabet.indexOf(ch.toUpperCase());
    return i >= 0 ? ALPHABET[i].toLowerCase() : ch;
  });
}

export function letterCounts(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ch of ALPHABET) counts[ch] = 0;
  for (const ch of text.toUpperCase()) {
    if (ch in counts) counts[ch] += 1;
  }
  return counts;
}

export function onlyLetters(text: string): string {
  return text.toUpperCase().replace(/[^A-Z]/g, "");
}

export function factorial(n: number): bigint {
  let r = BigInt(1);
  for (let i = 2; i <= n; i++) r *= BigInt(i);
  return r;
}

/** 1 234 567 ko‘rinishida guruhlash. */
export function groupDigits(value: bigint | number | string): string {
  const s = typeof value === "string" ? value : value.toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const SUP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "-": "⁻",
};

/** Katta sonlarni 4,0 × 10²⁶ ko‘rinishida chiqaradi. */
export function sci(x: number, digits = 1): string {
  if (!isFinite(x)) return "∞";
  if (Math.abs(x) < 1e6) {
    return groupDigits(Math.round(x));
  }
  const exp = Math.floor(Math.log10(Math.abs(x)));
  const mant = x / Math.pow(10, exp);
  const sup = String(exp)
    .split("")
    .map((c) => SUP[c] ?? c)
    .join("");
  return `${mant.toFixed(digits).replace(".", ",")} × 10${sup}`;
}

/** Soniyalarni odam tushunadigan vaqtga aylantiradi. */
export function humanDuration(seconds: number): string {
  const YEAR = 365.25 * 24 * 3600;
  if (seconds < 1) return "bir soniyadan kam";
  if (seconds < 60) return `${Math.round(seconds)} soniya`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} daqiqa`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1).replace(".", ",")} soat`;
  if (seconds < YEAR) return `${Math.round(seconds / 86400)} kun`;
  return `${sci(seconds / YEAR)} yil`;
}

/** Takrorlanadigan tasodifiy sonlar (server va brauzerda bir xil natija). */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const UNIVERSE_AGE_YEARS = 1.38e10;

/** Kalit so‘zning faqat lotin harflari (katta). */
export const keyLetters = (key: string) => key.toUpperCase().replace(/[^A-Z]/g, "");

/**
 * Vijener shifri. Kalit faqat harflar ustida aylanadi (bo‘sh joy va belgilar o‘zgarmaydi).
 * Shifrlashda natija KATTA harflarda, ochishda kichik harflarda qaytadi.
 */
export function vigenere(text: string, key: string, decrypt = false): string {
  const k = keyLetters(key);
  if (!k) return decrypt ? text.toLowerCase() : text.toUpperCase();
  let j = 0;
  return text.replace(/[A-Za-z]/g, (ch) => {
    const p = ALPHABET.indexOf(ch.toUpperCase());
    const s = ALPHABET.indexOf(k[j++ % k.length]);
    const out = ALPHABET[(p + (decrypt ? 26 - s : s)) % 26];
    return decrypt ? out.toLowerCase() : out;
  });
}

/** Faqat harflardan iborat satrni Vijener bilan shifrlash (KATTA harflar). */
export function vigenereLetters(letters: string, key: string): string {
  const k = keyLetters(key);
  let out = "";
  for (let i = 0; i < letters.length; i++) {
    out += ALPHABET[(ALPHABET.indexOf(letters[i]) + ALPHABET.indexOf(k[i % k.length])) % 26];
  }
  return out;
}

/** Halqa bo‘yicha siljitish: shift(«A», 3) = «D». */
export const shiftLetter = (ch: string, s: number) =>
  ALPHABET[(((ALPHABET.indexOf(ch.toUpperCase()) + s) % 26) + 26) % 26];

/** Morze alifbosi (lotin harflari va raqamlar). */
export const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
  J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....",
  "6": "-....", "7": "--...", "8": "---..", "9": "----.",
};

/** Ikki son uchun EKUB. */
export function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}
