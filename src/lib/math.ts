export const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, value))

/** Keeps an index inside a list by going round to the other end. */
export const wrapIndex = (index: number, length: number): number =>
  length === 0 ? 0 : ((index % length) + length) % length
