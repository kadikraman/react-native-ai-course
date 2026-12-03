import { useSyncExternalStore } from 'react';

// Which sections are marked as done. The set lives in this browser only.
// Storage can be missing or blocked, so every use is guarded. The static HTML
// renders every section as not done, and the saved state applies after
// hydration.
const storageKey = 'sections-done';
const listeners = new Set<() => void>();
let cache: string | null = null;

function read(): string {
  if (cache === null) {
    try {
      cache = globalThis.localStorage?.getItem(storageKey) ?? '[]';
    } catch {
      cache = '[]';
    }
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function setSectionDone(slug: string, done: boolean) {
  const slugs = new Set(parse(read()));
  if (done) {
    slugs.add(slug);
  } else {
    slugs.delete(slug);
  }
  cache = JSON.stringify([...slugs]);
  try {
    globalThis.localStorage?.setItem(storageKey, cache);
  } catch {
    // The state still holds for this visit.
  }
  listeners.forEach((listener) => listener());
}

// The raw saved value, so the snapshot only changes when the set changes.
function useRawDone() {
  return useSyncExternalStore(subscribe, read, () => '[]');
}

export function useDoneSections(): Set<string> {
  return new Set(parse(useRawDone()));
}

export function useSectionDone(slug: string) {
  return parse(useRawDone()).includes(slug);
}
