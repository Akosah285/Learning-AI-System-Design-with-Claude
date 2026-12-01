import type { ReviewItem } from '../types/progress'

const INTERVAL_AFTER_MISS = 1
/** Days until the next review after recalling a question from box 1 or box 2. Box 3 recalls retire it. */
const INTERVAL_AFTER_RECALL: Record<number, number> = { 1: 3, 2: 7 }
const FINAL_BOX = 3
export const REVIEW_SESSION_SIZE = 5

function toDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function localDay(offsetDays = 0, from = new Date()): string {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offsetDays)
  return toDay(date)
}

export function addDays(day: string, days: number): string {
  const [year, month, date] = day.split('-').map(Number)
  return toDay(new Date(year, month - 1, date + days))
}

export function daysBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number)
  const [ty, tm, td] = to.split('-').map(Number)
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000)
}

export function scheduleMiss(questionId: string, lessonId: string, today: string): ReviewItem {
  return { questionId, lessonId, box: 1, dueDate: addDays(today, INTERVAL_AFTER_MISS) }
}

/** Returns the rescheduled item, or null when a correct answer retires it from review. */
export function scheduleReview(item: ReviewItem, correct: boolean, today: string): ReviewItem | null {
  if (!correct) return scheduleMiss(item.questionId, item.lessonId, today)
  if (item.box >= FINAL_BOX) return null
  return { ...item, box: item.box + 1, dueDate: addDays(today, INTERVAL_AFTER_RECALL[item.box]) }
}

export function dueItems(queue: Record<string, ReviewItem>, today: string): ReviewItem[] {
  return Object.values(queue)
    .filter(item => item.dueDate <= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.box - b.box || a.questionId.localeCompare(b.questionId))
}

export function nextDueDate(queue: Record<string, ReviewItem>): string | null {
  return Object.values(queue).reduce<string | null>(
    (earliest, item) => (earliest === null || item.dueDate < earliest ? item.dueDate : earliest), null)
}

export function describeNextReview(item: ReviewItem | null, today: string): string {
  if (!item) return 'Retired from review'
  const days = daysBetween(today, item.dueDate)
  if (days <= 0) return 'Due today'
  return days === 1 ? 'Next review tomorrow' : `Next review in ${days} days`
}
