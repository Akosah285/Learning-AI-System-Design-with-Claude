type Bezier = [number, number, number, number]

export const motionTokens = {
  duration: {
    fast: 0.18,
    normal: 0.35,
    slow: 0.6,
    tick: 0.45,
    count: 0.9,
    celebrate: 1.6,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as Bezier,
    linear: [0, 0, 1, 1] as Bezier,
  },
  stagger: 0.14,
  listStagger: 0.06,
  distance: {
    sm: 6,
    burst: 26,
  },
}

export const springs = {
  pop: { type: 'spring', stiffness: 520, damping: 24 },
  gentle: { type: 'spring', stiffness: 260, damping: 28 },
} as const

/** Small horizontal shake for a wrong answer; MotionConfig drops it when motion is reduced. */
export const shakeKeyframes = [0, -6, 6, -4, 4, 0]
