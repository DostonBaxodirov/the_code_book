/**
 * 2-bob uchun ma’lumotlar.
 * Kasiski mashg‘uloti matni ushbu sahifa uchun yozilgan. Mustaqillik deklaratsiyasi (1776) va
 * Beyl shifrlari (1885-yilgi risola) — jamoat mulki; Beyl varaqlaridan faqat boshlang‘ich qismi olingan.
 */

export const KASISKI_PLAIN =
  "Telegraf paydo bo‘lgach, xabarlar shaharlar orasida bir necha daqiqada uchadigan bo‘ldi. Ammo har bir xabarni yo‘lda telegrafchi o‘qib chiqardi. Shuning uchun savdogarlar va diplomatlar o‘z xabarlarini shifrlay boshladilar. Ular uchun eng ishonchli shifr Vijener shifri edi. Uni ochib bo‘lmaydi, deb hisoblashardi. Lekin Bebbij shifrmatndan takrorlanuvchi harflar zanjirini qidirdi. Har bir takror orasidagi masofani sanab chiqdi va bu masofalarning umumiy bo‘luvchisini topdi. Shu son kalitning uzunligi edi. Endi shifrmatnni ustunlarga bo‘lish va har bir ustunni chastotalar tahlili bilan ochish qoldi.";
export const KASISKI_KEY = "NODIRA";

/** Deklaratsiyaning dastlabki 307 so‘zi (Beyl raqamlashi: chiziqcha bilan yozilgan so‘z ikki so‘z sanaladi). */
export const DECLARATION =
  "When, in the course of human events, it becomes necessary for one people to dissolve the political bands which have connected them with another, and to assume among the powers of the earth, the separate and equal station to which the laws of nature and of nature’s God entitle them, a decent respect to the opinions of mankind requires that they should declare the causes which impel them to the separation. We hold these truths to be self evident, that all men are created equal, that they are endowed by their Creator with certain inalienable rights, that among these are life, liberty and the pursuit of happiness; That to secure these rights, governments are instituted among men, deriving their just powers from the consent of the governed; That whenever any form of government becomes destructive of these ends, it is the right of the people to alter or to abolish it, and to institute a new government, laying its foundation on such principles and organizing its powers in such form, as to them shall seem most likely to effect their safety and happiness. Prudence, indeed, will dictate that governments long established should not be changed for light and transient causes; and accordingly all experience hath shewn, that mankind are more disposed to suffer, while evils are sufferable, than to right themselves by abolishing the forms to which they are accustomed. But when a long train of abuses and usurpations, pursuing invariably the same object evinces a design to reduce them under absolute despotism, it is their right, it is their duty, to throw off such government, and to provide new Guards for their future security. Such has been the patient sufferance of these Colonies; and such is now the necessity which constrains them to alter their former systems of government. The history of the present King of";

/** 2-Beyl shifrining dastlabki sonlari. */
export const BEALE_2_START = [115, 73, 24, 807, 37, 52, 49, 17, 31, 62, 647, 22, 7, 15, 140, 47, 29, 107, 79, 84, 56];
/** Deklaratsiyaning 307-so‘zidan keyingi sonlar uchun risolada ochilgan harflar. */
export const BEALE_2_BEYOND: Record<number, string> = { 807: "v", 647: "i" };

export const BEALE_SHEETS: { n: number; title: string; total: string; solved: boolean; nums: number[] }[] = [
  { n: 1, title: "Xazina qayerda", total: "≈ 520", solved: false, nums: [
      71, 194, 38, 1701, 89, 76, 11, 83, 1629, 48, 94, 63, 132, 16, 111, 95, 84, 341, 975, 14, 40,
      64, 27, 81, 139, 213, 63, 90, 1120, 8, 15, 3, 126, 2018, 40, 74, 758, 485, 604, 230, 436, 664,
      582, 150, 251, 284, 308, 231, 124, 211, 486, 225, 401, 370, 11, 101, 305, 139, 189, 17, 33, 88,
      208, 193, 145, 1, 94, 73, 416, 918, 263, 28, 500, 538, 356, 117, 136, 219, 27, 176, 130, 10,
      460, 25, 485, 18, 436, 65, 84, 200, 283, 118, 320, 138, 36, 416,
    ] },
  { n: 2, title: "Xazinada nima bor", total: "≈ 760", solved: true, nums: [
      115, 73, 24, 807, 37, 52, 49, 17, 31, 62, 647, 22, 7, 15, 140, 47, 29, 107, 79, 84, 56, 239,
      10, 26, 811, 5, 196, 308, 85, 52, 160, 136, 59, 211, 36, 9, 46, 316, 554, 122, 106, 95, 53, 58,
      2, 42, 7, 35, 122, 53, 31, 82, 77, 250, 196, 56, 96, 118, 71, 140, 287, 28, 353, 37, 1005, 65,
      147, 807, 24, 3, 8, 12, 47, 43, 59, 807, 45, 316, 101, 41, 78, 154, 1005, 122, 138, 191, 16,
      77, 49, 102, 57, 72, 34, 73, 85, 35,
    ] },
  { n: 3, title: "Merosxo‘rlar ro‘yxati", total: "≈ 620", solved: false, nums: [
      317, 8, 92, 73, 112, 89, 67, 318, 28, 96, 107, 41, 631, 78, 146, 397, 118, 98, 114, 246, 348,
      116, 74, 88, 12, 65, 32, 14, 81, 19, 76, 121, 216, 85, 33, 66, 15, 108, 68, 77, 43, 24, 122,
      96, 117, 36, 211, 301, 15, 44, 11, 46, 89, 18, 136, 68, 317, 28, 90, 82, 304, 71, 43, 221, 198,
      176, 310, 319, 81, 99, 264, 380, 56, 37, 319, 2, 44, 53, 28, 44, 75, 98, 102, 37, 85, 107, 117,
      64, 88, 136, 48, 154, 99, 175, 89, 315,
    ] },
];
