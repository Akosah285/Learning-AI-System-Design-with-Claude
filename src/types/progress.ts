export interface QuizAttempt {
  attemptedAt: string
  score: number
  passed: boolean
  answers: Record<string, string | string[]>
}

export interface LessonProgress {
  lessonId: string
  startedAt: string | null
  completedAt: string | null
  quizAttempts: QuizAttempt[]
  bestScore: number
  inlineAnswers: Record<string, boolean>
}

export interface UserProgress {
  lessons: Record<string, LessonProgress>
  currentLessonId: string | null
  streakDays: number
  lastActivityDate: string | null
  totalXP: number
}
