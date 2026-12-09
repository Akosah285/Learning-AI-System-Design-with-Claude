import { create } from 'zustand'
import type { UserProgress, QuizAttempt, ReviewItem } from '../types'
import { localDay, scheduleMiss, scheduleReview } from '../utils/spacedReview'
import { appendQuizAttempt, retainRecentQuizAttempts } from '../utils/quizAttemptHistory'

const STORAGE_KEY = 'genai_sysdesign_progress'
export const INLINE_FIRST_TRY_XP = 10

const defaultProgress: UserProgress = {
  lessons: {},
  currentLessonId: null,
  streakDays: 0,
  lastActivityDate: null,
  totalXP: 0,
  reviewQueue: {},
}

function loadFromStorage(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const stored: Partial<UserProgress> = JSON.parse(raw)
      let attemptsTrimmed = false
      const lessons: UserProgress['lessons'] = {}
      for (const [lessonId, lesson] of Object.entries(stored.lessons ?? {})) {
        if (!lesson || typeof lesson !== 'object' || Array.isArray(lesson)) continue
        const quizAttempts = retainRecentQuizAttempts(lesson.quizAttempts)
        attemptsTrimmed ||= !Array.isArray(lesson.quizAttempts) || quizAttempts.length !== lesson.quizAttempts.length
        lessons[lessonId] = { ...lesson, quizAttempts }
      }
      const progress = { ...defaultProgress, ...stored, lessons, reviewQueue: stored.reviewQueue ?? {} }
      if (attemptsTrimmed) saveToStorage(progress)
      return progress
    }
  } catch { /* ignore */ }
  return defaultProgress
}

function saveToStorage(p: UserProgress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)) } catch { /* ignore */ }
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

interface ProgressStore {
  progress: UserProgress
  markLessonStarted: (lessonId: string) => void
  markLessonCompleted: (lessonId: string) => void
  recordQuizAttempt: (lessonId: string, attempt: QuizAttempt) => void
  recordInlineAnswer: (lessonId: string, blockId: string, correct: boolean) => number
  recordMisses: (lessonId: string, questionIds: string[]) => void
  recordReviewResult: (questionId: string, correct: boolean) => ReviewItem | null
  setCurrentLesson: (lessonId: string) => void
  updateStreak: () => void
  replaceProgress: (progress: UserProgress) => void
  resetProgress: () => void
}

export const useProgressStore = create<ProgressStore>((set, get) => ({
  progress: loadFromStorage(),

  markLessonStarted(lessonId) {
    set(state => {
      const lessons = { ...state.progress.lessons }
      if (!lessons[lessonId]) {
        lessons[lessonId] = {
          lessonId,
          startedAt: new Date().toISOString(),
          completedAt: null,
          quizAttempts: [],
          bestScore: 0,
          inlineAnswers: {},
        }
      }
      const next = { ...state.progress, lessons }
      saveToStorage(next)
      return { progress: next }
    })
  },

  markLessonCompleted(lessonId) {
    set(state => {
      const lessons = { ...state.progress.lessons }
      const existing = lessons[lessonId] ?? {
        lessonId, startedAt: new Date().toISOString(), completedAt: null,
        quizAttempts: [], bestScore: 0, inlineAnswers: {},
      }
      lessons[lessonId] = { ...existing, completedAt: new Date().toISOString() }
      const next = { ...state.progress, lessons, totalXP: state.progress.totalXP + 50 }
      saveToStorage(next)
      return { progress: next }
    })
    get().updateStreak()
  },

  recordQuizAttempt(lessonId, attempt) {
    set(state => {
      const lessons = { ...state.progress.lessons }
      const existing = lessons[lessonId] ?? {
        lessonId, startedAt: null, completedAt: null,
        quizAttempts: [], bestScore: 0, inlineAnswers: {},
      }
      const attempts = appendQuizAttempt(existing.quizAttempts, attempt)
      const bestScore = Math.max(existing.bestScore, attempt.score)
      const xpGained = attempt.passed ? 100 : 0
      lessons[lessonId] = { ...existing, quizAttempts: attempts, bestScore }
      const next = {
        ...state.progress,
        lessons,
        totalXP: state.progress.totalXP + xpGained,
      }
      saveToStorage(next)
      return { progress: next }
    })
    get().updateStreak()
  },

  recordInlineAnswer(lessonId, blockId, correct) {
    const firstTry = get().progress.lessons[lessonId]?.inlineAnswers[blockId] === undefined
    const xpGained = correct && firstTry ? INLINE_FIRST_TRY_XP : 0
    set(state => {
      const lessons = { ...state.progress.lessons }
      const existing = lessons[lessonId] ?? {
        lessonId, startedAt: null, completedAt: null,
        quizAttempts: [], bestScore: 0, inlineAnswers: {},
      }
      lessons[lessonId] = {
        ...existing,
        inlineAnswers: { ...existing.inlineAnswers, [blockId]: correct },
      }
      const next = { ...state.progress, lessons, totalXP: state.progress.totalXP + xpGained }
      saveToStorage(next)
      return { progress: next }
    })
    return xpGained
  },

  recordMisses(lessonId, questionIds) {
    if (questionIds.length === 0) return
    set(state => {
      const today = localDay()
      const reviewQueue = { ...state.progress.reviewQueue }
      for (const questionId of questionIds) reviewQueue[questionId] = scheduleMiss(questionId, lessonId, today)
      const next = { ...state.progress, reviewQueue }
      saveToStorage(next)
      return { progress: next }
    })
  },

  recordReviewResult(questionId, correct) {
    const item = get().progress.reviewQueue[questionId]
    if (!item) return null
    const rescheduled = scheduleReview(item, correct, localDay())
    set(state => {
      const reviewQueue = { ...state.progress.reviewQueue }
      if (rescheduled) reviewQueue[questionId] = rescheduled
      else delete reviewQueue[questionId]
      const next = { ...state.progress, reviewQueue }
      saveToStorage(next)
      return { progress: next }
    })
    get().updateStreak()
    return rescheduled
  },

  setCurrentLesson(lessonId) {
    set(state => {
      const next = { ...state.progress, currentLessonId: lessonId }
      saveToStorage(next)
      return { progress: next }
    })
  },

  updateStreak() {
    set(state => {
      const today = todayStr()
      const last = state.progress.lastActivityDate
      if (last === today) return {}
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yStr = yesterday.toISOString().slice(0, 10)
      const streak = last === yStr ? state.progress.streakDays + 1 : 1
      const next = { ...state.progress, streakDays: streak, lastActivityDate: today }
      saveToStorage(next)
      return { progress: next }
    })
  },

  replaceProgress(progress) {
    saveToStorage(progress)
    set({ progress })
  },

  resetProgress() {
    localStorage.removeItem(STORAGE_KEY)
    set({ progress: { ...defaultProgress } })
  },
}))
