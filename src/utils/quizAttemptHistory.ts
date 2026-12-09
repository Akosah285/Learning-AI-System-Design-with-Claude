import { MAX_QUIZ_ATTEMPTS_PER_LESSON, type QuizAttempt } from '../types'

function isQuizAttempt(value: unknown): value is QuizAttempt {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const attempt = value as Record<string, unknown>
  const answers = attempt.answers
  return typeof attempt.attemptedAt === 'string'
    && !Number.isNaN(Date.parse(attempt.attemptedAt))
    && new Date(attempt.attemptedAt).toISOString() === attempt.attemptedAt
    && typeof attempt.score === 'number'
    && Number.isFinite(attempt.score)
    && attempt.score >= 0
    && attempt.score <= 100
    && typeof attempt.passed === 'boolean'
    && typeof answers === 'object'
    && answers !== null
    && !Array.isArray(answers)
    && Object.values(answers).every(answer =>
      typeof answer === 'string' || (Array.isArray(answer) && answer.every(item => typeof item === 'string')))
}

export function retainRecentQuizAttempts(attempts: unknown): QuizAttempt[] {
  if (!Array.isArray(attempts)) return []
  return attempts.filter(isQuizAttempt).slice(-MAX_QUIZ_ATTEMPTS_PER_LESSON)
}

export function appendQuizAttempt(attempts: QuizAttempt[], attempt: QuizAttempt): QuizAttempt[] {
  return retainRecentQuizAttempts([...attempts, attempt])
}
