import { create } from 'zustand'
import type { UserProgress, QuizAttempt } from '../types'

const STORAGE_KEY = 'genai_sysdesign_progress'

const defaultProgress: UserProgress = {
  lessons: {},
  currentLessonId: null,
  streakDays: 0,
  lastActivityDate: null,
  totalXP: 0,
}

function loadFromStorage(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...defaultProgress, ...JSON.parse(raw) }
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
  recordInlineAnswer: (lessonId: string, blockId: string, correct: boolean) => void
  setCurrentLesson: (lessonId: string) => void
  updateStreak: () => void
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
      const attempts = [...existing.quizAttempts, attempt]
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
      const next = { ...state.progress, lessons }
      saveToStorage(next)
      return { progress: next }
    })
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

  resetProgress() {
    localStorage.removeItem(STORAGE_KEY)
    set({ progress: { ...defaultProgress } })
  },
}))
