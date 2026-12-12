import { compatibilityItems, type ItemEntry } from "../data/compatibility";

/** Normalizes an app, game, or device name for alias and duplicate comparisons. */
export function normalizeItemName(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[™®©]/g, "")
    .replace(/\s+/g, " ");
}

/** Splits free-text must-have input on commas, semicolons, and new lines. */
export function splitMustHaves(value: string): string[] {
  return value
    .split(/[,;\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Finds a curated compatibility snapshot entry by normalized name or alias. */
export function findCompatibilityEntry(item: string): ItemEntry | undefined {
  const normalized = normalizeItemName(item);
  if (!normalized) return undefined;
  return compatibilityItems.find((entry) =>
    entry.aliases.some((alias) => normalizeItemName(alias) === normalized),
  );
}

/** Returns a canonical key that groups supported aliases while keeping distinct items separate. */
export function getCanonicalItemKey(item: string): string {
  const entry = findCompatibilityEntry(item);
  return entry ? entry.id : normalizeItemName(item);
}

/** Keeps the first occurrence of each item across casing and supported aliases. */
export function dedupeMustHaves(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const key = getCanonicalItemKey(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

/** Reports whether the candidate item (or any supported alias) is already entered. */
export function isMustHaveSelected(
  mustHaves: string,
  candidate: string,
): boolean {
  const targetKey = getCanonicalItemKey(candidate);
  if (!targetKey) return false;
  return splitMustHaves(mustHaves).some(
    (item) => getCanonicalItemKey(item) === targetKey,
  );
}

/** Adds or removes an item from the must-haves list without duplicating aliases. */
export function toggleMustHaveItem(mustHaves: string, item: string): string {
  const targetKey = getCanonicalItemKey(item);
  if (!targetKey) return mustHaves;
  const currentItems = splitMustHaves(mustHaves);
  const selected = currentItems.some(
    (current) => getCanonicalItemKey(current) === targetKey,
  );
  const nextItems = selected
    ? currentItems.filter(
        (current) => getCanonicalItemKey(current) !== targetKey,
      )
    : [...dedupeMustHaves(currentItems), item];
  return nextItems.join(", ");
}
