/**
 * Deep-linkable lesson keys for the 22-Key workbench.
 * Pure functions (no DOM): safe to unit-test under node via tsx.
 * Accepted hashes: `#key=18`, `#18`, `key=18`. Only integers 0..21 resolve;
 * anything else (names, negatives, 22+, decimals, injections) returns null.
 */

export const MIN_KEY_NUMBER = 0;
export const MAX_KEY_NUMBER = 21;

export function parseLessonKeyHash(hash: string): number | null {
  if (typeof hash !== "string") return null;
  let h = hash.trim();
  if (h.startsWith("#")) h = h.slice(1);
  const m = /^(?:key=)?(\d{1,3})$/.exec(h);
  if (!m) return null;
  const n = Number(m[1]);
  if (!Number.isInteger(n) || n < MIN_KEY_NUMBER || n > MAX_KEY_NUMBER) return null;
  return n;
}

export function buildLessonKeyHash(keyNumber: number): string {
  if (!Number.isInteger(keyNumber)) return "#key=0";
  const clamped = Math.min(MAX_KEY_NUMBER, Math.max(MIN_KEY_NUMBER, keyNumber));
  return `#key=${clamped}`;
}

/**
 * Step one key forward (+1) or back (-1) through the 22-Key deck,
 * wrapping 21 -> 0 and 0 -> 21. Non-integer/out-of-range input
 * resolves to the nearest valid key before stepping.
 */
export function stepLessonKey(current: number, delta: 1 | -1): number {
  const base = Number.isInteger(current)
    ? Math.min(MAX_KEY_NUMBER, Math.max(MIN_KEY_NUMBER, current))
    : MIN_KEY_NUMBER;
  const span = MAX_KEY_NUMBER - MIN_KEY_NUMBER + 1;
  return (base - MIN_KEY_NUMBER + delta + span) % span;
}
