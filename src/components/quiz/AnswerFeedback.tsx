import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { motionTokens, springs } from '../../utils/motionTokens'
import { Burst, CheckDraw, CrossMark, XpChip } from './Celebration'

interface Props {
  correct: boolean
  explanation: string
  xp?: number
  notes?: ReactNode[]
}

export function AnswerFeedback({ correct, explanation, xp = 0, notes = [] }: Props) {
  return (
    <motion.div className={`wb-feedback ${correct ? 'is-correct' : 'is-incorrect'}`}
      initial={{ opacity: 0, y: motionTokens.distance.sm }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: motionTokens.distance.sm }} transition={springs.gentle}>
      <div className="wb-feedback-head">
        <span className="wb-feedback-mark">
          {correct ? <><Burst /><CheckDraw /></> : <CrossMark />}
        </span>
        <p role="status">{correct ? 'Correct' : 'Incorrect'}</p>
        {xp > 0 && <XpChip xp={xp} />}
      </div>
      <p className="wb-feedback-body">{explanation}</p>
      {notes.map((note, index) => <p key={index} className="wb-feedback-note">{note}</p>)}
    </motion.div>
  )
}
