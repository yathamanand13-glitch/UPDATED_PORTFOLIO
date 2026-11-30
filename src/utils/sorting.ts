import type { SortMode } from '../types/portfolio';
import { parseSafeDate } from './validation';

interface SortableBase {
  id: string;
  sortOrder: number;
}

export function sortManual<T extends SortableBase>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) {
      return a.sortOrder - b.sortOrder;
    }
    return a.id.localeCompare(b.id);
  });
}

export function sortChronological<T extends SortableBase>(
  items: T[],
  options: {
    getPrimaryDate: (item: T) => string | undefined;
    getFallbackDate?: (item: T) => string | undefined;
    isCurrent?: (item: T) => boolean;
    mode?: SortMode;
  },
): T[] {
  const { getPrimaryDate, getFallbackDate, isCurrent, mode = 'chronological' } =
    options;

  if (mode === 'manual') {
    return sortManual(items);
  }

  return [...items].sort((a, b) => {
    const aCurrent = isCurrent ? isCurrent(a) : false;
    const bCurrent = isCurrent ? isCurrent(b) : false;
    if (aCurrent !== bCurrent) {
      return aCurrent ? -1 : 1;
    }

    const aTime =
      parseSafeDate(getPrimaryDate(a)) ??
      (getFallbackDate ? parseSafeDate(getFallbackDate(a)) : null);
    const bTime =
      parseSafeDate(getPrimaryDate(b)) ??
      (getFallbackDate ? parseSafeDate(getFallbackDate(b)) : null);

    // Items with known dates appear before undated items when sorted chronologically,
    // ordered newest first.
    if (aTime !== null && bTime !== null) {
      if (aTime !== bTime) {
        return bTime - aTime;
      }
    } else if (aTime !== null || bTime !== null) {
      return aTime !== null ? -1 : 1;
    }

    // Fallback or override via explicit sortOrder
    if (a.sortOrder !== b.sortOrder) {
      return a.sortOrder - b.sortOrder;
    }

    return a.id.localeCompare(b.id);
  });
}
