import { motion } from 'framer-motion'
import { motionTokens } from '../../../utils/motionTokens'
import { useScene } from './sceneMotion'

const DOC = { x: 14, y: 35 }
const CHUNK = { w: 28, h: 14 }
const ROW_Y = 50
const SLOT_COLUMNS = [262, 304]
const SLOT_ROWS = [44, 70, 96, 122]
const FILED = [
  { rowX: 70, slot: { x: SLOT_COLUMNS[1], y: SLOT_ROWS[1] } },
  { rowX: 104, slot: { x: SLOT_COLUMNS[0], y: SLOT_ROWS[2] } },
  { rowX: 138, slot: { x: SLOT_COLUMNS[1], y: SLOT_ROWS[3] } },
]
const EARLIER = [
  { x: SLOT_COLUMNS[0], y: SLOT_ROWS[0] }, { x: SLOT_COLUMNS[1], y: SLOT_ROWS[0] },
  { x: SLOT_COLUMNS[0], y: SLOT_ROWS[1] }, { x: SLOT_COLUMNS[1], y: SLOT_ROWS[2] },
  { x: SLOT_COLUMNS[0], y: SLOT_ROWS[3] },
]
const PASSAGES = [
  { label: 'p1', from: FILED[0].slot, x: 20 },
  { label: 'p2', from: FILED[1].slot, x: 88 },
]
const PASSAGE_Y = 220
const PILL = { x: 12, y: 128, w: 132, h: 26 }
const PILL_IN_INPUT = { x: 20, y: 188 }

const fade = (s: number, live: boolean) => ({ opacity: s < 0 ? 0 : live ? 1 : 0.4 })

export function RagRequestFigure() {
  const { scene, at, move } = useScene()
  const { stagger } = motionTokens

  return (
    <g>
      <text className="fig-tag" x="12" y="16">ahead of time</text>
      <text className="fig-tag" x="250" y="16">index</text>
      <path className="fig-faint" d="M12 106H236" strokeDasharray="2 4" />
      <text className="fig-tag" x="12" y="124">per request</text>

      <motion.g {...at(s => fade(s, s === 0))} transition={move()}>
        <rect className="fig-faint-box" x={DOC.x + 5} y={DOC.y - 5} width="34" height="44" rx="3" />
        <rect className="fig-card" x={DOC.x} y={DOC.y} width="34" height="44" rx="3" />
        <path className="fig-faint" d="M20 47h20M20 55h22M20 63h16M20 71h20" />
        <text className="fig-tag" x={DOC.x} y="96">article</text>
        <text className="fig-tag" x="70" y="42">chunks</text>
        {FILED.map(chunk => (
          <rect key={chunk.rowX} className="fig-ghost" x={chunk.rowX} y={ROW_Y} width={CHUNK.w} height={CHUNK.h} rx="3" />
        ))}
        <path className="fig-line" d="M54 57h10M172 57h70m-5-4 5 4-5 4" />
      </motion.g>

      <rect className={`fig-plane${scene === 0 || scene === 1 ? ' is-live' : ''}`} x="250" y="28" width="98" height="116" rx="8" />
      {EARLIER.map(slot => (
        <motion.rect key={`${slot.x}-${slot.y}`} className="fig-slot" x={slot.x} y={slot.y} width={32} height={CHUNK.h} rx="3"
          {...at(s => ({ opacity: s < 0 ? 0 : 1 }))} transition={move()} />
      ))}
      {FILED.map((chunk, index) => {
        const dx = chunk.rowX - chunk.slot.x
        const dy = ROW_Y - chunk.slot.y
        const fromDocX = DOC.x + 6 - chunk.slot.x
        const fromDocY = DOC.y + 14 - chunk.slot.y
        return (
          <motion.rect key={chunk.rowX} className={`fig-chunk${scene === 0 ? ' is-live' : ''}`}
            x={chunk.slot.x} y={chunk.slot.y} width={32} height={CHUNK.h} rx="3"
            {...at(s => s < 0
              ? { opacity: 0, x: fromDocX, y: fromDocY }
              : { opacity: [0, 1, 1, 1], x: [fromDocX, dx, dx, 0], y: [fromDocY, dy, dy, 0] })}
            transition={move({
              duration: motionTokens.duration.slow * 2.4,
              times: [0, 0.35, 0.6, 1],
              delay: 0.1 + index * stagger,
            })} />
        )
      })}
      {PASSAGES.map(passage => (
        <motion.rect key={passage.label} className="fig-hit-ring" x={passage.from.x - 2} y={passage.from.y - 2}
          width={36} height={CHUNK.h + 4} rx="4"
          {...at(s => ({ opacity: s === 1 ? 1 : s > 1 ? 0.35 : 0 }))}
          transition={move({ delay: 0.55 })} />
      ))}

      <motion.path className={`fig-flow${scene === 1 ? ' is-live' : ''}`}
        d={`M${PILL.x + PILL.w} ${PILL.y + PILL.h / 2}C200 141 212 112 246 112`}
        {...at(s => ({ pathLength: s >= 1 ? 1 : 0, opacity: s === 1 ? 1 : 0 }))}
        transition={move({ delay: scene === 1 ? 0.25 : 0 })} />

      <motion.rect className={`fig-plane${scene === 2 ? ' is-live' : ''}`} x="12" y="168" width="184" height="80" rx="8"
        {...at(s => fade(s, s >= 2))} transition={move()} />
      <motion.text className="fig-tag" x="20" y="183" {...at(s => fade(s, s >= 2))} transition={move()}>model input</motion.text>

      <motion.g
        {...at(s => s < 1
          ? { opacity: 0, x: 0, y: 8 }
          : s === 1
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 1, x: PILL_IN_INPUT.x - PILL.x, y: PILL_IN_INPUT.y - PILL.y })}
        transition={move()}>
        <rect className="fig-pill" x={PILL.x} y={PILL.y} width={PILL.w} height={PILL.h} rx="13" />
        <text className="fig-text" x={PILL.x + 9} y={PILL.y + 17}>Where is my refund?</text>
      </motion.g>

      {PASSAGES.map((passage, index) => (
        <motion.g key={passage.label}
          {...at(s => s < 2
            ? { opacity: 0, x: passage.from.x - passage.x, y: passage.from.y - PASSAGE_Y }
            : { opacity: 1, x: 0, y: 0 })}
          transition={move({ duration: motionTokens.duration.slow, delay: 0.25 + index * stagger })}>
          <rect className="fig-passage" x={passage.x} y={PASSAGE_Y} width="60" height="18" rx="3" />
          <text className="fig-code" x={passage.x + 8} y={PASSAGE_Y + 13}>{passage.label}</text>
        </motion.g>
      ))}
      {PASSAGES.map(passage => (
        <motion.rect key={passage.label} className="fig-hit-ring" x={passage.x - 3} y={PASSAGE_Y - 3} width="66" height="24" rx="5"
          {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move({ delay: 1.15 })} />
      ))}

      <motion.g {...at(s => fade(s, s === 3))} transition={move()}>
        <path className="fig-line" d="M198 208h12m-4-4 4 4-4 4M264 208h10m-4-4 4 4-4 4" />
        <rect className={`fig-card${scene === 3 ? ' is-live' : ''}`} x="214" y="188" width="48" height="40" rx="8" />
        <text className="fig-code" x="238" y="212" textAnchor="middle">model</text>
        <text className="fig-tag" x="278" y="162">answer</text>
        <rect className="fig-card" x="278" y="168" width="70" height="80" rx="6" />
      </motion.g>
      <motion.circle className="fig-query" cx="198" cy="208" r="4"
        {...at(s => s === 3 ? { x: [0, 80], opacity: [0, 1, 1, 0] } : { x: 0, opacity: 0 })}
        transition={move({ duration: motionTokens.duration.slow, delay: 0.1 })} />
      {['M286 186H338', 'M286 198H332', 'M286 210H320'].map((d, index) => (
        <motion.path key={d} className="fig-ink-line" d={d}
          {...at(s => ({ pathLength: s === 3 ? 1 : 0, opacity: s === 3 ? 1 : 0 }))}
          transition={move({ delay: 0.55 + index * stagger })} />
      ))}
      {PASSAGES.map((passage, index) => (
        <motion.g key={passage.label} {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move({ delay: 1.15 })}>
          <rect className="fig-cite" x={286 + index * 26} y="222" width="22" height="16" rx="3" />
          <text className="fig-code is-live" x={297 + index * 26} y="234" textAnchor="middle">{passage.label}</text>
        </motion.g>
      ))}
    </g>
  )
}
