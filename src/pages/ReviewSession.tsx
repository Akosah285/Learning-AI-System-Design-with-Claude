import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useProgressStore } from '../store/progressStore'
import { describeNextReview, dueItems, localDay, nextDueDate, REVIEW_SESSION_SIZE } from '../utils/spacedReview'
import { findReviewQuestion, hasReviewQuestion, type ReviewQuestion } from '../utils/reviewQuestions'
import { scoreQuestion } from '../utils/quizScoring'
import { motionTokens, springs } from '../utils/motionTokens'
import { MultipleChoiceQ } from '../components/quiz/MultipleChoiceQ'
import { FillBlankQ } from '../components/quiz/FillBlankQ'
import { DragMatchQ } from '../components/quiz/DragMatchQ'
import { AnswerFeedback } from '../components/quiz/AnswerFeedback'
import { Confetti } from '../components/quiz/Celebration'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import type { QuizQuestion, ReviewItem } from '../types'

const RETIRE_AFTER = 3

interface Card extends ReviewQuestion {
  item: ReviewItem
}

function dueCards(queue: Record<string, ReviewItem>): Card[] {
  return dueItems(queue, localDay())
    .flatMap(item => {
      const found = findReviewQuestion(item.questionId, item.box)
      return found ? [{ ...found, item }] : []
    })
    .slice(0, REVIEW_SESSION_SIZE)
}

function isAnswered(question: QuizQuestion, answer: unknown): boolean {
  if (question.type === 'multiple_choice') return typeof answer === 'number'
  if (question.type === 'fill_blank') return typeof answer === 'string' && answer.trim() !== ''
  return typeof answer === 'object' && answer !== null && Object.keys(answer).length === question.pairs.length
}

function queueOutlook(queue: Record<string, ReviewItem>): string {
  const next = nextDueDate(queue)
  if (!next) return 'Your review queue is empty. Missed questions from lessons and quizzes will show up here.'
  return `${describeNextReview({ questionId: '', lessonId: '', box: 1, dueDate: next }, localDay())}.`
}

function BoxMeter({ box }: { box: number }) {
  return (
    <span className="wb-box-meter">
      <span aria-hidden="true">
        {Array.from({ length: RETIRE_AFTER }, (_, index) => <i key={index} className={index < box ? 'is-filled' : undefined} />)}
      </span>
      Step {box} of {RETIRE_AFTER}
    </span>
  )
}

function ReviewRound({ onRestart }: { onRestart: () => void }) {
  const recordReviewResult = useProgressStore(s => s.recordReviewResult)
  const queue = useProgressStore(s => s.progress.reviewQueue)
  const [cards] = useState(() => dueCards(useProgressStore.getState().progress.reviewQueue))
  const [position, setPosition] = useState(0)
  const [answer, setAnswer] = useState<unknown>(undefined)
  const [outcome, setOutcome] = useState<{ correct: boolean; schedule: string } | null>(null)
  const [recalled, setRecalled] = useState(0)
  const [finished, setFinished] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const summaryRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => { if (position > 0) cardRef.current?.focus({ preventScroll: true }) }, [position])
  useEffect(() => { if (finished) summaryRef.current?.focus({ preventScroll: true }) }, [finished])

  if (cards.length === 0) {
    return (
      <section className="wb-review-card wb-review-summary" aria-labelledby="review-empty">
        <h2 id="review-empty">Nothing due right now</h2>
        <p>{queueOutlook(queue)}</p>
        <Link className="wb-primary" to="/">Back to course overview <Icon name="arrow" /></Link>
      </section>
    )
  }

  if (finished) {
    const moreDue = dueItems(queue, localDay()).filter(item => hasReviewQuestion(item.questionId)).length
    return (
      <motion.section className="wb-review-card wb-review-summary" aria-labelledby="review-complete"
        initial={{ opacity: 0, y: motionTokens.distance.sm }} animate={{ opacity: 1, y: 0 }} transition={springs.gentle}>
        {recalled === cards.length && <Confetti />}
        <h2 id="review-complete" ref={summaryRef} tabIndex={-1}>Review complete</h2>
        <p className="wb-review-score">{`${recalled} of ${cards.length} recalled`}</p>
        <p>{moreDue > 0 ? `${moreDue} more ${moreDue === 1 ? 'question is' : 'questions are'} due today.` : queueOutlook(queue)}</p>
        <div className="wb-review-actions">
          {moreDue > 0 && <Button variant="secondary" onClick={onRestart}>Review the next set</Button>}
          <Link className="wb-primary" to="/">Back to course overview <Icon name="arrow" /></Link>
        </div>
      </motion.section>
    )
  }

  const card = cards[position]
  const question = card.question
  const last = position === cards.length - 1

  const check = () => {
    const correct = scoreQuestion(question, answer)
    const next = recordReviewResult(card.item.questionId, correct)
    setOutcome({ correct, schedule: describeNextReview(next, localDay()) })
    if (correct) setRecalled(count => count + 1)
  }

  const advance = () => {
    if (last) {
      setFinished(true)
      return
    }
    setPosition(index => index + 1)
    setAnswer(undefined)
    setOutcome(null)
  }

  return (
    <motion.section key={card.item.questionId} ref={cardRef} tabIndex={-1} aria-label="Review question" className="wb-review-card"
      initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}>
      <div className="wb-review-progress">
        <span>Question {position + 1} of {cards.length}</span>
        <BoxMeter box={card.item.box} />
      </div>
      <p className="wb-review-source">From <Link to={`/lesson/${card.lessonId}`}>{card.lessonTitle}</Link></p>

      {question.type === 'multiple_choice' && (
        <MultipleChoiceQ question={question} selected={typeof answer === 'number' ? answer : null} submitted={!!outcome} onSelect={setAnswer} />
      )}
      {question.type === 'fill_blank' && (
        <FillBlankQ question={question} answer={typeof answer === 'string' ? answer : ''} submitted={!!outcome} onAnswer={setAnswer} />
      )}
      {question.type === 'drag_match' && (
        <DragMatchQ question={question} matches={(answer as Record<string, string>) ?? {}} submitted={!!outcome} onMatch={setAnswer} />
      )}

      <AnimatePresence>
        {outcome && (
          <AnswerFeedback key="feedback" correct={outcome.correct} explanation={question.explanation} notes={[outcome.schedule]} />
        )}
      </AnimatePresence>

      <div className="wb-review-actions">
        {outcome
          ? <Button onClick={advance}>{last ? 'Finish review' : 'Next question'} <Icon name="arrow" /></Button>
          : <Button onClick={check} disabled={!isAnswered(question, answer)}>Check answer</Button>}
      </div>
    </motion.section>
  )
}

export function ReviewSession() {
  const [round, setRound] = useState(0)

  useEffect(() => { window.scrollTo(0, 0) }, [round])

  return (
    <article className="wb-lesson wb-review-page">
      <div className="wb-breadcrumb"><Link to="/">Course overview</Link><span>/</span><span>Spaced review</span></div>
      <header className="wb-lesson-header">
        <div className="wb-page-index"><span /> Recall practice</div>
        <h1>Spaced review</h1>
        <p>Missed questions come back after 1, 3, and 7 days. Recall one three times in a row and it leaves the rotation.</p>
      </header>
      <ReviewRound key={round} onRestart={() => setRound(count => count + 1)} />
    </article>
  )
}
