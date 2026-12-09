import { expect, test } from '@playwright/test'
import type { UserProgress } from '../src/types'
import { GIST_FILENAME } from '../src/utils/gistSync'

const TOKEN = 'github_pat_test_secret_value'
const GIST_ID = '0123456789abcdef0123456789abcdef'

const localProgress: UserProgress = {
  lessons: {
    ch01l01: {
      lessonId: 'ch01l01',
      startedAt: '2026-01-02T00:00:00.000Z',
      completedAt: null,
      quizAttempts: [],
      bestScore: 0,
      inlineAnswers: {},
    },
  },
  currentLessonId: 'ch01l01',
  streakDays: 1,
  lastActivityDate: '2026-01-02',
  totalXP: 10,
  reviewQueue: {},
}

const remoteProgress: UserProgress = {
  ...localProgress,
  lessons: {
    ch02l01: {
      lessonId: 'ch02l01',
      startedAt: '2026-01-03T00:00:00.000Z',
      completedAt: '2026-01-04T00:00:00.000Z',
      quizAttempts: [],
      bestScore: 80,
      inlineAnswers: {},
    },
  },
  currentLessonId: 'ch02l01',
  totalXP: 20,
}

const secondDeviceProgress: UserProgress = {
  ...localProgress,
  lessons: {
    ch03l01: {
      lessonId: 'ch03l01',
      startedAt: '2026-01-05T00:00:00.000Z',
      completedAt: null,
      quizAttempts: [],
      bestScore: 0,
      inlineAnswers: {},
    },
  },
  currentLessonId: 'ch03l01',
  totalXP: 5,
}

test('creates a secret Gist, connects on another device, and never persists the GitHub token', async ({ page }) => {
  await page.addInitScript(progress => {
    if (!localStorage.getItem('genai_sysdesign_progress')) {
      localStorage.setItem('genai_sysdesign_progress', JSON.stringify(progress))
    }
  }, localProgress)

  let savedRemote = remoteProgress
  let failNextPatch = true
  let injectConcurrentUpdate = false
  let delayNextGet = false
  let signalDelayedGet = () => {}
  let releaseDelayedGet = () => {}
  const delayedGetStarted = new Promise<void>(resolve => { signalDelayedGet = resolve })
  const delayedGetRelease = new Promise<void>(resolve => { releaseDelayedGet = resolve })
  await page.route('https://api.github.com/gists**', async route => {
    const request = route.request()
    expect(request.headers().authorization).toBe(`Bearer ${TOKEN}`)

    if (request.method() === 'POST') {
      const body = request.postDataJSON()
      expect(body.public).toBe(false)
      expect(body.files[GIST_FILENAME].content).toContain('"totalXP":10')
      await route.fulfill({ json: { id: GIST_ID, public: false } })
      return
    }

    if (request.method() === 'GET') {
      if (delayNextGet) {
        delayNextGet = false
        signalDelayedGet()
        await delayedGetRelease
      }
      await route.fulfill({
        json: {
          id: GIST_ID,
          public: false,
          files: { [GIST_FILENAME]: { content: JSON.stringify(savedRemote), truncated: false } },
        },
      })
      return
    }

    if (request.method() === 'PATCH') {
      if (failNextPatch) {
        failNextPatch = false
        await route.fulfill({ status: 500, json: { message: 'simulated failure' } })
        return
      }
      const submitted = JSON.parse(request.postDataJSON().files[GIST_FILENAME].content) as UserProgress
      if (injectConcurrentUpdate) {
        injectConcurrentUpdate = false
        savedRemote = {
          ...submitted,
          lessons: {
            ...submitted.lessons,
            ch04l01: {
              lessonId: 'ch04l01',
              startedAt: '2026-01-06T00:00:00.000Z',
              completedAt: null,
              quizAttempts: [],
              bestScore: 0,
              inlineAnswers: {},
            },
          },
        }
      } else {
        savedRemote = submitted
      }
      await route.fulfill({ json: { id: GIST_ID, public: false } })
      return
    }

    throw new Error(`Unexpected Gist API method: ${request.method()}`)
  })

  await page.goto('/')
  const sync = page.getByRole('region', { name: 'GitHub Gist progress sync' })
  await expect(sync).toContainText('GitHub limits each file to 1 MB; if progress exceeds that, sync is rejected rather than trimming more history automatically.')
  await sync.getByLabel('GitHub token').fill(TOKEN)
  await sync.getByRole('button', { name: 'Create secret Gist' }).click()
  await expect(sync.getByRole('status')).toContainText('Secret Gist backup created')

  await sync.getByRole('button', { name: 'Sync progress' }).click()
  await expect(sync.getByRole('alert')).toContainText('Local progress was merged; retry sync to upload it.')
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch02l01)).toBeDefined()

  await sync.getByRole('button', { name: 'Sync progress' }).click()
  await expect(sync.getByRole('status')).toContainText('Progress synced')
  expect(savedRemote.lessons.ch01l01).toBeDefined()
  expect(savedRemote.lessons.ch02l01.completedAt).toBe('2026-01-04T00:00:00.000Z')

  const storage = await page.evaluate(() => JSON.stringify(localStorage))
  expect(storage).not.toContain(TOKEN)
  expect(await page.evaluate(() => localStorage.getItem('genai_sysdesign_gist_id'))).toBe(GIST_ID)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch02l01)).toBeDefined()

  await page.reload()
  await expect(page.getByRole('textbox', { name: 'GitHub token' })).toHaveValue('')
  await expect(page.getByRole('button', { name: 'Sync progress' })).toBeVisible()

  await page.evaluate(progress => {
    localStorage.removeItem('genai_sysdesign_gist_id')
    localStorage.setItem('genai_sysdesign_progress', JSON.stringify(progress))
  }, secondDeviceProgress)
  await page.reload()
  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch03l01)).toBeDefined()
  const secondDevice = page.getByRole('region', { name: 'GitHub Gist progress sync' })
  await secondDevice.getByLabel('GitHub token').fill(TOKEN)
  await secondDevice.getByLabel('Existing Gist ID').fill(GIST_ID)
  await secondDevice.getByRole('button', { name: 'Connect existing Gist' }).click()
  await expect(secondDevice.getByRole('status')).toContainText('Connected to secret Gist')
  expect(await page.evaluate(() => localStorage.getItem('genai_sysdesign_gist_id'))).toBe(GIST_ID)
  injectConcurrentUpdate = true
  delayNextGet = true
  const syncClick = secondDevice.getByRole('button', { name: 'Sync progress' }).click()
  await delayedGetStarted
  await expect(secondDevice.getByRole('status')).toContainText('Syncing progress with GitHub')
  await page.goto('/#/lesson/ch01l01')
  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch01l01)).toBeDefined()
  releaseDelayedGet()
  await syncClick
  await expect.poll(() => page.evaluate(() =>
    JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch04l01)).toBeDefined()
  const secondDeviceLessons = await page.evaluate(() =>
    Object.keys(JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons))
  expect(secondDeviceLessons).toEqual(expect.arrayContaining(['ch01l01', 'ch02l01', 'ch03l01', 'ch04l01']))
  expect(savedRemote.lessons.ch04l01).toBeDefined()
})

test('refuses to connect to a public Gist', async ({ page }) => {
  await page.route('https://api.github.com/gists/**', route =>
    route.fulfill({ json: { id: GIST_ID, public: true, files: {} } }))

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  const sync = page.getByRole('region', { name: 'GitHub Gist progress sync' })
  await sync.getByLabel('GitHub token').fill(TOKEN)
  await sync.getByLabel('Existing Gist ID').fill(GIST_ID)
  await sync.getByRole('button', { name: 'Connect existing Gist' }).click()
  await expect(sync.getByRole('alert')).toContainText('GitHub did not return a valid secret Gist')
  expect(await page.evaluate(() => localStorage.getItem('genai_sysdesign_gist_id'))).toBeNull()
})

test('rejects truncated and oversized Gist progress files', async ({ page }) => {
  let responseMode: 'truncated' | 'oversized' = 'truncated'
  await page.route('https://api.github.com/gists/**', route =>
    route.fulfill({
      json: {
        id: GIST_ID,
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: responseMode === 'truncated' ? JSON.stringify(remoteProgress) : 'x'.repeat(1_000_001),
            truncated: responseMode === 'truncated',
          },
        },
      },
    }))

  await page.goto('/')
  const sync = page.getByRole('region', { name: 'GitHub Gist progress sync' })
  await sync.getByLabel('GitHub token').fill(TOKEN)
  await sync.getByLabel('Existing Gist ID').fill(GIST_ID)
  await sync.getByRole('button', { name: 'Connect existing Gist' }).click()
  await expect(sync.getByRole('alert')).toContainText('progress file is incomplete')

  responseMode = 'oversized'
  await sync.getByRole('button', { name: 'Connect existing Gist' }).click()
  await expect(sync.getByRole('alert')).toContainText('progress file is too large')
  expect(await page.evaluate(() => localStorage.getItem('genai_sysdesign_gist_id'))).toBeNull()
})

test('trims oversized legacy quiz history on load without losing the best score', async ({ page }) => {
  const attempts = Array.from({ length: 10_001 }, (_, index) => ({
    attemptedAt: new Date(Date.UTC(2026, 0, 1) + index * 1000).toISOString(),
    score: 60,
    passed: false,
    answers: { q1: `${index}` },
  }))
  const legacyProgress = {
    lessons: {
      ch01l01: {
        lessonId: 'ch01l01',
        startedAt: null,
        completedAt: null,
        quizAttempts: attempts,
        bestScore: 100,
        inlineAnswers: {},
      },
      ch01l02: {
        lessonId: 'ch01l02',
        startedAt: '2026-01-03T00:00:00.000Z',
        completedAt: '2026-01-04T00:00:00.000Z',
        bestScore: 80,
        inlineAnswers: {},
      },
    },
    currentLessonId: 'ch01l01',
    streakDays: 4,
    lastActivityDate: new Date().toISOString().slice(0, 10),
    totalXP: 0,
    reviewQueue: {},
  }
  await page.addInitScript(progress => {
    localStorage.setItem('genai_sysdesign_progress', JSON.stringify(progress))
  }, legacyProgress)

  await page.goto('/')
  const loaded = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch01l01)
  expect(loaded.quizAttempts).toHaveLength(10_000)
  expect(loaded.quizAttempts[0].answers.q1).toBe('1')
  expect(loaded.bestScore).toBe(100)
  const secondLesson = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('genai_sysdesign_progress') ?? '{}').lessons.ch01l02)
  expect(secondLesson.completedAt).toBe('2026-01-04T00:00:00.000Z')
  expect(secondLesson.quizAttempts).toEqual([])
})

test('trims a legacy Gist history above the sync limit before updating it', async ({ page }) => {
  const attempts = Array.from({ length: 10_001 }, (_, index) => ({
    attemptedAt: new Date(Date.UTC(2026, 0, 1) + index * 1000).toISOString(),
    score: 60,
    passed: false,
    answers: {},
  }))
  const legacyGistProgress: UserProgress = {
    ...localProgress,
    lessons: {
      ch01l01: {
        ...localProgress.lessons.ch01l01,
        quizAttempts: attempts,
        bestScore: 100,
      },
    },
  }
  let remoteContent = JSON.stringify(legacyGistProgress)
  await page.route('https://api.github.com/gists/**', async route => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        json: {
          id: GIST_ID,
          public: false,
          files: { [GIST_FILENAME]: { content: remoteContent, truncated: false } },
        },
      })
      return
    }

    const body = route.request().postDataJSON()
    remoteContent = body.files[GIST_FILENAME].content
    await route.fulfill({ json: { id: GIST_ID, public: false } })
  })

  await page.goto('/')
  const sync = page.getByRole('region', { name: 'GitHub Gist progress sync' })
  await sync.getByLabel('GitHub token').fill(TOKEN)
  await sync.getByLabel('Existing Gist ID').fill(GIST_ID)
  await sync.getByRole('button', { name: 'Connect existing Gist' }).click()
  await expect(sync.getByRole('status')).toContainText('Connected to secret Gist')
  await sync.getByRole('button', { name: 'Sync progress' }).click()
  await expect(sync.getByRole('status')).toContainText('Progress synced')

  const saved = JSON.parse(remoteContent) as UserProgress
  expect(saved.lessons.ch01l01.quizAttempts).toHaveLength(10_000)
  expect(saved.lessons.ch01l01.bestScore).toBe(100)
})
