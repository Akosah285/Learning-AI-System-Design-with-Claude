import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { MultipleChoiceQ } from './MultipleChoiceQ'
import { FillBlankQ } from './FillBlankQ'
import { DragMatchQ } from './DragMatchQ'
import { AnswerFeedback } from './AnswerFeedback'
import { Confetti, ScoreRing } from './Celebration'
import type { EndOfLessonQuiz } from '../../types/lesson'
import type { QuizAttempt } from '../../types/progress'
import { scoreQuestion, serializeAnswer } from '../../utils/quizScoring'
import { motionTokens, springs } from '../../utils/motionTokens'

interface Props {
  quiz: EndOfLessonQuiz
  open: boolean
  onClose: () => void
  onComplete: (attempt: QuizAttempt) => void
  /** Called once per submission with the IDs of every question answered wrongly or left blank. */
  onSubmitted?: (missedQuestionIds: string[]) => void
  completionFocusId: string
}

const RESULTS_DELAY_MS = 1500

const breakdownList = {
  hidden: {},
  visible: { transition: { staggerChildren: motionTokens.listStagger, delayChildren: motionTokens.duration.normal } },
}
const breakdownRow = {
  hidden: { opacity: 0, y: motionTokens.distance.sm },
  visible: { opacity: 1, y: 0, transition: springs.gentle },
}

export function QuizModal({ quiz, open, onClose, onComplete, onSubmitted, completionFocusId }: Props) {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<number, unknown>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const resultsRef = useRef<HTMLElement>(null)

  const q = quiz.questions[currentQ]
  const total = quiz.questions.length

  const setAnswer = useCallback((val: unknown) => {
    setAnswers(prev => ({ ...prev, [currentQ]: val }))
  }, [currentQ])

  useEffect(() => {
    if (!submitted || showResults) return
    const timer = window.setTimeout(() => setShowResults(true), RESULTS_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [submitted, showResults])

  useEffect(() => {
    if (showResults) resultsRef.current?.focus({ preventScroll: true })
  }, [showResults])

  const results = quiz.questions.map((question, index) => scoreQuestion(question, answers[index]))
  const missedCount = results.filter(correct => !correct).length

  const handleSubmitAll = () => {
    setSubmitted(true)
    onSubmitted?.(quiz.questions.filter((_, index) => !results[index]).map(question => question.id))
  }

  const reset = () => { setCurrentQ(0); setAnswers({}); setSubmitted(false); setShowResults(false) }

  const totalPoints = quiz.questions.reduce((s, q) => s + q.points, 0)
  const earnedPoints = quiz.questions.reduce((s, q, i) => s + (results[i] ? q.points : 0), 0)
  const scorePercent = Math.round((earnedPoints / totalPoints) * 100)
  const passed = scorePercent >= quiz.passingScore

  const handleFinish = () => {
    const attempt: QuizAttempt = {
      attemptedAt: new Date().toISOString(),
      score: scorePercent,
      passed,
      answers: Object.fromEntries(
        Object.entries(answers).map(([k, v]) => [quiz.questions[parseInt(k)]?.id ?? k, serializeAnswer(v)])
      ),
    }
    onComplete(attempt)
    reset()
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
              background: i === currentQ && !showResults ? 'var(--blue)'
                : submitted && results[i] ? 'var(--green)'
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
                exit={{ opacity: 0, x: -20 }} transition={{ duration: motionTokens.duration.fast }}>
                {q?.type === 'multiple_choice' && (
                  <MultipleChoiceQ question={q} selected={answers[currentQ] as number | null ?? null} submitted={submitted} onSelect={setAnswer} />
                )}
                {q?.type === 'fill_blank' && (
                  <FillBlankQ question={q} answer={String(answers[currentQ] ?? '')} submitted={submitted} onAnswer={setAnswer} />
                )}
                {q?.type === 'drag_match' && (
                  <DragMatchQ question={q} matches={(answers[currentQ] as Record<string, string>) ?? {}} submitted={submitted} onMatch={setAnswer} />
                )}

                {submitted && q && <AnswerFeedback correct={results[currentQ]} explanation={q.explanation} />}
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
          <motion.section ref={resultsRef} tabIndex={-1} aria-label="Quiz results" className="wb-quiz-results"
            initial={{ opacity: 0, y: motionTokens.distance.sm }} animate={{ opacity: 1, y: 0 }} transition={springs.gentle}>
            {passed && <Confetti />}
            <ScoreRing percent={scorePercent} passed={passed} />
            <p className="wb-quiz-points">{earnedPoints} / {totalPoints} points</p>
            <p className={`wb-quiz-verdict ${passed ? 'is-passed' : 'is-short'}`}>
              {passed ? 'Quiz passed' : `You need ${quiz.passingScore}% to pass. Review the lesson and try again.`}
            </p>
            {missedCount > 0 && (
              <p className="wb-quiz-review-note">
                {missedCount === 1
                  ? '1 missed question comes back for review tomorrow.'
                  : `${missedCount} missed questions come back for review tomorrow.`}
              </p>
            )}

            <motion.ol className="wb-quiz-breakdown" variants={breakdownList} initial="hidden" animate="visible">
              {quiz.questions.map((qq, i) => (
                <motion.li key={qq.id} variants={breakdownRow} className={results[i] ? 'is-correct' : 'is-missed'}>
                  <span className="wb-quiz-breakdown-mark" aria-hidden="true">{results[i] ? '\u2713' : '\u2717'}</span>
                  <span className="wb-sr-only">{results[i] ? 'Correct: ' : 'Missed: '}</span>
                  <span className="wb-quiz-breakdown-prompt">Q{i + 1}: {qq.prompt.slice(0, 60)}{qq.prompt.length > 60 ? '...' : ''}</span>
                  <span className="wb-quiz-breakdown-points">{results[i] ? qq.points : 0}/{qq.points}</span>
                </motion.li>
              ))}
            </motion.ol>

            <div className="wb-quiz-actions">
              {!passed && <Button onClick={reset}>Retry quiz</Button>}
              <Button variant={passed ? 'primary' : 'secondary'} onClick={handleFinish}>{passed ? 'Continue' : 'Close'}</Button>
            </div>
          </motion.section>
        )}
      </div>
    </Modal>
  )
}
