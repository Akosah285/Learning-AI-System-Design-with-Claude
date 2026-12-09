import type { LessonProgress, ReviewItem, UserProgress } from '../types'
import { MAX_QUIZ_ATTEMPTS_PER_LESSON } from '../types'

export const GIST_FILENAME = 'learning-progress.json'
const MAX_GIST_BYTES = 1_000_000
const MAX_API_RESPONSE_BYTES = 2_000_000
const GITHUB_API = 'https://api.github.com'
const UNSAFE_KEYS = new Set(['__proto__', 'prototype', 'constructor'])

type JsonRecord = Record<string, unknown>

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isSafeRecord(value: unknown): value is JsonRecord {
  return isRecord(value) && Object.keys(value).every(key => !UNSAFE_KEYS.has(key))
}

function hasOnlyKeys(value: unknown, allowed: string[]): value is JsonRecord {
  return isSafeRecord(value) && Object.keys(value).every(key => allowed.includes(key))
}

function isDate(value: unknown): value is string | null {
  return value === null
    || (typeof value === 'string'
      && !Number.isNaN(Date.parse(value))
      && new Date(value).toISOString() === value)
}

function isDay(value: unknown): value is string | null {
  if (value === null) return true
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

function isAnswerRecord(value: unknown): boolean {
  return isSafeRecord(value) && Object.values(value).every(item =>
    typeof item === 'string' || (Array.isArray(item) && item.every(answer => typeof answer === 'string')))
}

function isLessonProgress(value: unknown, key: string): value is LessonProgress {
  if (!hasOnlyKeys(value, ['lessonId', 'startedAt', 'completedAt', 'quizAttempts', 'bestScore', 'inlineAnswers'])
    || value.lessonId !== key || !key || key.length > 100) return false
  if (!isDate(value.startedAt) || !isDate(value.completedAt)) return false
  if (!Number.isInteger(value.bestScore) || (value.bestScore as number) < 0 || (value.bestScore as number) > 100) return false
  if (!isSafeRecord(value.inlineAnswers) || !Object.values(value.inlineAnswers).every(answer => typeof answer === 'boolean')) return false
  if (!Array.isArray(value.quizAttempts) || value.quizAttempts.length > MAX_QUIZ_ATTEMPTS_PER_LESSON) return false
  return value.quizAttempts.every(attempt =>
    hasOnlyKeys(attempt, ['attemptedAt', 'score', 'passed', 'answers'])
    && isDate(attempt.attemptedAt)
    && typeof attempt.attemptedAt === 'string'
    && Number.isFinite(attempt.score)
    && typeof attempt.score === 'number'
    && attempt.score >= 0
    && attempt.score <= 100
    && typeof attempt.passed === 'boolean'
    && isAnswerRecord(attempt.answers))
}

function isReviewItem(value: unknown, key: string): value is ReviewItem {
  return hasOnlyKeys(value, ['questionId', 'lessonId', 'box', 'dueDate'])
    && value.questionId === key
    && typeof value.lessonId === 'string'
    && value.lessonId.length > 0
    && Number.isInteger(value.box)
    && (value.box as number) >= 1
    && (value.box as number) <= 3
    && isDay(value.dueDate)
    && typeof value.dueDate === 'string'
}

function trimAttemptHistory(value: unknown): unknown {
  if (!isSafeRecord(value) || !isSafeRecord(value.lessons)) return value
  const lessons = Object.fromEntries(Object.entries(value.lessons).map(([lessonId, lesson]) => {
    if (!isRecord(lesson) || !Array.isArray(lesson.quizAttempts)) return [lessonId, lesson]
    return [lessonId, {
      ...lesson,
      quizAttempts: lesson.quizAttempts.slice(-MAX_QUIZ_ATTEMPTS_PER_LESSON),
    }]
  }))
  return { ...value, lessons }
}

export function isUserProgress(value: unknown): value is UserProgress {
  if (!hasOnlyKeys(value, ['lessons', 'currentLessonId', 'streakDays', 'lastActivityDate', 'totalXP', 'reviewQueue'])
    || !isSafeRecord(value.lessons) || !isSafeRecord(value.reviewQueue)) return false
  const lessonEntries = Object.entries(value.lessons)
  const reviewEntries = Object.entries(value.reviewQueue)
  return lessonEntries.length <= 1000
    && reviewEntries.length <= 5000
    && lessonEntries.every(([key, lesson]) => isLessonProgress(lesson, key))
    && reviewEntries.every(([key, item]) => isReviewItem(item, key))
    && (value.currentLessonId === null || (typeof value.currentLessonId === 'string' && value.currentLessonId.length <= 100))
    && Number.isInteger(value.streakDays)
    && (value.streakDays as number) >= 0
    && isDay(value.lastActivityDate)
    && Number.isInteger(value.totalXP)
    && (value.totalXP as number) >= 0
}

function earlierDate(first: string | null, second: string | null): string | null {
  if (!first) return second
  if (!second) return first
  return first <= second ? first : second
}

function mergeLesson(local: LessonProgress | undefined, remote: LessonProgress | undefined): LessonProgress {
  if (!local) return remote!
  if (!remote) return local

  const attempts = new Map<string, LessonProgress['quizAttempts'][number]>()
  for (const attempt of [...local.quizAttempts, ...remote.quizAttempts]) {
    attempts.set(JSON.stringify(attempt), attempt)
  }
  const quizAttempts = [...attempts.values()]
    .sort((a, b) => a.attemptedAt.localeCompare(b.attemptedAt))
    .slice(-MAX_QUIZ_ATTEMPTS_PER_LESSON)
  const inlineAnswers = { ...local.inlineAnswers }
  for (const [blockId, correct] of Object.entries(remote.inlineAnswers)) {
    inlineAnswers[blockId] = Boolean(inlineAnswers[blockId] || correct)
  }

  return {
    lessonId: local.lessonId,
    startedAt: earlierDate(local.startedAt, remote.startedAt),
    completedAt: earlierDate(local.completedAt, remote.completedAt),
    quizAttempts,
    bestScore: Math.max(local.bestScore, remote.bestScore),
    inlineAnswers,
  }
}

function mergeReviewItem(local: ReviewItem, remote: ReviewItem): ReviewItem {
  const progress = local.box !== remote.box
    ? local.box < remote.box ? local : remote
    : local.dueDate <= remote.dueDate ? local : remote
  return { ...progress, dueDate: local.dueDate <= remote.dueDate ? local.dueDate : remote.dueDate }
}

/** Union learning history; resolve ambiguous review state conservatively to schedule the earlier review. */
export function mergeProgress(local: UserProgress, remote: UserProgress): UserProgress {
  if (!isUserProgress(local) || !isUserProgress(remote)) {
    throw new Error('Local or remote progress has an invalid format and cannot be merged.')
  }
  const lessons: UserProgress['lessons'] = {}
  for (const lessonId of new Set([...Object.keys(local.lessons), ...Object.keys(remote.lessons)])) {
    lessons[lessonId] = mergeLesson(local.lessons[lessonId], remote.lessons[lessonId])
  }

  const reviewQueue: UserProgress['reviewQueue'] = { ...local.reviewQueue }
  for (const [questionId, item] of Object.entries(remote.reviewQueue)) {
    reviewQueue[questionId] = reviewQueue[questionId]
      ? mergeReviewItem(reviewQueue[questionId], item)
      : item
  }

  const remoteIsNewer = (remote.lastActivityDate ?? '') > (local.lastActivityDate ?? '')
  return {
    lessons,
    currentLessonId: remoteIsNewer ? remote.currentLessonId ?? local.currentLessonId : local.currentLessonId ?? remote.currentLessonId,
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActivityDate: remoteIsNewer ? remote.lastActivityDate : local.lastActivityDate ?? remote.lastActivityDate,
    totalXP: Math.max(local.totalXP, remote.totalXP),
    reviewQueue,
  }
}

function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (isRecord(value)) {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`
  }
  return JSON.stringify(value) ?? 'null'
}

export function progressIsEqual(first: UserProgress, second: UserProgress): boolean {
  return canonicalJson(first) === canonicalJson(second)
}

function validGistId(gistId: string): boolean {
  return /^[a-f0-9]{20,64}$/i.test(gistId)
}

async function apiRequest(token: string, url: string, init?: RequestInit): Promise<JsonRecord> {
  if (!token.trim()) throw new Error('Enter a GitHub token with Gists access.')
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token.trim()}`,
      'X-GitHub-Api-Version': '2026-03-10',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  })

  if (!response.ok) {
    if (response.status === 401) throw new Error('GitHub rejected this token. Check that it has Gists access.')
    if (response.status === 403) throw new Error('GitHub denied the request. Check token permissions or rate limits.')
    if (response.status === 404) throw new Error('This Gist was not found or the token cannot access it.')
    throw new Error(`GitHub request failed (${response.status}). Try again later.`)
  }

  const declaredLength = Number(response.headers.get('content-length'))
  if (Number.isFinite(declaredLength) && declaredLength > MAX_API_RESPONSE_BYTES) {
    throw new Error('The GitHub response is too large to process.')
  }
  const reader = response.body?.getReader()
  if (!reader) throw new Error('GitHub returned an empty response.')
  const chunks: Uint8Array[] = []
  let bytesRead = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    bytesRead += value.byteLength
    if (bytesRead > MAX_API_RESPONSE_BYTES) {
      await reader.cancel()
      throw new Error('The GitHub response is too large to process.')
    }
    chunks.push(value)
  }
  const bodyBytes = new Uint8Array(bytesRead)
  let offset = 0
  for (const chunk of chunks) {
    bodyBytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  const body = new TextDecoder().decode(bodyBytes)
  let result: unknown
  try {
    result = JSON.parse(body)
  } catch {
    throw new Error('GitHub returned an unreadable response.')
  }
  if (!isRecord(result)) throw new Error('GitHub returned an unexpected response.')
  return result
}

function assertSecretGist(response: JsonRecord): string {
  if (response.public !== false || typeof response.id !== 'string' || !validGistId(response.id)) {
    throw new Error('GitHub did not return a valid secret Gist.')
  }
  return response.id
}

function serializeProgress(progress: UserProgress): string {
  if (!isUserProgress(progress)) throw new Error('Local progress is invalid and cannot be synced.')
  const content = JSON.stringify(progress)
  if (new TextEncoder().encode(content).byteLength > MAX_GIST_BYTES) {
    throw new Error('Progress data is too large to fit in a Gist.')
  }
  return content
}

export function validateProgressForSync(progress: UserProgress): void {
  serializeProgress(progress)
}

export async function createSecretProgressGist(token: string, progress: UserProgress): Promise<string> {
  const response = await apiRequest(token, `${GITHUB_API}/gists`, {
    method: 'POST',
    body: JSON.stringify({
      description: 'Learning course progress backup',
      public: false,
      files: { [GIST_FILENAME]: { content: serializeProgress(progress) } },
    }),
  })
  return assertSecretGist(response)
}

export async function updateProgressGist(token: string, gistId: string, progress: UserProgress): Promise<void> {
  if (!validGistId(gistId)) throw new Error('The saved Gist ID is invalid. Disconnect and create a new backup.')
  const response = await apiRequest(token, `${GITHUB_API}/gists/${encodeURIComponent(gistId)}`, {
    method: 'PATCH',
    body: JSON.stringify({
      files: { [GIST_FILENAME]: { content: serializeProgress(progress) } },
    }),
  })
  if (assertSecretGist(response) !== gistId) throw new Error('GitHub returned a different Gist than the one being synced.')
}

export async function readProgressGist(token: string, gistId: string): Promise<UserProgress> {
  if (!validGistId(gistId)) throw new Error('The saved Gist ID is invalid. Disconnect and create a new backup.')
  const response = await apiRequest(token, `${GITHUB_API}/gists/${encodeURIComponent(gistId)}`)
  assertSecretGist(response)
  if (response.truncated === true) throw new Error('The Gist response is incomplete and cannot be synced.')
  if (!isRecord(response.files) || !isRecord(response.files[GIST_FILENAME])) {
    throw new Error('This Gist does not contain a course progress backup.')
  }
  const file = response.files[GIST_FILENAME]
  if (file.truncated === true || typeof file.content !== 'string') {
    throw new Error('The progress file is incomplete and cannot be synced.')
  }
  if (new TextEncoder().encode(file.content).byteLength > MAX_GIST_BYTES) {
    throw new Error('The progress file is too large to process.')
  }

  let value: unknown
  try {
    value = JSON.parse(file.content)
  } catch {
    throw new Error('The progress file is not valid JSON.')
  }
  const normalized = trimAttemptHistory(value)
  if (!isUserProgress(normalized)) throw new Error('The progress file has an invalid format.')
  return normalized
}
