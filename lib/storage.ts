import { JournalEntry } from '@/types/journal';

const STORAGE_KEY = 'journal-entries';

export const getEntries = (): JournalEntry[] => {
  if (typeof window === 'undefined') return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

export const saveEntries = (entries: JournalEntry[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const saveEntry = (entry: JournalEntry): void => {
  const entries = getEntries();
  const existingIndex = entries.findIndex(e => e.id === entry.id);

  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.unshift(entry);
  }

  saveEntries(entries);
};

export const deleteEntry = (id: string): void => {
  const entries = getEntries().filter(e => e.id !== id);
  saveEntries(entries);
};

export const getEntry = (id: string): JournalEntry | undefined => {
  return getEntries().find(e => e.id === id);
};
