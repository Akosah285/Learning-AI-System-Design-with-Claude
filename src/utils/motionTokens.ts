type Bezier = [number, number, number, number]

export const motionTokens = {
  duration: {
    fast: 0.18,
    normal: 0.35,
    slow: 0.6,
    tick: 0.45,
  },
  easing: {
    smooth: [0.22, 1, 0.36, 1] as Bezier,
    linear: [0, 0, 1, 1] as Bezier,
  },
  stagger: 0.14,
}
