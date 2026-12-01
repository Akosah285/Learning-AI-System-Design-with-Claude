import type { FillBlankQuestion } from '../../types/lesson'
import { isAcceptedAnswer } from '../../utils/quizScoring'

interface Props {
  question: FillBlankQuestion
  answer: string
  submitted: boolean
  onAnswer: (val: string) => void
}

export function FillBlankQ({ question, answer, submitted, onAnswer }: Props) {
  const isCorrect = submitted && isAcceptedAnswer(question.acceptedAnswers, question.caseSensitive, answer)

  return (
    <div>
      <p style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', lineHeight: 1.6 }}>{question.prompt}</p>
      <input type="text" value={answer} disabled={submitted} onChange={e => onAnswer(e.target.value)}
        aria-label="Your answer" placeholder="Type your answer" autoComplete="off" spellCheck={false} style={{
          width: '100%', padding: '0.7rem 1rem', background: 'var(--surface-2)',
          border: `1px solid ${submitted ? (isCorrect ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)') : 'var(--border)'}`,
          borderRadius: '10px', color: 'var(--text)', fontSize: '0.9rem',
          fontFamily: "'Roboto Mono', monospace",
        }}
      />
      {submitted && !isCorrect && (
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
          Accepted: {question.acceptedAnswers.join(' or ')}
        </p>
      )}
    </div>
  )
}
