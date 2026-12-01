import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { InlineQuizBlock as InlineQuizBlockType } from '../../../types/lesson'
import { Button } from '../../ui/Button'
import { AnswerFeedback } from '../../quiz/AnswerFeedback'
import { isAcceptedAnswer } from '../../../utils/quizScoring'
import { motionTokens, shakeKeyframes } from '../../../utils/motionTokens'

interface Props {
  block: InlineQuizBlockType
  lessonId: string
  /** Returns the XP earned for this answer. */
  onAnswer?: (blockId: string, questionId: string, correct: boolean) => number
}

export function InlineQuizBlock({ block, lessonId: _lessonId, onAnswer }: Props) {
  const [selected, setSelected] = useState<string>('')
  const [submitted, setSubmitted] = useState(false)
  const [xpEarned, setXpEarned] = useState(0)
  const q = block.question
  const isCorrectAnswer = (input: string) =>
    q.type === 'fill_blank' ? isAcceptedAnswer([q.correctAnswer], false, input) : input === q.correctAnswer
  const correct = submitted && isCorrectAnswer(selected)

  const handleSubmit = () => {
    if (!selected) return
    setSubmitted(true)
    setXpEarned(onAnswer?.(block.id, q.id, isCorrectAnswer(selected)) ?? 0)
  }

  return (
    <motion.section aria-label="Check your understanding"
      className={`wb-inline-check${submitted ? (correct ? ' is-correct' : ' is-incorrect') : ''}`}
      animate={{ x: submitted && !correct ? shakeKeyframes : 0 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.linear }}
      style={{
        margin: '1.25rem 0', background: 'var(--surface-2)',
        border: `1px solid ${submitted ? (correct ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)') : 'var(--border)'}`,
        borderRadius: '12px', padding: '1.25rem', transition: 'border-color 0.3s',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--muted)' }}>
          Check your understanding
        </span>
      </div>

      <p style={{ fontWeight: 500, marginBottom: '1rem', fontSize: '0.925rem' }}>{q.prompt}</p>

      {q.type === 'multiple_choice' && q.options ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          {q.options.map(opt => {
            const isSelected = selected === opt
            const isCorrectOpt = opt === q.correctAnswer
            let bg = 'var(--surface)'
            let border = 'var(--border)'
            if (submitted) {
              if (isCorrectOpt) { bg = 'rgba(34,197,94,0.1)'; border = 'rgba(34,197,94,0.5)' }
              else if (isSelected && !isCorrectOpt) { bg = 'rgba(239,68,68,0.1)'; border = 'rgba(239,68,68,0.5)' }
            } else if (isSelected) { bg = 'var(--blue-glow)'; border = 'var(--blue)' }
            return (
              <button key={opt} disabled={submitted} onClick={() => setSelected(opt)} aria-pressed={isSelected} style={{
                background: bg, border: `1px solid ${border}`, borderRadius: '8px',
                padding: '0.6rem 0.9rem', textAlign: 'left',
                cursor: submitted ? 'default' : 'pointer', fontSize: '0.875rem',
                color: 'var(--text)', transition: 'border-color 0.15s, background-color 0.15s',
                display: 'flex', alignItems: 'center', gap: '0.5rem',
              }}>
                <span aria-hidden="true" className="wb-answer-mark">{submitted && isCorrectOpt ? '✓' : null}</span>
                {opt}
              </button>
            )
          })}
        </div>
      ) : (
        <input type="text" disabled={submitted} value={selected} onChange={e => setSelected(e.target.value)}
          aria-label={q.prompt} placeholder="Your answer" onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
          style={{
            width: '100%', padding: '0.6rem 0.9rem', background: 'var(--surface)',
            border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)',
            fontSize: '0.875rem', marginBottom: '1rem', fontFamily: "'Roboto Mono', monospace",
          }}
        />
      )}

      {!submitted && <Button size="sm" onClick={handleSubmit} disabled={!selected}>Check answer</Button>}

      <AnimatePresence>
        {submitted && (
          <AnswerFeedback key="feedback" correct={correct} explanation={q.explanation} xp={xpEarned}
            notes={correct ? [] : ['This question comes back for review tomorrow.']} />
        )}
      </AnimatePresence>
    </motion.section>
  )
}
