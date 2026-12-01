/** Deterministic Fisher-Yates shuffle: the same seed always yields the same order. */
export function seededShuffle<T>(values: T[], seed: string): T[] {
  const shuffled = [...values]
  let state = 2166136261
  for (const character of seed) state = Math.imul(state ^ character.charCodeAt(0), 16777619) >>> 0

  for (let index = shuffled.length - 1; index > 0; index--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const swapIndex = state % (index + 1)
    const current = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = current
  }
  return shuffled
}

/** Like seededShuffle, but no value keeps its original position, so matching columns never line up. */
export function seededDerangedOrder<T>(values: T[], seed: string): T[] {
  if (values.length < 2) return [...values]
  for (let attempt = 0; attempt < 24; attempt++) {
    const shuffled = seededShuffle(values, attempt === 0 ? seed : `${seed}:${attempt}`)
    if (shuffled.every((value, index) => value !== values[index])) return shuffled
  }
  return [...values.slice(1), values[0]]
}
