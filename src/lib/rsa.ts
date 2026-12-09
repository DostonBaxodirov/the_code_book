/** 5-bob uchun kichik matematik yordamchilar: modul arifmetikasi, tub sonlar, RSA. */

/** a mod m — har doim manfiy bo‘lmagan natija. */
export const mod = (a: number, m: number) => ((a % m) + m) % m;

/** b^e (mod m) — kichik sonlar uchun (m² < 2⁵³). */
export function modPow(b: number, e: number, m: number): number {
  let r = 1;
  let x = mod(b, m);
  let k = e;
  while (k > 0) {
    if (k & 1) r = (r * x) % m;
    x = (x * x) % m;
    k = Math.floor(k / 2);
  }
  return r;
}

/** b^e (mod m) — katta sonlar uchun (BigInt). */
export function modPowBig(b: bigint, e: bigint, m: bigint): bigint {
  const ZERO = BigInt(0);
  const ONE = BigInt(1);
  const TWO = BigInt(2);
  let r = ONE;
  let x = ((b % m) + m) % m;
  let k = e;
  while (k > ZERO) {
    if (k % TWO === ONE) r = (r * x) % m;
    x = (x * x) % m;
    k = k / TWO;
  }
  return r;
}

/** e ning m bo‘yicha teskarisi (Evklidning kengaytirilgan algoritmi), BigInt. */
export function modInverseBig(e: bigint, m: bigint): bigint {
  const ZERO = BigInt(0);
  let [oldR, r] = [e, m];
  let [oldS, s] = [BigInt(1), ZERO];
  while (r !== ZERO) {
    const q = oldR / r;
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  return ((oldS % m) + m) % m;
}

export type EuclidRow = { a: number; b: number; q: number; r: number };

/** Evklid algoritmi qadamlari va e⁻¹ (mod m). Teskari bo‘lmasa d = null. */
export function modInverse(e: number, m: number): { d: number | null; rows: EuclidRow[] } {
  const rows: EuclidRow[] = [];
  let [oldR, r] = [e, m];
  let [oldS, s] = [1, 0];
  let a = m;
  let b = e;
  while (b !== 0) {
    const q = Math.floor(a / b);
    rows.push({ a, b, q, r: a - q * b });
    [a, b] = [b, a - q * b];
  }
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  return { d: oldR === 1 ? mod(oldS, m) : null, rows };
}

export function gcdNum(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcdNum(b, a % b);
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
  return true;
}

/** Eng kichik bo‘luvchini topadi; `tries` — nechta bo‘lish bajarildi. */
export function smallestFactor(n: number): { f: number; tries: number } {
  if (n % 2 === 0) return { f: 2, tries: 1 };
  let tries = 1;
  for (let d = 3; d * d <= n; d += 2) {
    tries++;
    if (n % d === 0) return { f: d, tries };
  }
  return { f: n, tries };
}

/** Kvadratga oshirib ko‘paytirish: e = 2^i lar yig‘indisi, har bir M^(2^i) mod N. */
export function powerSteps(m: number, e: number, n: number): { pow: number; val: number; used: boolean }[] {
  const steps: { pow: number; val: number; used: boolean }[] = [];
  let pow = 1;
  let val = mod(m, n);
  while (pow <= e) {
    steps.push({ pow, val, used: (e & pow) !== 0 });
    pow *= 2;
    val = (val * val) % n;
  }
  return steps;
}

/** 7 bitli ASCII kodi. */
export const ascii7 = (ch: string) => ch.charCodeAt(0).toString(2).padStart(7, "0");
