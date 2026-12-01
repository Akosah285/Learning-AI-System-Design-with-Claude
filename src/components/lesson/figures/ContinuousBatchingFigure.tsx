import { motion } from 'framer-motion'
import { motionTokens } from '../../../utils/motionTokens'
import { useScene } from './sceneMotion'

const GRID_X = 112
const COL = 26
const ITERATIONS = 9
const GRID_W = ITERATIONS * COL
const ROW_Y = [36, 70, 104, 138]
const ROW_H = 24
const GRID_BOTTOM = ROW_Y[3] + ROW_H
const QUEUE_X = 12
const CHIP = { w: 84, h: 20 }
const LIMIT_Y = 113
const SLOT_HANDOFF_X = GRID_X + 2 * COL

const queueY = (index: number) => 34 + index * 26

/** `queue[s]` is the queue position in scene s, until the request is admitted in scene `admit`. */
const RUNS = [
  { id: 'R1', row: 0, start: 0, end: 8, admit: 1, queue: [0] },
  { id: 'R2', row: 1, start: 0, end: 3, admit: 1, queue: [1] },
  { id: 'R3', row: 2, start: 0, end: 6, admit: 1, queue: [2] },
  { id: 'R4', row: 3, start: 0, end: 2, admit: 1, queue: [3] },
  { id: 'R5', row: 3, start: 2, end: 7, admit: 2, queue: [4, 0] },
  { id: 'R6', row: 1, start: 3, end: 7, admit: 2, queue: [5, 1] },
  { id: 'R7', row: 2, start: 6, end: 9, admit: 2, queue: [6, 2] },
]

const BURST = [
  { id: 'R8', length: 4, y: queueY(0), rejected: false },
  { id: 'R9', length: 6, y: queueY(1), rejected: false },
  { id: 'R10', length: 3, y: queueY(2), rejected: false },
  { id: 'R11', length: 5, y: 130, rejected: true },
  { id: 'R12', length: 2, y: 156, rejected: true },
]

function Chip({ id, length, rejected = false }: { id: string; length: number; rejected?: boolean }) {
  return (
    <>
      <rect className={`fig-chip${rejected ? ' is-warn' : ''}`} width={CHIP.w} height={CHIP.h} rx="4" />
      <text className="fig-code" x="8" y="14">{id}</text>
      <rect className="fig-meter" x="34" y="8" width={length * 5} height="4" rx="2" />
    </>
  )
}

export function ContinuousBatchingFigure() {
  const { scene, forward, at, move } = useScene()
  const { tick, normal, slow, fast } = motionTokens.duration
  const { stagger, easing } = motionTokens

  const chipDelay = (run: typeof RUNS[number]) => {
    if (scene === 0) return run.queue[0] * stagger * 0.5
    if (scene === run.admit) return run.admit === 1 ? run.row * stagger : run.start * tick
    if (scene === 1) return 0.5 + run.queue[1] * stagger
    return 0
  }

  return (
    <g>
      <text className="fig-tag" x="12" y="16">queue</text>
      <text className="fig-tag" x={GRID_X} y="16">GPU batch · 4 slots</text>
      <text className="fig-tag" x={GRID_X + GRID_W} y="16" textAnchor="end">iteration →</text>

      <motion.g {...at(s => ({ opacity: s === 3 ? 0.35 : 1 }))} transition={move()}>
        {ROW_Y.map(y => (
          <rect key={y} className={`fig-track${scene === 1 ? ' is-live' : ''}`} x={GRID_X} y={y} width={GRID_W} height={ROW_H} rx="4" />
        ))}
        <path className="fig-faint" strokeDasharray="2 4"
          d={Array.from({ length: ITERATIONS - 1 }, (_, i) => `M${GRID_X + (i + 1) * COL} 32V${GRID_BOTTOM + 4}`).join('')} />

        {RUNS.map(run => {
          const x = GRID_X + run.start * COL + 1
          const y = ROW_Y[run.row] + 3
          return (
            <motion.g key={run.id} {...at(s => ({ opacity: s >= run.admit ? 1 : 0 }))}
              transition={move({ duration: fast, delay: chipDelay(run) + normal * 0.6 })}>
              <motion.rect className={`fig-run${run.admit === 2 ? ' is-live' : ''}`}
                x={x} y={y} width={(run.end - run.start) * COL - 2} height={ROW_H - 6} rx="3" style={{ originX: 0 }}
                {...at(s => ({ scaleX: s >= 2 ? 1 : 0 }))}
                transition={forward
                  ? move({ duration: (run.end - run.start) * tick, delay: run.start * tick, ease: easing.linear })
                  : move()} />
              <text className="fig-code" x={x + 7} y={y + 13}>{run.id}</text>
            </motion.g>
          )
        })}

        <motion.g {...at(s => ({ opacity: s >= 2 ? 1 : 0, x: s >= 2 ? GRID_W : 0 }))}
          transition={{
            ...move(forward ? { duration: ITERATIONS * tick, ease: easing.linear } : {}),
            opacity: move({ duration: fast }),
          }}>
          <path className="fig-playhead" d={`M${GRID_X} 30V${GRID_BOTTOM + 4}`} />
          <path className="fig-playhead-cap" d={`M${GRID_X - 4} 26h8l-4 5z`} />
        </motion.g>
      </motion.g>

      {RUNS.map(run => {
        const settle = { x: GRID_X + run.start * COL, y: ROW_Y[run.row] + 2 }
        const transition = move({ delay: chipDelay(run) })
        return (
          <motion.g key={run.id}
            {...at(s => s < 0
              ? { opacity: 0, x: QUEUE_X - 16, y: queueY(run.queue[0]) }
              : s < run.admit
                ? { opacity: 1, x: QUEUE_X, y: queueY(run.queue[s]) }
                : { opacity: [1, 1, 0], ...settle })}
            transition={{ ...transition, opacity: { ...transition, times: [0, 0.7, 1] } }}>
            <Chip id={run.id} length={run.end - run.start} />
          </motion.g>
        )
      })}

      <motion.text className="fig-tag is-note" x={GRID_X} y="186"
        {...at(s => ({ opacity: s === 1 ? 1 : 0 }))} transition={move({ delay: 0.9 })}>
        4/4 slots in use
      </motion.text>
      <motion.g {...at(s => ({ opacity: s === 2 ? 1 : 0 }))} transition={move({ delay: 2 * tick + normal })}>
        <path className="fig-leader" d={`M${SLOT_HANDOFF_X} ${GRID_BOTTOM + 3}V174`} />
        <text className="fig-tag is-note" x={SLOT_HANDOFF_X - 6} y="186">R5 takes R4's slot at once</text>
      </motion.g>

      <motion.g {...at(s => ({ opacity: s === 3 ? 1 : 0, scale: s === 3 ? 1 : 0.92 }))} transition={move({ delay: 0.15 })}>
        <rect className="fig-stamp" x={GRID_X + GRID_W / 2 - 60} y="88" width="120" height="24" rx="12" />
        <text className="fig-code" x={GRID_X + GRID_W / 2} y="104" textAnchor="middle">batch full · 4/4</text>
      </motion.g>

      {BURST.map((request, index) => {
        const transition = move({ duration: request.rejected ? slow * 2 : normal, delay: 0.35 + index * stagger })
        return (
          <motion.g key={request.id}
            {...at(s => s < 3
              ? { opacity: 0, x: QUEUE_X - 16, y: request.y }
              : request.rejected
                ? { opacity: [0, 1, 1, 0.6], x: [QUEUE_X - 16, QUEUE_X, QUEUE_X, QUEUE_X], y: [request.y, request.y, request.y, request.y + 8] }
                : { opacity: 1, x: QUEUE_X, y: request.y })}
            transition={request.rejected ? { ...transition, times: [0, 0.3, 0.6, 1] } : transition}>
            <Chip id={request.id} length={request.length} rejected={request.rejected} />
          </motion.g>
        )
      })}
      <motion.g {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move({ delay: 0.35 + 3 * stagger })}>
        <motion.path className="fig-limit" d={`M8 ${LIMIT_Y}H100`} style={{ originX: 0 }}
          {...at(s => ({ scaleX: s === 3 ? 1 : 0 }))} transition={move({ delay: 0.35 + 3 * stagger })} />
        <text className="fig-tag is-live" x="100" y={LIMIT_Y + 12} textAnchor="end">limit 3</text>
      </motion.g>
      <motion.text className="fig-tag is-warn" x="12" y="206"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move({ delay: 0.35 + 5 * stagger + slow })}>
        rejected · retry later
      </motion.text>
    </g>
  )
}
