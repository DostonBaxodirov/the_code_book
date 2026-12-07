/**
 * «Enigma I» modeli: beshta tarixiy rotor (I–V), «B» reflektori va kommutatsiya platasi.
 * Halqa sozlamalari (Ringstellung) hamma joyda «A» deb olinadi — kitobdagi kabi.
 * Fayl hech narsa import qilmaydi: uni node bilan to‘g‘ridan-to‘g‘ri sinash mumkin.
 */

export const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const ROTORS = [
  { name: "I", wiring: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", notch: "Q" },
  { name: "II", wiring: "AJDKSIRUXBLHWTMCQGZNPYFVOE", notch: "E" },
  { name: "III", wiring: "BDFHJLCPRTXVZNYEIWGAKMUSQO", notch: "V" },
  { name: "IV", wiring: "ESOVPZJAYQUIRHXLNFTGKDCMWB", notch: "J" },
  { name: "V", wiring: "VZBRGITYUPSDNHLXAWMJQOFECK", notch: "Z" },
] as const;

export const REFLECTOR_B = "YRUHQSLDPXNGOKMIEBFZCWVJAT";

const code = (c: string) => c.charCodeAt(0) - 65;
const FWD = ROTORS.map((r) => Array.from(r.wiring, code));
const BWD = FWD.map((f) => {
  const b = new Array<number>(26);
  f.forEach((v, i) => (b[v] = i));
  return b;
});
const NOTCH = ROTORS.map((r) => code(r.notch));
const REF = Array.from(REFLECTOR_B, code);
const m26 = (n: number) => ((n % 26) + 26) % 26;

/** Rotorlar tartibi (chapdan o‘ngga), masalan [1, 2, 0] = II–III–I. */
export type Order = readonly [number, number, number];
/** Rotorlar holati (chap, o‘rta, o‘ng), 0 = A. */
export type Pos = readonly [number, number, number];

export const posFromString = (s: string): Pos => [code(s[0]), code(s[1]), code(s[2])];
export const posToString = (p: Pos) => p.map((x) => AZ[x]).join("");
export const orderName = (o: Order) => o.map((i) => ROTORS[i].name).join("–");

/** Haqiqiy Enigmadagi qadam: o‘ng rotor har safar, o‘rta va chap — tishcha orqali (ikki karra qadam bilan). */
export function stepPos(order: Order, pos: Pos): [number, number, number] {
  let [l, m, r] = pos;
  if (m === NOTCH[order[1]]) {
    l = (l + 1) % 26;
    m = (m + 1) % 26;
  } else if (r === NOTCH[order[2]]) {
    m = (m + 1) % 26;
  }
  r = (r + 1) % 26;
  return [l, m, r];
}

/** Kommutatsiya platasi: «AL PR TD» kabi juftliklardan almashtirish jadvali. */
export function plugMap(pairs: readonly string[]): number[] {
  const map = Array.from({ length: 26 }, (_, i) => i);
  for (const p of pairs) {
    if (p.length !== 2) continue;
    const a = code(p[0]);
    const b = code(p[1]);
    map[a] = b;
    map[b] = a;
  }
  return map;
}

/** «A/L - P/R» yoki «AL PR» ko‘rinishidagi yozuvni juftliklarga ajratadi (takror harflar tashlab yuboriladi). */
export function parsePlugs(s: string): string[] {
  const letters = s.toUpperCase().replace(/[^A-Z]/g, "");
  const used = new Set<string>();
  const out: string[] = [];
  for (let i = 0; i + 1 < letters.length; i += 2) {
    const a = letters[i];
    const b = letters[i + 1];
    if (a === b || used.has(a) || used.has(b)) continue;
    used.add(a);
    used.add(b);
    out.push(a + b);
  }
  return out;
}

/** Signalning yo‘li: [klaviatura, plata, o‘ng, o‘rta, chap, reflektor, chap, o‘rta, o‘ng, plata]. */
export function traceLetter(order: Order, pos: Pos, plug: readonly number[], x: number): number[] {
  const path = [x];
  let c = plug[x];
  path.push(c);
  for (let k = 2; k >= 0; k--) {
    c = m26(FWD[order[k]][m26(c + pos[k])] - pos[k]);
    path.push(c);
  }
  c = REF[c];
  path.push(c);
  for (let k = 0; k <= 2; k++) {
    c = m26(BWD[order[k]][m26(c + pos[k])] - pos[k]);
    path.push(c);
  }
  c = plug[c];
  path.push(c);
  return path;
}

/** Platasiz «yadro»: rotorlar va reflektor. */
export function coreLetter(order: Order, pos: Pos, x: number): number {
  let c = x;
  for (let k = 2; k >= 0; k--) c = m26(FWD[order[k]][m26(c + pos[k])] - pos[k]);
  c = REF[c];
  for (let k = 0; k <= 2; k++) c = m26(BWD[order[k]][m26(c + pos[k])] - pos[k]);
  return c;
}

/** Matnni shifrlaydi (yoki ochadi — Enigmada bu bir xil amal). Faqat lotin harflari olinadi. */
export function enigmaText(order: Order, start: Pos, plugs: readonly string[], text: string) {
  const plug = plugMap(plugs);
  let pos: Pos = start;
  let out = "";
  for (const ch of text.toUpperCase()) {
    const x = code(ch);
    if (x < 0 || x > 25) continue;
    pos = stepPos(order, pos);
    out += AZ[plug[coreLetter(order, pos, plug[x])]];
  }
  return { out, end: pos };
}

/** Berilgan holatdagi yadro almashtirishi (26 ta harf). */
export function corePerm(order: Order, pos: Pos): number[] {
  const p = new Array<number>(26);
  for (let x = 0; x < 26; x++) p[x] = coreLetter(order, pos, x);
  return p;
}

/** Kun kaliti holatidan boshlab xabar kalitining olti harfi shifrlanadigan oltita yadro almashtirishi. */
export function indicatorPerms(order: Order, start: Pos): number[][] {
  const out: number[][] = [];
  let pos: Pos = start;
  for (let i = 0; i < 6; i++) {
    pos = stepPos(order, pos);
    out.push(corePerm(order, pos));
  }
  return out;
}

/** Almashtirishning zanjirlari (sikllari). */
export function cycles(perm: readonly number[]): number[][] {
  const seen = new Array<boolean>(perm.length).fill(false);
  const out: number[][] = [];
  for (let s = 0; s < perm.length; s++) {
    if (seen[s] || perm[s] < 0) continue;
    const cyc: number[] = [];
    let x = s;
    while (!seen[x] && x >= 0) {
      seen[x] = true;
      cyc.push(x);
      x = perm[x];
    }
    out.push(cyc);
  }
  return out;
}

/** Reyevski «barmoq izi»: 1–4, 2–5, 3–6 munosabatlaridagi zanjir uzunliklari. */
export function fingerprint(order: Order, start: Pos): string {
  const P = indicatorPerms(order, start);
  return [0, 1, 2]
    .map((i) => {
      const comp = P[i].map((x) => P[i + 3][x]);
      return cycles(comp)
        .map((c) => c.length)
        .sort((a, b) => b - a)
        .join(",");
    })
    .join(" | ");
}

/** Uchta rotorning oltita tartibi. */
export const SIX_ORDERS: readonly Order[] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

/** Kitobdagi namunaviy kun kaliti: A/L-P/R-T/D-B/W-K/F-O/Y, 2–3–1, Q-C-W. */
export const BOOK_DAY_KEY = {
  plugs: ["AL", "PR", "TD", "BW", "KF", "OY"] as readonly string[],
  order: [1, 2, 0] as Order,
  pos: [16, 2, 22] as Pos,
};

/** Enigma klaviaturasidagi tartib (QWERTZ). */
export const KEYBOARD_ROWS = ["QWERTZUIO", "ASDFGHJK", "PYXCVBNML"] as const;
