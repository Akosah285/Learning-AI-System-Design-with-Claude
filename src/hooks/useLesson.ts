import { LESSONS } from '../data/lessons'
import type { LessonData } from '../types'

export function useLesson(lessonId: string): LessonData | null {
  return LESSONS[lessonId] ?? null
}
