import { useId } from 'react'
import { motion } from 'framer-motion'
import { motionTokens } from '../../../utils/motionTokens'
import { useScene } from './sceneMotion'

const CARD_X = 14
const CARD_W = 124
const CARD_H = 24
const CARD_GAP = 34
const CARD_TOP = 40
const QUERY = { x: 300, y: 80 }
const SEARCH_RADIUS = 84

const ARTICLES = [
  { title: 'Shipping zones', word: 'shipping', x: 240, y: 124, rank: 2, label: { x: 248, y: 128, anchor: 'start' } },
  { title: 'Reset password', word: 'password', x: 300, y: 176, rank: 3, label: { x: 292, y: 180, anchor: 'end' } },
  { title: 'Refund timing', word: 'refund', x: 296, y: 64, rank: 0, label: { x: 288, y: 60, anchor: 'end' } },
  { title: 'Return label', word: 'return', x: 320, y: 94, rank: 1, label: { x: 313, y: 111, anchor: 'end' } },
] as const

const cardY = (slot: number) => CARD_TOP + slot * CARD_GAP

export function EmbeddingSpaceFigure() {
  const { scene, at, move } = useScene()
  const clip = `embed-plane-${useId().replace(/:/g, '')}`

  return (
    <g>
      <defs>
        <clipPath id={clip}><rect x="190" y="28" width="160" height="176" rx="6" /></clipPath>
      </defs>

      <text className="fig-tag" x="12" y="16">text</text>
      <text className="fig-tag" x="161" y="16" textAnchor="middle">embed</text>
      <text className="fig-tag" x="190" y="16">vector space · 2-D sketch</text>

      <rect className="fig-plane" x="190" y="28" width="160" height="176" rx="6" />
      <path className="fig-faint" d="M270 36V196M198 116H342" strokeDasharray="2 4" />
      <rect className={`fig-gate${scene === 0 || scene === 1 ? ' is-live' : ''}`} x="150" y="28" width="22" height="176" rx="11" />
      <path className="fig-faint" d="M156 60h10M156 92h10M156 124h10M156 156h10" />

      {ARTICLES.map((article, slot) => {
        const isCandidate = article.rank < 3
        const isDim = scene === 1 || (scene === 2 && !isCandidate)
        return (
          <motion.g key={article.title} className={isDim ? 'is-dim' : undefined}
            {...at(s => ({
              opacity: s < 0 ? 0 : 1,
              y: s === 2 ? cardY(article.rank) - cardY(slot) : 0,
            }))}
            transition={move({ delay: scene === 2 ? 0.45 + article.rank * motionTokens.stagger : 0 })}>
            <rect className={`fig-card${scene === 2 && isCandidate ? ' is-hit' : ''}`}
              x={CARD_X} y={cardY(slot)} width={CARD_W} height={CARD_H} rx="4" />
            <text className="fig-text" x={CARD_X + 8} y={cardY(slot) + 16}>{article.title}</text>
            <motion.text className="fig-rank" x={CARD_X + CARD_W - 8} y={cardY(slot) + 16} textAnchor="end"
              {...at(s => ({ opacity: s === 2 && isCandidate ? 1 : 0 }))}
              transition={move({ delay: 0.7 + article.rank * motionTokens.stagger })}>
              {`#${article.rank + 1}`}
            </motion.text>
          </motion.g>
        )
      })}

      <g clipPath={`url(#${clip})`}>
        <motion.circle className="fig-ring" cx={QUERY.x} cy={QUERY.y} r={SEARCH_RADIUS}
          {...at(s => ({ scale: s === 2 ? 1 : 0.1, opacity: s === 2 ? 1 : 0 }))}
          transition={move({ duration: motionTokens.duration.slow })} />
      </g>

      {ARTICLES.map((article, slot) => (
        <g key={article.word}>
          <motion.circle className={`fig-dot${scene === 0 ? ' is-live' : ''}${scene === 2 && article.rank < 3 ? ' is-hit' : ''}`}
            cx={article.x} cy={article.y} r="5"
            {...at(s => s < 0
              ? { opacity: 0, x: CARD_X + CARD_W - article.x, y: cardY(slot) + CARD_H / 2 - article.y }
              : { opacity: 1, x: 0, y: 0 })}
            transition={move({ duration: motionTokens.duration.slow, delay: 0.1 + slot * motionTokens.stagger })} />
          <motion.text className="fig-word" x={article.label.x} y={article.label.y} textAnchor={article.label.anchor}
            {...at(s => ({ opacity: s < 0 ? 0 : 1 }))}
            transition={move({ delay: 0.6 + slot * motionTokens.stagger })}>
            {article.word}
          </motion.text>
        </g>
      ))}

      <motion.g {...at(s => ({ opacity: s >= 1 ? 1 : 0, y: s >= 1 ? 0 : 8 }))} transition={move()}>
        <rect className="fig-pill" x={CARD_X} y="186" width="130" height="26" rx="13" />
        <text className="fig-text" x={CARD_X + 9} y="203">Where is my refund?</text>
      </motion.g>
      <motion.circle className="fig-query" cx={QUERY.x} cy={QUERY.y} r="5.5"
        {...at(s => s >= 1
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: CARD_X + 130 - QUERY.x, y: 199 - QUERY.y })}
        transition={move({ duration: motionTokens.duration.slow, delay: 0.35 })} />

      <motion.text className="fig-tag is-note" x="12" y="230"
        {...at(s => ({ opacity: s === 2 ? 1 : 0 }))}
        transition={move({ delay: 1.1 })}>
        ranked candidates, not answers
      </motion.text>
    </g>
  )
}
