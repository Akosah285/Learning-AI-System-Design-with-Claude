import { LESSONS } from '../data/lessons'
import type { InlineQuizQuestion, QuizQuestion } from '../types/lesson'
import { seededShuffle } from './seededShuffle'

export interface ReviewQuestion {
  question: QuizQuestion
  lessonId: string
  lessonTitle: string
}

const REVIEW_POINTS = 10

function fromInline(question: InlineQuizQuestion): QuizQuestion {
  if (question.type === 'multiple_choice' && question.options) {
    return {
      id: question.id, type: 'multiple_choice', prompt: question.prompt, options: question.options,
      correctIndex: question.options.indexOf(question.correctAnswer), explanation: question.explanation, points: REVIEW_POINTS,
    }
  }
  return {
    id: question.id, type: 'fill_blank', prompt: question.prompt, acceptedAnswers: [question.correctAnswer],
    caseSensitive: false, explanation: question.explanation, points: REVIEW_POINTS,
  }
}

let index: Map<string, ReviewQuestion> | null = null

function reviewIndex(): Map<string, ReviewQuestion> {
  if (index) return index
  index = new Map()
  for (const lesson of Object.values(LESSONS)) {
    const source = { lessonId: lesson.meta.id, lessonTitle: lesson.meta.title }
    for (const block of lesson.blocks) {
      if (block.type === 'inline_quiz') index.set(block.question.id, { ...source, question: fromInline(block.question) })
    }
    for (const question of lesson.quiz.questions) index.set(question.id, { ...source, question })
  }
  return index
}

export function hasReviewQuestion(questionId: string): boolean {
  return reviewIndex().has(questionId)
}

/** Looks up a question for review; multiple-choice options are reordered per box so recall doesn't rely on position. */
export function findReviewQuestion(questionId: string, box: number): ReviewQuestion | null {
  const found = reviewIndex().get(questionId)
  if (!found || found.question.type !== 'multiple_choice') return found ?? null
  const correct = found.question.options[found.question.correctIndex]
  const options = seededShuffle(found.question.options, `${questionId}:${box}`)
  return { ...found, question: { ...found.question, options, correctIndex: options.indexOf(correct) } }
}
