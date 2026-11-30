import { motion } from 'framer-motion'
import type { MCQQuestion } from '../../types/lesson'

interface Props {
  question: MCQQuestion
  selected: number | null
  submitted: boolean
  onSelect: (index: number) => void
}

export function MultipleChoiceQ({ question, selected, submitted, onSelect }: Props) {
  return (
    <div>
      <p style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', lineHeight: 1.6 }}>{question.prompt}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {question.options.map((opt, i) => {
          const isSelected = selected === i
          const isCorrect = i === question.correctIndex
          let bg = 'var(--surface-2)'
          let border = 'var(--border)'
          if (submitted) {
            if (isCorrect) { bg = 'rgba(34,197,94,0.12)'; border = 'rgba(34,197,94,0.5)' }
            else if (isSelected) { bg = 'rgba(239,68,68,0.12)'; border = 'rgba(239,68,68,0.5)' }
          } else if (isSelected) { bg = 'var(--blue-glow)'; border = 'var(--blue)' }
          return (
            <motion.button key={i} whileTap={!submitted ? { scale: 0.98 } : {}} disabled={submitted}
              onClick={() => onSelect(i)} aria-label={opt} aria-pressed={isSelected} style={{
                background: bg, border: `1px solid ${border}`, borderRadius: '10px',
                padding: '0.7rem 1rem', textAlign: 'left', cursor: submitted ? 'default' : 'pointer',
                fontSize: '0.875rem', color: 'var(--text)', display: 'flex', alignItems: 'center',
                gap: '0.65rem', transition: 'border-color 0.15s, background-color 0.15s',
              }}>
              <span aria-hidden="true" style={{
                width: '22px', height: '22px', borderRadius: '50%',
                border: `2px solid ${isSelected ? 'var(--blue)' : 'var(--border)'}`,
                background: isSelected ? 'var(--blue)' : 'transparent',
                flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem', color: isSelected ? 'var(--bg)' : 'var(--muted)', fontWeight: 500,
              }}>
                {submitted && isCorrect ? '\u2713' : submitted && isSelected && !isCorrect ? '\u2717' : String.fromCharCode(65 + i)}
              </span>
              {opt}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
