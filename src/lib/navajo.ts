/** Navaxo kod so‘zlovchilarining fonetik alifbosi (kitobdagi 8-jadval asosida). */
export type NavajoLetter = { letter: string; en: string; uz: string; code: string };

export const NAVAJO_ALPHABET: readonly NavajoLetter[] = [
  { letter: "A", en: "Ant", uz: "chumoli", code: "Wol-la-chee" },
  { letter: "B", en: "Bear", uz: "ayiq", code: "Shush" },
  { letter: "C", en: "Cat", uz: "mushuk", code: "Moasi" },
  { letter: "D", en: "Deer", uz: "bug‘u", code: "Be" },
  { letter: "E", en: "Elk", uz: "los", code: "Dzeh" },
  { letter: "F", en: "Fox", uz: "tulki", code: "Ma-e" },
  { letter: "G", en: "Goat", uz: "echki", code: "Klizzie" },
  { letter: "H", en: "Horse", uz: "ot", code: "Lin" },
  { letter: "I", en: "Ice", uz: "muz", code: "Tkin" },
  { letter: "J", en: "Jackass", uz: "eshak", code: "Tkele-cho-gi" },
  { letter: "K", en: "Kid", uz: "uloq", code: "Klizzie-yazzi" },
  { letter: "L", en: "Lamb", uz: "qo‘zichoq", code: "Dibeh-yazzi" },
  { letter: "M", en: "Mouse", uz: "sichqon", code: "Na-as-tso-si" },
  { letter: "N", en: "Nut", uz: "yong‘oq", code: "Nesh-chee" },
  { letter: "O", en: "Owl", uz: "boyqush", code: "Ne-as-jah" },
  { letter: "P", en: "Pig", uz: "cho‘chqa", code: "Bi-sodih" },
  { letter: "Q", en: "Quiver", uz: "o‘qdon", code: "Ca-yeilth" },
  { letter: "R", en: "Rabbit", uz: "quyon", code: "Gah" },
  { letter: "S", en: "Sheep", uz: "qo‘y", code: "Dibeh" },
  { letter: "T", en: "Turkey", uz: "kurka", code: "Than-zie" },
  { letter: "U", en: "Ute", uz: "yuta qabilasi", code: "No-da-ih" },
  { letter: "V", en: "Victor", uz: "Viktor (ism)", code: "A-keh-di-glini" },
  { letter: "W", en: "Weasel", uz: "latcha", code: "Gloe-ih" },
  { letter: "X", en: "Cross", uz: "xoch", code: "Al-an-as-dzoh" },
  { letter: "Y", en: "Yucca", uz: "yukka o‘simligi", code: "Tsah-as-zih" },
  { letter: "Z", en: "Zinc", uz: "rux", code: "Besh-do-gliz" },
];

export const NAVAJO_BY_LETTER: Readonly<Record<string, NavajoLetter>> = Object.fromEntries(NAVAJO_ALPHABET.map((l) => [l.letter, l]));

/** Matnni navaxo alifbosi uchun tozalash: o‘zbekcha o‘/g‘ ham oddiy O/G bo‘ladi. */
export function navajoLetters(text: string): string[] {
  return text
    .toUpperCase()
    .replace(/[‘’ʻʼ'`]/g, "")
    .split("")
    .filter((c) => NAVAJO_BY_LETTER[c] !== undefined);
}

/** Harbiy lug‘at: tabiatdagi narsa → harbiy ma’no. code faqat kitobda yoki alifboda uchraganlarida. */
export type LexEntry = { id: string; icon: string; nature: string; military: string; code?: string };

export const NAVAJO_LEXICON: readonly LexEntry[] = [
  { id: "kolibri", icon: "🐦", nature: "kolibri", military: "qiruvchi samolyot", code: "Da-he-tih-hi" },
  { id: "boyqush", icon: "🦉", nature: "boyqush", military: "kuzatuv samolyoti", code: "Ne-as-jah" },
  { id: "burgut", icon: "🦅", nature: "burgut", military: "transport samolyoti" },
  { id: "kalxat", icon: "🪶", nature: "kalxat", military: "bombardimonchi samolyot" },
  { id: "temir-baliq", icon: "🐟", nature: "temir baliq", military: "suv osti kemasi", code: "Besh-lo" },
  { id: "kit", icon: "🐋", nature: "kit", military: "jangovar kema (linkor)" },
  { id: "akula", icon: "🦈", nature: "akula", military: "esminets" },
  { id: "qurbaqa", icon: "🐸", nature: "qurbaqa", military: "amfibiya mashinasi", code: "Chal" },
  { id: "toshbaqa", icon: "🐢", nature: "toshbaqa", military: "tank" },
  { id: "tuxum", icon: "🥚", nature: "tuxumlar", military: "bombalar" },
  { id: "kartoshka", icon: "🥔", nature: "kartoshkalar", military: "granatalar" },
  { id: "temir-qalpoq", icon: "⛑️", nature: "temir qalpoq", military: "Germaniya" },
  { id: "urush-boshligi", icon: "🏹", nature: "urush boshlig‘i", military: "qo‘mondon" },
  { id: "loy-urugi", icon: "🟫", nature: "loy urug‘i", military: "vzvod" },
  { id: "gor-uy", icon: "🕳️", nature: "g‘or uylar", military: "istehkomlar" },
  { id: "chokkalagan-tup", icon: "💥", nature: "cho‘kkalab o‘tirgan to‘p", military: "minomyot" },
];
