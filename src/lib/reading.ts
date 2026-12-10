import { TOCS } from "./toc";

/**
 * O‘quvchi qaysi bob va qaysi joyda to‘xtaganini brauzerning localStorage’ida saqlash.
 * Har bir bob uchun oxirgi joy alohida, `last` esa eng oxirgi ochilgan bobni ko‘rsatadi.
 */

const STORAGE_KEY = "shifrlar-kitobi:oqish:v1";
const SESSION_KEY = "shifrlar-kitobi:sessiya";
const CHANGE_EVENT = "shifrlar-kitobi:oqish";

export type ChapterSpot = {
  /** O‘quvchi turgan bo‘lim id’si; bob boshida (hero’da) bo‘lsa — null. */
  section: string | null;
  /** Bo‘lim boshidan (section null bo‘lsa — sahifa boshidan) siljish, pikselda. */
  offset: number;
  /** Bobning qancha qismi o‘tilgani, 0…1. */
  percent: number;
  /** Saqlangan vaqt (ms). */
  at: number;
};

export type ReadingState = {
  last: string;
  chapters: Record<string, ChapterSpot>;
};

const isChapter = (n: unknown): n is string => typeof n === "string" && Object.prototype.hasOwnProperty.call(TOCS, n);

function parseSpot(chapter: string, v: unknown): ChapterSpot | null {
  if (!v || typeof v !== "object") return null;
  const s = v as Record<string, unknown>;
  const section =
    typeof s.section === "string" && TOCS[chapter].some((t) => t.id === s.section) ? s.section : null;
  const offset = Number.isFinite(s.offset) ? (s.offset as number) : 0;
  const percent = Number.isFinite(s.percent) ? Math.min(1, Math.max(0, s.percent as number)) : 0;
  const at = Number.isFinite(s.at) ? (s.at as number) : 0;
  return { section, offset, percent, at };
}

/** localStorage’dagi xom matnni tekshirib, ishonchli holatga aylantiradi. */
export function parseReading(raw: string | null): ReadingState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!data || typeof data !== "object" || !data.chapters || typeof data.chapters !== "object") return null;
    const chapters: Record<string, ChapterSpot> = {};
    for (const [n, v] of Object.entries(data.chapters as Record<string, unknown>)) {
      if (!isChapter(n)) continue;
      const spot = parseSpot(n, v);
      if (spot) chapters[n] = spot;
    }
    if (!isChapter(data.last) || !chapters[data.last]) return null;
    return { last: data.last, chapters };
  } catch {
    return null;
  }
}

/** Xom qiymat (useSyncExternalStore uchun: satr qiymati bo‘yicha barqaror). */
export function readReadingRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function readReading(): ReadingState | null {
  return parseReading(readReadingRaw());
}

export function saveSpot(chapter: string, spot: ChapterSpot) {
  if (!isChapter(chapter)) return;
  const prev = readReading();
  const next: ReadingState = { last: chapter, chapters: { ...prev?.chapters, [chapter]: spot } };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // localStorage yopiq yoki to‘lgan bo‘lsa — jim o‘tamiz.
  }
}

/** Holat o‘zgarishiga obuna (boshqa tablar — `storage`, shu tab — maxsus hodisa). */
export function subscribeReading(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  // Sahifa yashirin <Activity> ichidan qaytganda o‘tkazib yuborilgan o‘zgarishni ham olish uchun.
  cb();
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

/**
 * Brauzer sessiyasidagi birinchi sahifa ochilishini belgilaydi.
 * `true` qaytarsa — bu tabdagi birinchi kirish (avtomatik davom ettirish faqat shunda).
 */
export function claimSessionStart(): boolean {
  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return false;
    window.sessionStorage.setItem(SESSION_KEY, "1");
    return true;
  } catch {
    return false;
  }
}

/** Faqat ma’lum boblarga havola quriladi (localStorage’dagi qiymat URL’ga to‘g‘ridan-to‘g‘ri tushmaydi). */
export function chapterHref(chapter: string): string | null {
  return isChapter(chapter) ? `/bob/${chapter}` : null;
}
