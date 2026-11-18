import { JJK_POWERS, MHA_POWERS, type PowerList } from "./anime-powers";
import { RANDOM_BASE_POWERS } from "./superpower";

export type Mode = "random" | "jjk" | "mha";

export const MODE_LISTS: Record<Mode, { label: string; list: PowerList }> = {
  random: { label: "Random Powers", list: RANDOM_BASE_POWERS },
  jjk: { label: "Jujutsu Kaisen", list: JJK_POWERS },
  mha: { label: "My Hero Academia", list: MHA_POWERS },
};

const STORAGE_KEY = "superpower-book-v1";

type Book = Record<Mode, string[]>;

function readBook(): Book {
  const empty: Book = { random: [], jjk: [], mha: [] };
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...empty, ...(JSON.parse(raw) as Partial<Book>) } : empty;
  } catch {
    return empty;
  }
}

export function getCollection(mode: Mode): Set<string> {
  return new Set(readBook()[mode]);
}

export function addToCollection(mode: Mode, key: string): void {
  if (typeof window === "undefined") return;
  const book = readBook();
  if (!book[mode].includes(key)) book[mode].push(key);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
}
