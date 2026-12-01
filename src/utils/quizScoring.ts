import type { QuizQuestion } from '../types/lesson'

export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[-_\u2010-\u2015/]/g, ' ')
    .replace(/[.,;:!?'"`()[\]{}\u2018\u2019\u201c\u201d]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function isAcceptedAnswer(acceptedAnswers: string[], caseSensitive: boolean, answer: string): boolean {
  if (caseSensitive) return acceptedAnswers.some(accepted => accepted.trim() === answer.trim())
  const normalized = normalizeAnswer(answer)
  return normalized !== '' && acceptedAnswers.some(accepted => normalizeAnswer(accepted) === normalized)
}

export function scoreQuestion(question: QuizQuestion, answer: unknown): boolean {
  if (answer === undefined || answer === null) return false
  switch (question.type) {
    case 'multiple_choice':
      return answer === question.correctIndex
    case 'fill_blank':
      return isAcceptedAnswer(question.acceptedAnswers, question.caseSensitive, String(answer))
    case 'drag_match': {
      if (typeof answer !== 'object') return false
      const matches = answer as Record<string, string>
      return question.pairs.every(pair => matches[pair.left] === pair.right)
    }
    default:
      return false
  }
}

export function serializeAnswer(answer: unknown): string {
  return typeof answer === 'object' && answer !== null ? JSON.stringify(answer) : String(answer)
}
