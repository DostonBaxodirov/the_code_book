/** Kartush mashqlari uchun Misr iyerogliflari (Unicode, Gardiner ro‘yxati). */
export type SignId =
  | "stool"
  | "bread"
  | "lasso"
  | "lion"
  | "m"
  | "reeds"
  | "cloth"
  | "hill"
  | "reed"
  | "vulture"
  | "hand"
  | "mouth"
  | "egg"
  | "leg"
  | "water"
  | "basket"
  | "bolt"
  | "sun"
  | "ms";

export type Sign = { g: string; gardiner: string; pic: string; sound: string };

export const SIGNS: Readonly<Record<SignId, Sign>> = {
  stool: { g: "𓊪", gardiner: "Q3", pic: "o‘rindiq", sound: "p" },
  bread: { g: "𓏏", gardiner: "X1", pic: "non bo‘lagi", sound: "t" },
  lasso: { g: "𓍯", gardiner: "V4", pic: "arqon halqa", sound: "o" },
  lion: { g: "𓃭", gardiner: "E23", pic: "yotgan sher", sound: "l" },
  m: { g: "𓐝", gardiner: "Aa15", pic: "yassi buyum", sound: "m" },
  reeds: { g: "𓇌", gardiner: "M17a", pic: "qo‘sh qamish", sound: "e" },
  cloth: { g: "𓋴", gardiner: "S29", pic: "buklangan mato", sound: "s" },
  hill: { g: "𓈎", gardiner: "N29", pic: "qumtepa", sound: "k" },
  reed: { g: "𓇋", gardiner: "M17", pic: "qamish bargi", sound: "e" },
  vulture: { g: "𓄿", gardiner: "G1", pic: "tasqara qushi", sound: "a" },
  hand: { g: "𓂧", gardiner: "D46", pic: "kaft", sound: "t" },
  mouth: { g: "𓂋", gardiner: "D21", pic: "og‘iz", sound: "r" },
  egg: { g: "𓆇", gardiner: "H8", pic: "tuxum", sound: "♀" },
  leg: { g: "𓃀", gardiner: "D58", pic: "oyoq", sound: "b" },
  water: { g: "𓈖", gardiner: "N35", pic: "suv to‘lqini", sound: "n" },
  basket: { g: "𓎡", gardiner: "V31", pic: "savatcha", sound: "k" },
  bolt: { g: "𓊃", gardiner: "O34", pic: "eshik zulfini", sound: "s" },
  sun: { g: "𓇳", gardiner: "N5", pic: "quyosh", sound: "ra" },
  ms: { g: "𓄟", gardiner: "F31", pic: "uchta tulki terisi", sound: "ms" },
};

/** Kartushdagi belgilar guruhlari: bitta guruhdagi belgilar ustma-ust yoziladi. */
export type Cartouche = { name: string; greek?: string; groups: SignId[][] };

export const PTOLEMY: Cartouche = { name: "Ptolemey", greek: "ΠΤΟΛΕΜΑΙΟΣ", groups: [["stool", "bread"], ["lasso"], ["lion"], ["m"], ["reeds"], ["cloth"]] };
export const CLEOPATRA: Cartouche = {
  name: "Kleopatra",
  greek: "ΚΛΕΟΠΑΤΡΑ",
  groups: [["hill"], ["lion"], ["reed"], ["lasso"], ["stool"], ["vulture"], ["hand", "mouth"], ["vulture"], ["bread", "egg"]],
};
export const ALEXANDER: Cartouche = { name: "Aleksandr", groups: [["vulture"], ["lion"], ["basket"], ["cloth"], ["reed"], ["water"], ["hand", "mouth"], ["bolt"]] };
export const RAMESSES: Cartouche = { name: "Ramzes", groups: [["sun"], ["ms"], ["cloth"], ["cloth"]] };
export const BERENIKA: Cartouche = { name: "Berenika", groups: [["leg"], ["mouth"], ["water"], ["reed"], ["basket"], ["vulture"], ["bread", "egg"]] };

export const flat = (c: Cartouche): SignId[] => c.groups.flat();
