import { CURRICULUM } from '../data/curriculum'
import type { UserProgress } from '../types'

export function getNextLessonId(currentId: string): string | null {
  for (let ci = 0; ci < CURRICULUM.length; ci++) {
    const ch = CURRICULUM[ci]
    for (let li = 0; li < ch.lessons.length; li++) {
      if (ch.lessons[li].lessonId === currentId) {
        if (li + 1 < ch.lessons.length) return ch.lessons[li + 1].lessonId
        if (ci + 1 < CURRICULUM.length) return CURRICULUM[ci + 1].lessons[0].lessonId
        return null
      }
    }
  }
  return null
}

export function getPrevLessonId(currentId: string): string | null {
  for (let ci = 0; ci < CURRICULUM.length; ci++) {
    const ch = CURRICULUM[ci]
    for (let li = 0; li < ch.lessons.length; li++) {
      if (ch.lessons[li].lessonId === currentId) {
        if (li > 0) return ch.lessons[li - 1].lessonId
        if (ci > 0) {
          const prev = CURRICULUM[ci - 1]
          return prev.lessons[prev.lessons.length - 1].lessonId
        }
        return null
      }
    }
  }
  return null
}

export function getFirstUnfinishedLesson(progress: UserProgress): string {
  for (const ch of CURRICULUM) {
    for (const lesson of ch.lessons) {
      const lp = progress.lessons[lesson.lessonId]
      if (!lp?.completedAt) return lesson.lessonId
    }
  }
  return 'ch01l01'
}

export function countCompletedLessons(progress: UserProgress): number {
  return Object.values(progress.lessons).filter(l => l.completedAt).length
}

export function getChapterProgress(chapterNum: number, progress: UserProgress): number {
  const ch = CURRICULUM.find(c => c.chapterNum === chapterNum)
  if (!ch) return 0
  const done = ch.lessons.filter(l => progress.lessons[l.lessonId]?.completedAt).length
  return done / ch.lessons.length
}
