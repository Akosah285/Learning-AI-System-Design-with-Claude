import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { motionTokens, springs } from '../../utils/motionTokens'

const BURST_RAYS = 8
const CONFETTI_PIECES = 26
const CONFETTI_COLORS = ['var(--wb-accent)', 'var(--green)', 'var(--amber)', 'var(--wb-secondary)']

/** Short radial burst behind a correct-answer mark. Renders nothing when motion is reduced. */
export function Burst() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <span className="wb-burst" aria-hidden="true">
      <motion.span className="wb-burst-ring"
        initial={{ scale: 0.5, opacity: 0.6 }} animate={{ scale: 1.9, opacity: 0 }}
        transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easing.smooth, delay: motionTokens.duration.fast }} />
      {Array.from({ length: BURST_RAYS }, (_, index) => {
        const angle = (index / BURST_RAYS) * 360
        const radians = (angle * Math.PI) / 180
        return (
          <motion.i key={index} style={{ rotate: angle + 90 }}
            initial={{ x: 0, y: 0, opacity: 1, scaleY: 1 }}
            animate={{
              x: Math.cos(radians) * motionTokens.distance.burst,
              y: Math.sin(radians) * motionTokens.distance.burst,
              opacity: 0, scaleY: 0.4,
            }}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easing.smooth, delay: motionTokens.duration.fast }} />
        )
      })}
    </span>
  )
}

/** Confetti for a passed quiz. Pieces follow fixed paths so every pass looks the same. */
export function Confetti() {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <span className="wb-confetti" aria-hidden="true">
      {Array.from({ length: CONFETTI_PIECES }, (_, index) => {
        const left = (index * 37 + 7) % 100
        const drift = ((index * 53) % 60) - 30
        const spin = ((index * 67) % 240) + 120
        const round = index % 3 === 0
        return (
          <motion.i key={index} className={round ? 'is-round' : undefined}
            style={{ left: `${left}%`, background: CONFETTI_COLORS[index % CONFETTI_COLORS.length] }}
            initial={{ y: -16, x: 0, rotate: 0, opacity: 0 }}
            animate={{ y: [-16, 120, 300], x: [0, drift / 2, drift], rotate: spin, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: motionTokens.duration.celebrate + (index % 5) * 0.12,
              delay: (index % 7) * 0.04,
              ease: motionTokens.easing.smooth,
            }} />
        )
      })}
    </span>
  )
}

/** Check mark that draws itself; appears drawn when motion is reduced. */
export function CheckDraw() {
  const reduced = useReducedMotion()
  return (
    <svg className="wb-check-draw" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <motion.path d="m4 9 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: reduced ? 1 : 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth, delay: motionTokens.duration.fast / 2 }} />
    </svg>
  )
}

export function CrossMark() {
  return (
    <svg className="wb-check-draw" viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
      <path d="m5 5 8 8M13 5l-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function XpChip({ xp }: { xp: number }) {
  return (
    <motion.span className="wb-xp-chip"
      initial={{ opacity: 0, scale: 0.6, y: motionTokens.distance.sm }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ ...springs.pop, delay: motionTokens.duration.fast }}>
      {`+${xp} XP`}
    </motion.span>
  )
}

/** Counts from 0 to the target once; jumps straight to the target when motion is reduced. */
export function useCountUp(target: number): number {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(() => (reduced ? target : 0))

  useEffect(() => {
    if (reduced) {
      setValue(target)
      return
    }
    const controls = animate(0, target, {
      duration: motionTokens.duration.count,
      ease: motionTokens.easing.smooth,
      onUpdate: latest => setValue(Math.round(latest)),
      onComplete: () => setValue(target),
    })
    return () => controls.stop()
  }, [target, reduced])

  return value
}

const RING_RADIUS = 52

export function ScoreRing({ percent, passed }: { percent: number; passed: boolean }) {
  const reduced = useReducedMotion()
  const shown = useCountUp(percent)
  const progress = Math.max(0, Math.min(1, percent / 100))
  return (
    <div className={`wb-score-ring ${passed ? 'is-passed' : 'is-short'}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="wb-score-track" cx="60" cy="60" r={RING_RADIUS} />
        {progress > 0 && (
          <motion.circle className="wb-score-value" cx="60" cy="60" r={RING_RADIUS}
            initial={{ pathLength: reduced ? progress : 0 }} animate={{ pathLength: progress }}
            transition={{ duration: motionTokens.duration.count, ease: motionTokens.easing.smooth }} />
        )}
      </svg>
      <h3>{`${shown}%`}</h3>
    </div>
  )
}
