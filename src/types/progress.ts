export const MAX_QUIZ_ATTEMPTS_PER_LESSON = 10_000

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

export interface ReviewItem {
  questionId: string
  lessonId: string
  /** Leitner box: 1 after a miss, rising with each spaced recall. */
  box: number
  /** Local calendar day (YYYY-MM-DD) the question is next due. */
  dueDate: string
}

export interface UserProgress {
  lessons: Record<string, LessonProgress>
  currentLessonId: string | null
  streakDays: number
  lastActivityDate: string | null
  totalXP: number
  reviewQueue: Record<string, ReviewItem>
}
