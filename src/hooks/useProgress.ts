import { useProgressStore } from '../store/progressStore'
import type { LessonProgress, UserProgress } from '../types'

export function useProgress() {
  const store = useProgressStore()
  return {
    progress: store.progress,
    markStarted: store.markLessonStarted,
    markCompleted: store.markLessonCompleted,
    recordQuiz: store.recordQuizAttempt,
    recordInline: store.recordInlineAnswer,
    setCurrentLesson: store.setCurrentLesson,
  }
}

export function useLessonProgress(lessonId: string): LessonProgress | null {
  const lessons = useProgressStore(s => s.progress.lessons)
  return lessons[lessonId] ?? null
}

export function useTotalXP(): number {
  return useProgressStore(s => s.progress.totalXP)
}

export function useStreak(): { days: number; lastActivity: string | null } {
  const p = useProgressStore(s => s.progress)
  return { days: p.streakDays, lastActivity: p.lastActivityDate }
}

export function isLessonUnlocked(lessonId: string, progress: UserProgress): boolean {
  if (lessonId === 'ch01l01') return true
  const [ch, l] = parseLessonId(lessonId)
  if (l > 1) {
    const prevId = `ch${String(ch).padStart(2,'0')}l${String(l-1).padStart(2,'0')}`
    return !!(progress.lessons[prevId]?.completedAt)
  }
  if (ch > 1) {
    const prevId = `ch${String(ch-1).padStart(2,'0')}l03`
    return !!(progress.lessons[prevId]?.completedAt)
  }
  return false
}

function parseLessonId(id: string): [number, number] {
  const m = id.match(/ch(\d+)l(\d+)/)
  if (!m) return [1, 1]
  return [parseInt(m[1]), parseInt(m[2])]
}
