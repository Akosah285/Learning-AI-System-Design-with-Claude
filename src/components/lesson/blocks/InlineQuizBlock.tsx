import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { InlineQuizBlock as InlineQuizBlockType } from '../../../types/lesson'
import { Button } from '../../ui/Button'

interface Props {
  block: InlineQuizBlockType
  lessonId: string
  onAnswer?: (blockId: string, correct: boolean) => void
}

export function InlineQuizBlock({ block, lessonId: _lessonId, onAnswer }: Props) {
  const [selected, setSelected] = useState<string>('')
  const [submitted, setSubmitted] = useState(false)
  const q = block.question
  const isCorrectAnswer = (input: string) =>
    q.type === 'fill_blank'
      ? input.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()
      : input === q.correctAnswer
  const correct = submitted && isCorrectAnswer(selected)

  const handleSubmit = () => {
    if (!selected) return
    setSubmitted(true)
    onAnswer?.(block.id, isCorrectAnswer(selected))
  }

  return (
    <section aria-label="Check your understanding" style={{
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
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%',
                  border: `2px solid ${isSelected || (submitted && isCorrectOpt) ? 'var(--blue)' : 'var(--border)'}`,
                  background: isSelected ? 'var(--blue)' : 'transparent',
                  flexShrink: 0, display: 'inline-block',
                }} />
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
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{
            marginTop: '0.75rem', padding: '0.75rem', borderRadius: '8px',
            background: correct ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${correct ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
          }}>
            <p role="status" style={{ fontSize: '0.85rem', fontWeight: 500, color: correct ? 'var(--green)' : 'var(--red)', marginBottom: '0.4rem' }}>
              {correct ? 'Correct' : 'Incorrect'}
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.6 }}>{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
