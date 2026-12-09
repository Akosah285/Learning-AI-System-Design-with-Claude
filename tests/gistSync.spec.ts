import { expect, test } from '@playwright/test'
import type { UserProgress } from '../src/types'
import { isUserProgress, mergeProgress, validateProgressForSync } from '../src/utils/gistSync'
import { appendQuizAttempt } from '../src/utils/quizAttemptHistory'

const localProgress: UserProgress = {
  lessons: {
    ch01l01: {
      lessonId: 'ch01l01',
      startedAt: '2026-01-02T00:00:00.000Z',
      completedAt: null,
      quizAttempts: [{ attemptedAt: '2026-01-03T00:00:00.000Z', score: 60, passed: false, answers: { q1: 'a' } }],
      bestScore: 60,
      inlineAnswers: { block1: false },
    },
  },
  currentLessonId: 'ch01l01',
  streakDays: 2,
  lastActivityDate: '2026-01-03',
  totalXP: 20,
  reviewQueue: {
    q1: { questionId: 'q1', lessonId: 'ch01l01', box: 1, dueDate: '2026-01-04' },
  },
}

test('merges progress from two devices without losing completed lessons or quiz attempts', () => {
  const remote: UserProgress = {
    ...localProgress,
    lessons: {
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        startedAt: '2026-01-01T00:00:00.000Z',
        completedAt: '2026-01-05T00:00:00.000Z',
        quizAttempts: [
          ...localProgress.lessons.ch01l01.quizAttempts,
          { attemptedAt: '2026-01-06T00:00:00.000Z', score: 80, passed: true, answers: { q1: 'b' } },
        ],
        bestScore: 80,
        inlineAnswers: { block1: true, block2: true },
      },
    },
    streakDays: 5,
    lastActivityDate: '2026-01-06',
    totalXP: 30,
    reviewQueue: {
      q1: { questionId: 'q1', lessonId: 'ch01l01', box: 2, dueDate: '2026-01-03' },
      q2: { questionId: 'q2', lessonId: 'ch01l01', box: 1, dueDate: '2026-01-07' },
    },
  }

  const merged = mergeProgress(localProgress, remote)
  expect(merged.lessons.ch01l01.completedAt).toBe('2026-01-05T00:00:00.000Z')
  expect(merged.lessons.ch01l01.startedAt).toBe('2026-01-01T00:00:00.000Z')
  expect(merged.lessons.ch01l01.quizAttempts).toHaveLength(2)
  expect(merged.lessons.ch01l01.bestScore).toBe(80)
  expect(merged.lessons.ch01l01.inlineAnswers).toEqual({ block1: true, block2: true })
  expect(merged.totalXP).toBe(30)
  expect(merged.reviewQueue.q1.box).toBe(1)
  expect(merged.reviewQueue.q1.dueDate).toBe('2026-01-03')
  expect(merged.reviewQueue.q2).toBeDefined()
  expect(mergeProgress(merged, remote).lessons.ch01l01.quizAttempts).toHaveLength(2)
})

test('validates progress before accepting data returned by a Gist', () => {
  expect(isUserProgress(localProgress)).toBe(true)
  expect(isUserProgress({ ...localProgress, lessons: null })).toBe(false)
  expect(isUserProgress({ ...localProgress, reviewQueue: { q1: { box: 'high' } } })).toBe(false)
  expect(isUserProgress({
    ...localProgress,
    lessons: {
      ...localProgress.lessons,
      ch01l01: { ...localProgress.lessons.ch01l01, startedAt: '2026-01-02T00:00:00+14:00' },
    },
  })).toBe(false)
  const extraRootField = JSON.parse(JSON.stringify(localProgress)) as Record<string, unknown>
  extraRootField.privateNotes = 'not part of the sync schema'
  expect(isUserProgress(extraRootField)).toBe(false)
  const extraLessonField = JSON.parse(JSON.stringify(localProgress)) as UserProgress
  Object.assign(extraLessonField.lessons.ch01l01, { debugToken: 'unexpected' })
  expect(isUserProgress(extraLessonField)).toBe(false)
  const extraAttemptField = JSON.parse(JSON.stringify(localProgress)) as UserProgress
  Object.assign(extraAttemptField.lessons.ch01l01.quizAttempts[0], { debugToken: 'unexpected' })
  expect(isUserProgress(extraAttemptField)).toBe(false)
  const extraReviewField = JSON.parse(JSON.stringify(localProgress)) as UserProgress
  extraReviewField.reviewQueue.q1 = { questionId: 'q1', lessonId: 'ch01l01', box: 1, dueDate: '2026-01-03' }
  Object.assign(extraReviewField.reviewQueue.q1, { debugToken: 'unexpected' })
  expect(isUserProgress(extraReviewField)).toBe(false)
  expect(isUserProgress({
    ...localProgress,
    lessons: {
      ...localProgress.lessons,
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        quizAttempts: Array.from({ length: 1_001 }, () => ({
          attemptedAt: '2026-01-03T00:00:00.000Z',
          score: 60,
          passed: false,
          answers: { q1: 'a' },
        })),
      },
    },
  })).toBe(true)

  const hostile = JSON.parse(JSON.stringify(localProgress)) as UserProgress
  Object.defineProperty(hostile.lessons, '__proto__', {
    value: { ...localProgress.lessons.ch01l01, lessonId: '__proto__' },
    enumerable: true,
  })
  expect(isUserProgress(hostile)).toBe(false)
})

test('rejects a merged progress payload that would exceed the Gist file limit', () => {
  const oversized = {
    ...localProgress,
    lessons: {
      ...localProgress.lessons,
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        quizAttempts: [{
          attemptedAt: '2026-01-03T00:00:00.000Z',
          score: 60,
          passed: false,
          answers: { q1: 'x'.repeat(1_000_000) },
        }],
      },
    },
  }
  expect(() => validateProgressForSync(oversized)).toThrow('too large')
})

test('caps merged quiz history to the most recent attempts while preserving the best score', () => {
  const firstAttemptAt = Date.UTC(2026, 0, 1)
  const makeAttempts = (offset: number, count: number, score: number) =>
    Array.from({ length: count }, (_, index) => ({
      attemptedAt: new Date(firstAttemptAt + (offset + index) * 1000).toISOString(),
      score,
      passed: score >= 70,
      answers: { q1: `${offset + index}` },
    }))
  const local: UserProgress = {
    ...localProgress,
    lessons: {
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        quizAttempts: makeAttempts(0, 6_000, 100),
        bestScore: 100,
      },
    },
  }
  const remote: UserProgress = {
    ...localProgress,
    lessons: {
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        quizAttempts: makeAttempts(6_000, 6_000, 80),
        bestScore: 80,
      },
    },
  }

  const merged = mergeProgress(local, remote)
  expect(merged.lessons.ch01l01.quizAttempts).toHaveLength(10_000)
  expect(merged.lessons.ch01l01.quizAttempts[0].answers.q1).toBe('2000')
  expect(merged.lessons.ch01l01.bestScore).toBe(100)
})

test('caps locally recorded quiz attempts at the shared sync limit', () => {
  const attempts = Array.from({ length: 10_000 }, (_, index) => ({
    attemptedAt: new Date(Date.UTC(2026, 0, 1) + index * 1000).toISOString(),
    score: 60,
    passed: false,
    answers: { q1: `${index}` },
  }))
  const next = {
    attemptedAt: '2026-01-02T03:00:00.000Z',
    score: 80,
    passed: true,
    answers: { q1: 'newest' },
  }

  const recorded = appendQuizAttempt(attempts, next)
  expect(recorded).toHaveLength(10_000)
  expect(recorded[0].answers.q1).toBe('1')
  expect(recorded[recorded.length - 1].answers.q1).toBe('newest')
})
