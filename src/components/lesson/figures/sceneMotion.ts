import { createContext, useContext } from 'react'
import type { Transition } from 'framer-motion'
import { motionTokens } from '../../../utils/motionTokens'

export interface SceneState {
  /** Scene shown now; -1 is the empty stage before the figure scrolls into view. */
  scene: number
  /** Scene the drawing mounts in, so a replay animates from the previous step. */
  from: number
  forward: boolean
  reduce: boolean
}

export const SceneContext = createContext<SceneState>({ scene: 0, from: 0, forward: true, reduce: false })

// Framer starts keyframed values at index 0; a scene's resting state is its last keyframe.
type Settled<T> = { [K in keyof T]: T[K] extends readonly (infer V)[] ? V : T[K] }
const settle = <T,>(state: T): Settled<T> => Object.fromEntries(
  Object.entries(state as Record<string, unknown>).map(([key, value]) => [key, Array.isArray(value) ? value[value.length - 1] : value]),
) as Settled<T>

export function useScene() {
  const state = useContext(SceneContext)
  return {
    ...state,
    at: <T,>(stateFor: (scene: number) => T) => ({ initial: settle(stateFor(state.from)), animate: stateFor(state.scene) }),
    move: (options: Transition = {}): Transition => state.reduce
      ? { duration: 0 }
      : {
          duration: motionTokens.duration.normal,
          ease: motionTokens.easing.smooth,
          ...options,
          delay: state.forward ? options.delay ?? 0 : 0,
        },
  }
}
