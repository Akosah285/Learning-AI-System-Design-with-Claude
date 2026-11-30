import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MultipleChoiceQ } from './MultipleChoiceQ'
import { FillBlankQ } from './FillBlankQ'
import { DragMatchQ } from './DragMatchQ'
import type { EndOfLessonQuiz, QuizQuestion } from '../../types/lesson'
import type { QuizAttempt } from '../../types/progress'

interface Props {
  quiz: EndOfLessonQuiz
  open: boolean
  onClose: () => void
  onComplete: (attempt: QuizAttempt) => void
  completionFocusId: string
}

function scoreQuestion(q: QuizQuestion, answer: unknown): boolean {
  if (answer === undefined || answer === null) return false
  switch (q.type) {
    case 'multiple_choice':
      return answer === q.correctIndex
    case 'fill_blank':
      return q.acceptedAnswers.some(a =>
        q.caseSensitive ? a === String(answer).trim() : a.toLowerCase() === String(answer).trim().toLowerCase()
      )
    case 'drag_match': {
      if (typeof answer !== 'object') return false
      const m = answer as Record<string, string>
      return q.pairs.every(p => m[p.left] === p.right)
    }
    default:
      return false
  }
}

export function QuizModal({ quiz, open, onClose, onComplete, completionFocusId }: Props) {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<number, unknown>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const q = quiz.questions[currentQ]
  const total = quiz.questions.length

  const setAnswer = useCallback((val: unknown) => {
    setAnswers(prev => ({ ...prev, [currentQ]: val }))
  }, [currentQ])

  const handleSubmitAll = () => {
    setSubmitted(true)
    setTimeout(() => setShowResults(true), 1500)
  }

  const totalPoints = quiz.questions.reduce((s, q) => s + q.points, 0)
  const earnedPoints = quiz.questions.reduce((s, q, i) => {
    return s + (scoreQuestion(q, answers[i]) ? q.points : 0)
  }, 0)
  const scorePercent = Math.round((earnedPoints / totalPoints) * 100)
  const passed = scorePercent >= quiz.passingScore

  const handleFinish = () => {
    const attempt: QuizAttempt = {
      attemptedAt: new Date().toISOString(),
      score: scorePercent,
      passed,
      answers: Object.fromEntries(
        Object.entries(answers).map(([k, v]) => [quiz.questions[parseInt(k)]?.id ?? k, String(v)])
      ),
    }
    onComplete(attempt)
    setCurrentQ(0); setAnswers({}); setSubmitted(false); setShowResults(false)
  }

  return (
    <Modal open={open} label="Lesson quiz" fallbackFocusId={completionFocusId} onClose={!submitted ? onClose : undefined} maxWidth="600px">
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 500 }}>Lesson quiz</h2>
          {!submitted && (
            <button onClick={onClose} className="wb-icon-button" aria-label="Close quiz"><Icon name="close" /></button>
          )}
        </div>

        <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
          {quiz.questions.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: '4px', borderRadius: '2px',
              background: i === currentQ ? 'var(--blue)'
                : submitted && scoreQuestion(quiz.questions[i], answers[i]) ? 'var(--green)'
                : submitted ? 'var(--red)'
                : answers[i] !== undefined ? 'var(--purple)' : 'var(--border)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {!showResults ? (
          <>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '1rem' }}>
              Question {currentQ + 1} of {total}
              {q && <span style={{ marginLeft: '0.5rem' }}>{q.points} point{q.points > 1 ? 's' : ''}</span>}
            </p>

            <AnimatePresence mode="wait">
              <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.15 }}>
                {q?.type === 'multiple_choice' && (
                  <MultipleChoiceQ question={q} selected={answers[currentQ] as number | null ?? null} submitted={submitted} onSelect={setAnswer} />
                )}
                {q?.type === 'fill_blank' && (
                  <FillBlankQ question={q} answer={String(answers[currentQ] ?? '')} submitted={submitted} onAnswer={setAnswer} />
                )}
                {q?.type === 'drag_match' && (
                  <DragMatchQ question={q} matches={(answers[currentQ] as Record<string, string>) ?? {}} submitted={submitted} onMatch={setAnswer} />
                )}

                {submitted && q && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{
                    marginTop: '1rem', padding: '0.75rem',
                    background: scoreQuestion(q, answers[currentQ]) ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                    border: `1px solid ${scoreQuestion(q, answers[currentQ]) ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
                    borderRadius: '8px',
                  }}>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: scoreQuestion(q, answers[currentQ]) ? 'var(--green)' : 'var(--red)', marginBottom: '0.3rem' }}>
                      {scoreQuestion(q, answers[currentQ]) ? '\u2713 Correct' : '\u2717 Incorrect'}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>{q.explanation}</p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'space-between' }}>
              <Button variant="secondary" size="sm" onClick={() => setCurrentQ(c => c - 1)} disabled={currentQ === 0}><Icon name="back" /> Previous</Button>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {currentQ < total - 1 && <Button size="sm" onClick={() => setCurrentQ(c => c + 1)}>Next <Icon name="arrow" /></Button>}
                {currentQ === total - 1 && !submitted && <Button size="sm" onClick={handleSubmitAll}>Submit answers</Button>}
                {submitted && currentQ === total - 1 && <Button size="sm" onClick={() => setShowResults(true)}>See results <Icon name="arrow" /></Button>}
              </div>
            </div>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div className="wb-result-icon"><Icon name={passed ? 'check' : 'book'} /></div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 500, marginBottom: '0.5rem' }}>{scorePercent}%</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>{earnedPoints} / {totalPoints} points</p>
            <p style={{ fontSize: '0.9rem', fontWeight: 600, color: passed ? 'var(--green)' : 'var(--amber)', marginBottom: '1.5rem' }}>
              {passed ? 'Quiz passed' : `You need ${quiz.passingScore}% to pass. Review the lesson and try again.`}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem', textAlign: 'left' }}>
              {quiz.questions.map((qq, i) => {
                const correct = scoreQuestion(qq, answers[i])
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.4rem 0.6rem', borderRadius: '6px', background: 'var(--surface-2)',
                  }}>
                    <span style={{ color: correct ? 'var(--green)' : 'var(--red)', fontWeight: 700, fontSize: '0.8rem' }}>{correct ? '\u2713' : '\u2717'}</span>
                    <span style={{ flex: 1, fontSize: '0.8rem', color: 'var(--text)' }}>Q{i + 1}: {qq.prompt.slice(0, 60)}{qq.prompt.length > 60 ? '...' : ''}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{correct ? qq.points : 0}/{qq.points}</span>
                  </div>
                )
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              {!passed && <Button variant="secondary" onClick={() => { setCurrentQ(0); setAnswers({}); setSubmitted(false); setShowResults(false) }}>Retry quiz</Button>}
              <Button onClick={handleFinish}>{passed ? 'Continue' : 'Close'}</Button>
            </div>
          </motion.div>
        )}
      </div>
    </Modal>
  )
}
