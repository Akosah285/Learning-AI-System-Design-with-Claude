import { test, expect, type Locator, type Page } from '@playwright/test'
import type { LessonData, MCQQuestion, QuizQuestion } from '../src/types'
import { localDay, scheduleMiss, scheduleReview } from '../src/utils/spacedReview'
import { normalizeAnswer, scoreQuestion } from '../src/utils/quizScoring'
import { seededDerangedOrder } from '../src/utils/seededShuffle'
import { CURRICULUM } from '../src/data/curriculum'
import { LESSONS } from '../src/data/lessons'
import { lesson } from '../src/data/lessons/ch01/lesson1'
import { lesson as ch02l01 } from '../src/data/lessons/ch02/lesson1'
import { lesson as ch02l02 } from '../src/data/lessons/ch02/lesson2'
import { lesson as ch02l03 } from '../src/data/lessons/ch02/lesson3'
import { lesson as ch03l01 } from '../src/data/lessons/ch03/lesson1'
import { lesson as ch03l02 } from '../src/data/lessons/ch03/lesson2'
import { lesson as ch03l03 } from '../src/data/lessons/ch03/lesson3'
import { FIGURES } from '../src/components/lesson/figures/figureScenes'

const chapter2Lessons = [ch02l01, ch02l02, ch02l03]
const chapter3Lessons = [ch03l01, ch03l02, ch03l03]
const PROGRESS_KEY = 'genai_sysdesign_progress'

async function answerCorrectly(dialog: Locator, question: QuizQuestion) {
  if (question.type === 'multiple_choice') {
    await dialog.getByRole('button', { name: question.options[question.correctIndex], exact: true }).click()
  } else if (question.type === 'fill_blank') {
    await dialog.getByRole('textbox', { name: 'Your answer' }).fill(question.acceptedAnswers[0])
  } else {
    for (const pair of question.pairs) {
      await dialog.getByRole('button', { name: pair.left, exact: true }).click()
      await dialog.getByRole('button', { name: pair.right, exact: true }).click()
    }
  }
}

async function answerIncorrectly(dialog: Locator, question: QuizQuestion) {
  if (question.type === 'multiple_choice') {
    const wrong = question.options.find((_, index) => index !== question.correctIndex)!
    await dialog.getByRole('button', { name: wrong, exact: true }).click()
  } else if (question.type === 'fill_blank') {
    await dialog.getByRole('textbox', { name: 'Your answer' }).fill('not sure')
  }
}

async function takeLessonQuiz(page: Page, data: LessonData, answer: typeof answerCorrectly) {
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.getByRole('button', { name: 'Take quiz', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
  for (const [index, question] of data.quiz.questions.entries()) {
    await answer(dialog, question)
    if (index < data.quiz.questions.length - 1) {
      await dialog.getByRole('button', { name: 'Next', exact: true }).click()
    }
  }
  await dialog.getByRole('button', { name: 'Submit answers' }).click()
  return dialog
}

async function storedProgress(page: Page) {
  return page.evaluate(key => JSON.parse(localStorage.getItem(key) ?? '{}'), PROGRESS_KEY)
}

function lessonSource(data: LessonData): string {
  const strings: string[] = []
  const collect = (value: unknown) => {
    if (typeof value === 'string') strings.push(value)
    else if (Array.isArray(value)) value.forEach(collect)
    else if (value && typeof value === 'object') Object.values(value).forEach(collect)
  }
  collect(data.blocks.filter(block => block.type !== 'inline_quiz'))
  return ` ${normalizeAnswer(strings.join(' '))} `
}

test('motion figures advance with each learner-paced step', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const figureLessons = CURRICULUM.flatMap(chapter => {
    const lesson = chapter.lessons
      .map(item => LESSONS[item.lessonId])
      .find(candidate => candidate.blocks.some(block => block.type === 'step_through' && block.figure))
    return lesson ? [lesson] : []
  })

  for (const lesson of figureLessons) {
    const flow = lesson.blocks.find(block => block.type === 'step_through')
    if (flow?.type !== 'step_through' || !flow.figure) throw new Error(`Expected a figure in ${lesson.meta.id}`)
    const scenes = FIGURES[flow.figure].scenes
    await page.goto(`/#/lesson/${lesson.meta.id}`)
    const region = page.getByRole('region', { name: flow.title })
    await region.scrollIntoViewIfNeeded()
    await expect(region.getByRole('img', { name: scenes[0], exact: true })).toBeVisible()
    for (let step = 1; step < flow.steps.length; step++) {
      await region.getByRole('button', { name: 'Next', exact: true }).click()
      await expect(region.getByRole('img', { name: scenes[step], exact: true })).toBeVisible()
    }
    const replay = region.getByRole('button', { name: `Replay step ${flow.steps.length} animation`, exact: true })
    await replay.click()
    await expect(region.getByRole('img', { name: scenes[flow.steps.length - 1], exact: true })).toBeVisible()
  }

  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const lesson of figureLessons) {
    const flow = lesson.blocks.find(block => block.type === 'step_through')
    if (flow?.type !== 'step_through' || !flow.figure) throw new Error(`Expected a figure in ${lesson.meta.id}`)
    await page.goto(`/#/lesson/${lesson.meta.id}`)
    const region = page.getByRole('region', { name: flow.title })
    await region.getByRole('button', { name: `Step ${flow.steps.length}: ${flow.steps[flow.steps.length - 1].label}` }).click()
    await expect(region.getByRole('img', { name: FIGURES[flow.figure].scenes[flow.steps.length - 1], exact: true })).toBeVisible()
    await expect(region.getByRole('button', { name: /^Replay step/ })).toHaveCount(0)
  }
})

test('every chapter includes a concept figure aligned to its steps', () => {
  for (const chapter of CURRICULUM) {
    const chapterFigures = chapter.lessons.flatMap(item => {
      const stepThrough = LESSONS[item.lessonId].blocks.find(block => block.type === 'step_through')
      return stepThrough?.type === 'step_through' && stepThrough.figure ? [stepThrough] : []
    })

    expect(chapterFigures, `chapter ${chapter.chapterNum} should include a figure`).not.toHaveLength(0)
    for (const block of chapterFigures) {
      if (!block.figure) throw new Error(`${block.id} is missing its figure`)
      expect(FIGURES[block.figure].scenes, `${block.id} should have one scene per step`)
        .toHaveLength(block.steps.length)
    }
  }
})

test('workbook glass and control feedback respect display preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#/')
  const bar = page.getByRole('banner')
  const start = page.getByRole('link', { name: 'Start learning', exact: true })
  const arrow = start.locator('svg')
  await expect(bar).not.toHaveCSS('backdrop-filter', 'none')
  await start.focus()
  await expect(arrow).not.toHaveCSS('transform', 'none')

  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' })
  await expect(bar).toHaveCSS('backdrop-filter', 'none')
  await expect(arrow).toHaveCSS('transform', 'none')
  await expect(start).toBeFocused()
  await start.press('Enter')
  await expect(page.getByRole('heading', { name: lesson.meta.title, level: 1 })).toBeVisible()
})

test('lesson steps update immediately during rapid forward and backward navigation', async ({ page }) => {
  const flow = lesson.blocks.find(block => block.type === 'step_through')
  if (flow?.type !== 'step_through') throw new Error('Expected a step-through lesson')
  await page.goto('/#/lesson/ch01l01')
  const region = page.getByRole('region', { name: flow.title })
  const initialPosition = await region.getByRole('button', { name: 'Next', exact: true }).boundingBox()

  for (const [direction, index] of [['Next', 1], ['Next', 2], ['Previous', 1]] as const) {
    const text = await region.evaluate(async (element, name) => {
      const button = [...element.querySelectorAll('button')].find(button => button.textContent?.trim() === name)
      if (!button) throw new Error(`Missing ${name} control`)
      button.click()
      await new Promise(requestAnimationFrame)
      return element.innerText
    }, direction)
    expect(text).toContain(flow.steps[index].description)
    const position = await region.getByRole('button', { name: 'Next', exact: true }).boundingBox()
    expect(Math.abs((position?.y ?? Infinity) - (initialPosition?.y ?? 0))).toBeLessThan(1)
  }
})

test('workbook navigation and step controls provide usable touch targets', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const width of [320, 390, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#/')
    const controls = page.locator('.wb-icon-button:visible, .wb-map-grid button')
    for (const control of await controls.all()) {
      const bounds = await control.boundingBox()
      expect(bounds?.width, `${await control.getAttribute('aria-label')} at ${width}px`).toBeGreaterThanOrEqual(44)
      expect(bounds?.height).toBeGreaterThanOrEqual(44)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }

  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/#/lesson/ch01l01')
  const region = page.getByRole('region', { name: 'Match the model to the job' })
  for (const control of await region.getByRole('button').all()) {
    const bounds = await control.boundingBox()
    expect(bounds?.width).toBeGreaterThanOrEqual(44)
    expect(bounds?.height).toBeGreaterThanOrEqual(44)
  }
})

test('sidebar footer stays clear of chapter links while scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1536, height: 640 })
  await page.goto('/')
  await page.evaluate(() => window.scrollTo(0, 800))
  const sidebar = page.locator('.wb-sidebar')
  const scrollState = await sidebar.evaluate(element => {
    element.scrollTop = element.scrollHeight
    const footer = element.querySelector('.wb-sidebar-foot')?.getBoundingClientRect()
    const lastLink = element.querySelector('.wb-chapter-nav li:last-child a')?.getBoundingClientRect()
    return {
      scrollHeight: element.scrollHeight,
      clientHeight: element.clientHeight,
      top: element.getBoundingClientRect().top,
      footerTop: footer?.top,
      lastLinkBottom: lastLink?.bottom,
      bottom: element.getBoundingClientRect().bottom,
    }
  })

  expect(scrollState.scrollHeight).toBeGreaterThan(scrollState.clientHeight)
  expect(scrollState.top).toBe(0)
  expect(scrollState.footerTop).toBeGreaterThanOrEqual(scrollState.lastLinkBottom ?? Infinity)
  expect(scrollState.lastLinkBottom).toBeLessThanOrEqual(scrollState.bottom)
})

test('chapter figure labels stay within their cards', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [lessonId, label] of [
    ['ch07l01', 'tools · max steps · timeout · stop'],
    ['ch11l01', 'Tenant A · scoped'],
    ['ch11l01', 'Tenant B · scoped'],
  ]) {
    await page.goto(`/#/lesson/${lessonId}`)
    await page.getByRole('button', { name: /^Step 4:/ }).click()
    const fits = await page.getByText(label, { exact: true }).evaluate(element => {
      const textBounds = element.getBBox()
      const cardBounds = element.previousElementSibling?.getBBox()
      return cardBounds !== undefined && textBounds.x + textBounds.width <= cardBounds.x + cardBounds.width
    })
    expect(fits, `${label} should fit within its card`).toBe(true)
  }
})

test('quiz answers are evenly placed and each key has a rationale', () => {
  const positions = [0, 0, 0, 0]
  const verbosityOutliers: string[] = []
  let total = 0

  for (const lesson of Object.values(LESSONS)) {
    for (const block of lesson.blocks) {
      if (block.type !== 'inline_quiz' || block.question.type !== 'multiple_choice' || !block.question.options) continue
      const { options, correctAnswer, explanation } = block.question
      expect(options).toHaveLength(4)
      expect(options.filter(option => option === correctAnswer)).toHaveLength(1)
      expect(explanation.trim()).not.toBe('')
      positions[options.indexOf(correctAnswer)]++
      const distractorMaxLength = Math.max(...options.filter(option => option !== correctAnswer).map(option => option.length))
      if (correctAnswer.length > distractorMaxLength * 1.4 && correctAnswer.length - distractorMaxLength >= 12) {
        verbosityOutliers.push(block.question.id)
      }
      total++
    }

    for (const question of lesson.quiz.questions) {
      if (question.type !== 'multiple_choice') continue
      expect(question.options).toHaveLength(4)
      expect(question.correctIndex).toBeGreaterThanOrEqual(0)
      expect(question.correctIndex).toBeLessThan(question.options.length)
      expect(question.explanation.trim()).not.toBe('')
      positions[question.correctIndex]++
      const correctAnswer = question.options[question.correctIndex]
      const distractorMaxLength = Math.max(...question.options.filter((_, index) => index !== question.correctIndex).map(option => option.length))
      if (correctAnswer.length > distractorMaxLength * 1.4 && correctAnswer.length - distractorMaxLength >= 12) {
        verbosityOutliers.push(question.id)
      }
      total++
    }
  }

  expect(total).toBe(216)
  expect(Math.max(...positions) - Math.min(...positions)).toBeLessThanOrEqual(1)
  expect(verbosityOutliers, 'correct choices should not stand out by length').toEqual([])
})

test('promotes the workbook and keeps theme preferences across routes and reloads', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/#/')
  await expect(page.getByRole('heading', { name: 'GenAI system design', exact: true })).toBeVisible()
  await expect(page.getByText('0 / 36', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('link', { name: 'Start learning', exact: true }).click()
  await expect(page.getByRole('heading', { name: lesson.meta.title, exact: true, level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Course navigation' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible()
  await page.getByRole('link', { name: 'Course overview', exact: true }).first().click()
  await expect(page.getByRole('link', { name: 'Continue learning', exact: true })).toBeVisible()
  await page.goto('/#/preview')
  await expect(page).toHaveURL(/#\/$/)
  expect(errors).toEqual([])
})

test('mobile chapter navigation and lesson layouts reflow without horizontal page scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/')
  await expect(page.getByRole('navigation', { name: 'Course navigation' })).not.toBeVisible()
  await page.getByRole('button', { name: 'Open course navigation' }).click()
  await page.getByRole('link', { name: 'Chapter 3: RAG Systems', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'RAG Systems', exact: true })).toBeInViewport()
  await expect(page.getByRole('navigation', { name: 'Course navigation' })).not.toBeVisible()
  const chapter = page.locator('.wb-chapter').filter({ has: page.getByRole('heading', { name: 'RAG Systems', exact: true }) })
  await chapter.locator('summary').click()
  await page.getByRole('button', { name: 'Open course navigation' }).click()
  await page.getByRole('link', { name: 'Chapter 3: RAG Systems', exact: true }).click()
  await expect(chapter).toHaveAttribute('open', '')
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }
  await page.goto('/#/lesson/ch01l01')
  await page.setViewportSize({ width: 320, height: 844 })
  await expect(page.getByRole('heading', { name: lesson.meta.title, level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('lesson controls and quiz completion preserve progress and return keyboard focus', async ({ page }) => {
  await page.goto('/#/lesson/ch01l01')
  const step = page.getByRole('region', { name: 'Match the model to the job' })
  await step.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(step.getByText('Route the request', { exact: true })).toBeVisible()
  const inlineQuiz = page.getByRole('region', { name: 'Check your understanding' }).first()
  await inlineQuiz.getByRole('button', { name: 'A classifier that predicts a category', exact: true }).click()
  await inlineQuiz.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(inlineQuiz.getByText('Correct', { exact: true })).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  const takeQuiz = page.getByRole('button', { name: 'Take quiz', exact: true })
  await takeQuiz.click()
  const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(takeQuiz).toBeFocused()
  await takeQuiz.click()
  for (const [index, question] of lesson.quiz.questions.entries()) {
    await answerCorrectly(dialog, question)
    if (index < lesson.quiz.questions.length - 1) {
      await dialog.getByRole('button', { name: 'Next', exact: true }).click()
    }
  }
  await dialog.getByRole('button', { name: 'Submit answers' }).click()
  await expect(dialog.getByText('100%', { exact: true })).toBeVisible()
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Next lesson', exact: true })).toBeFocused()
  await page.getByRole('button', { name: 'Next lesson', exact: true }).click()
  await expect(page).toHaveURL(/#\/lesson\/ch01l02$/)
  await page.goto('/#/')
  await expect(page.getByText('1 / 36', { exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByText('1 / 36', { exact: true })).toBeVisible()
})

test('the completed course offers review rather than another unfinished lesson', async ({ page }) => {
  const completedLessons = Object.fromEntries(CURRICULUM.flatMap(chapter => chapter.lessons)
    .map(item => [item.lessonId, { completedAt: '2026-11-29T12:00:00Z' }]))
  await page.addInitScript(lessons => {
    localStorage.setItem('genai_sysdesign_progress', JSON.stringify({ lessons }))
  }, completedLessons)
  await page.goto('/#/')
  await expect(page.getByText('36 / 36', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Review course', exact: true })).toBeVisible()
})

test('all lessons remain readable on mobile after the shared style update', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({ width: 320, height: 844 })
  for (const chapter of CURRICULUM) {
    for (const item of chapter.lessons) {
      await page.goto(`/#/lesson/${item.lessonId}`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `Horizontal page overflow in ${item.lessonId}`).toBe(true)
    }
  }
  expect(errors).toEqual([])
})

test('chapter 2 lessons teach and check retrieval decisions in short sessions', async ({ page }) => {
  for (const lesson of chapter2Lessons) {
    expect(lesson.meta.estimatedMinutes).toBeLessThanOrEqual(10)
    const inlineQuizzes = lesson.blocks.filter(block => block.type === 'inline_quiz')
    expect(inlineQuizzes.length).toBeGreaterThanOrEqual(2)

    await page.goto(`/#/lesson/${lesson.meta.id}`)
    await expect(page.getByRole('heading', { name: lesson.meta.title, exact: true, level: 1 })).toBeVisible()
    const check = page.getByRole('region', { name: 'Check your understanding' }).first()
    const question = inlineQuizzes[0]
    if (question.type !== 'inline_quiz' || question.question.type !== 'multiple_choice') {
      throw new Error(`Expected a multiple-choice inline check in ${lesson.meta.id}`)
    }
    await check.getByRole('button', { name: question.question.correctAnswer, exact: true }).click()
    await check.getByRole('button', { name: 'Check answer', exact: true }).click()
    await expect(check.getByText('Correct', { exact: true })).toBeVisible()

    const dialog = await takeLessonQuiz(page, lesson, answerCorrectly)
    await expect(dialog.getByText('100%', { exact: true })).toBeVisible()
    await dialog.getByRole('button', { name: 'Continue', exact: true }).click()
  }
})

test('chapter 3 lessons teach a RAG pipeline in short, testable sessions', async ({ page }) => {
  for (const lesson of chapter3Lessons) {
    expect(lesson.meta.estimatedMinutes).toBeLessThanOrEqual(10)
    const inlineQuizzes = lesson.blocks.filter(block => block.type === 'inline_quiz')
    expect(inlineQuizzes.length).toBeGreaterThanOrEqual(2)

    await page.goto(`/#/lesson/${lesson.meta.id}`)
    await expect(page.getByRole('heading', { name: lesson.meta.title, exact: true, level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Your goal', exact: true })).toBeVisible()
    const check = page.getByRole('region', { name: 'Check your understanding' }).first()
    const question = inlineQuizzes[0]
    if (question.type !== 'inline_quiz' || question.question.type !== 'multiple_choice') {
      throw new Error(`Expected a multiple-choice inline check in ${lesson.meta.id}`)
    }
    await check.getByRole('button', { name: question.question.correctAnswer, exact: true }).click()
    await check.getByRole('button', { name: 'Check answer', exact: true }).click()
    await expect(check.getByText('Correct', { exact: true })).toBeVisible()

    const dialog = await takeLessonQuiz(page, lesson, answerCorrectly)
    await expect(dialog.getByText('100%', { exact: true })).toBeVisible()
    await dialog.getByRole('button', { name: 'Continue', exact: true }).click()
  }
})

test('estimation calculators and mock interviews support focused practice', async ({ page }) => {
  for (const lessonId of ['ch10l01', 'ch10l02', 'ch10l03']) {
    await page.goto(`/#/lesson/${lessonId}`)
    await page.getByRole('button', { name: 'Validate', exact: true }).click()
    await expect(page.getByText('All estimates are within the expected range', { exact: true })).toBeVisible()
  }

  await page.goto('/#/lesson/ch11l01')
  await page.getByRole('button', { name: 'Start interview', exact: true }).click()
  await expect(page.getByRole('textbox', { name: 'Your notes and solution' })).toBeVisible()
  await page.getByRole('button', { name: 'Finish', exact: true }).click()
  await page.getByRole('button', { name: 'Reveal model answer', exact: true }).click()
  await expect(page.getByText('Model answer', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Show rubric', exact: true }).click()
  await expect(page.getByText('Requirements', { exact: true })).toBeVisible()
})

test('every lesson follows the short-session learning contract', () => {
  for (const chapter of CURRICULUM) {
    for (const item of chapter.lessons) {
      const lesson = LESSONS[item.lessonId]
      const text = lesson.blocks.filter(block => block.type === 'text')
      const proseWords = text.reduce((count, block) => count + block.content.split(/\s+/).filter(Boolean).length, 0)
      const specialBlockType = chapter.chapterNum === 10
        ? 'estimation_calc'
        : chapter.chapterNum === 11
          ? 'mock_interview'
          : undefined

      expect(lesson.meta.id).toBe(item.lessonId)
      expect(lesson.meta.estimatedMinutes).toBeLessThanOrEqual(10)
      expect(proseWords).toBeGreaterThanOrEqual(150)
      expect(proseWords).toBeLessThanOrEqual(350)
      expect(lesson.blocks.length).toBeLessThanOrEqual(specialBlockType ? 8 : 7)
      expect(text).toHaveLength(2)
      expect(text.some(block => block.content.startsWith('## Your goal'))).toBe(true)
      expect(lesson.blocks.filter(block => block.type === 'step_through')).toHaveLength(1)
      for (const block of lesson.blocks) {
        if (block.type === 'step_through' && block.figure) {
          expect(FIGURES[block.figure].scenes, `${item.lessonId} needs one figure scene per step`)
            .toHaveLength(block.steps.length)
        }
      }
      expect(lesson.blocks.filter(block => block.type === 'inline_quiz')).toHaveLength(2)
      expect(lesson.blocks.filter(block => block.type === 'hint')).toHaveLength(1)
      expect(lesson.blocks.filter(block => block.type === 'estimation_calc' || block.type === 'mock_interview')
        .map(block => block.type)).toEqual(specialBlockType ? [specialBlockType] : [])
      expect(lesson.quiz.questions.filter(question => question.type === 'multiple_choice')).toHaveLength(4)
      expect(lesson.quiz.questions).toHaveLength(5)
    }
  }
})

test('every lesson quiz ends with one recall question grounded in the lesson', () => {
  const kinds = { fill_blank: 0, drag_match: 0 }
  for (const data of Object.values(LESSONS)) {
    const recall = data.quiz.questions.filter(question => question.type !== 'multiple_choice')
    expect(recall, `${data.meta.id} needs one recall question`).toHaveLength(1)
    const [question] = recall
    const source = lessonSource(data)
    expect(question.id).toBe(`${data.meta.id}-q5`)
    expect(data.quiz.questions.at(-1)).toBe(question)
    expect(question.explanation.trim()).not.toBe('')

    if (question.type === 'fill_blank') {
      kinds.fill_blank++
      const prompt = ` ${normalizeAnswer(question.prompt)} `
      expect(question.caseSensitive).toBe(false)
      expect(question.acceptedAnswers.length).toBeGreaterThan(0)
      for (const answer of question.acceptedAnswers) {
        expect(prompt, `${question.id} prompt gives away "${answer}"`).not.toContain(` ${normalizeAnswer(answer)} `)
      }
      expect(source, `${question.id} answer should come from the lesson`).toContain(` ${normalizeAnswer(question.acceptedAnswers[0])} `)
    } else if (question.type === 'drag_match') {
      kinds.drag_match++
      const lefts = question.pairs.map(pair => normalizeAnswer(pair.left))
      const rights = question.pairs.map(pair => normalizeAnswer(pair.right))
      expect(question.pairs.length).toBeGreaterThanOrEqual(3)
      expect(question.pairs.length).toBeLessThanOrEqual(4)
      expect(new Set(lefts).size).toBe(lefts.length)
      expect(new Set(rights).size).toBe(rights.length)
      for (const [index, left] of lefts.entries()) {
        expect(source, `${question.id} term "${question.pairs[index].left}" should come from the lesson`).toContain(` ${left} `)
        expect(rights[index], `${question.id} match repeats its term`).not.toContain(left)
      }
    }
  }
  expect(kinds.fill_blank).toBeGreaterThanOrEqual(12)
  expect(kinds.drag_match).toBeGreaterThanOrEqual(12)
})

test('recall questions are not answered by the quiz questions shown before them', () => {
  const keyWords = (text: string) => new Set(normalizeAnswer(text).split(' ').filter(word => word.length >= 4).map(word => word.replace(/s$/, '')))
  const giveaways: string[] = []
  for (const data of Object.values(LESSONS)) {
    const choices = data.quiz.questions.filter((question): question is MCQQuestion => question.type === 'multiple_choice')
    const recall = data.quiz.questions.at(-1)!
    if (recall.type === 'fill_blank') {
      const shown = ` ${choices.map(question => normalizeAnswer([question.prompt, ...question.options].join(' '))).join(' ')} `
      for (const answer of recall.acceptedAnswers) {
        if (shown.includes(` ${normalizeAnswer(answer)} `)) giveaways.push(`${recall.id}: an earlier quiz question shows "${answer}"`)
      }
    } else if (recall.type === 'drag_match') {
      for (const pair of recall.pairs) {
        const words = keyWords(pair.right)
        for (const question of choices) {
          const answerWords = keyWords(question.options[question.correctIndex])
          const shared = [...words].filter(word => answerWords.has(word)).length
          if (shared / words.size >= 0.5) giveaways.push(`${recall.id}: "${pair.right}" restates the answer to "${question.prompt}"`)
        }
      }
    }
  }
  expect(giveaways).toEqual([])
})

test('no matching answer starts beside its own term', () => {
  const aligned: string[] = []
  for (const data of Object.values(LESSONS)) {
    for (const question of data.quiz.questions) {
      if (question.type !== 'drag_match') continue
      const rights = question.pairs.map(pair => pair.right)
      const shown = seededDerangedOrder(rights, question.id)
      expect([...shown].sort()).toEqual([...rights].sort())
      shown.forEach((right, index) => { if (right === rights[index]) aligned.push(`${question.id}: "${right}"`) })
    }
  }
  expect(aligned).toEqual([])
})

test('typed recall answers tolerate case, hyphens, and trailing punctuation', () => {
  const question: QuizQuestion = {
    id: 'sample', type: 'fill_blank', prompt: 'Name the latency metric.',
    acceptedAnswers: ['time to first token', 'TTFT'], caseSensitive: false, explanation: 'Sample', points: 10,
  }
  expect(scoreQuestion(question, ' Time-to-first-token. ')).toBe(true)
  expect(scoreQuestion(question, 'ttft')).toBe(true)
  expect(scoreQuestion(question, 'time to last token')).toBe(false)
})

test('recalled questions return after 1, 3, and 7 days, then retire', () => {
  const missed = scheduleMiss('sample-q1', 'sample', '2026-03-30')
  expect(missed).toEqual({ questionId: 'sample-q1', lessonId: 'sample', box: 1, dueDate: '2026-03-31' })
  const second = scheduleReview(missed, true, '2026-03-31')
  expect(second).toMatchObject({ box: 2, dueDate: '2026-04-03' })
  const third = scheduleReview(second!, true, '2026-04-03')
  expect(third).toMatchObject({ box: 3, dueDate: '2026-04-10' })
  expect(scheduleReview(third!, true, '2026-04-10')).toBeNull()
  expect(scheduleReview(third!, false, '2026-04-10')).toMatchObject({ box: 1, dueDate: '2026-04-11' })
})

test('due missed questions can be recalled from the course overview', async ({ page }) => {
  const source = LESSONS.ch02l01
  const inline = source.blocks.find(block => block.type === 'inline_quiz')
  const quizQuestion = source.quiz.questions.find(question => question.type === 'multiple_choice')
  if (inline?.type !== 'inline_quiz' || quizQuestion?.type !== 'multiple_choice') throw new Error('Expected ch02l01 checks')
  const queue = Object.fromEntries([inline.question.id, quizQuestion.id].map(questionId =>
    [questionId, { questionId, lessonId: 'ch02l01', box: 1, dueDate: '2020-01-01' }]))
  await page.addInitScript(({ key, reviewQueue }) => {
    if (sessionStorage.getItem('seeded')) return
    sessionStorage.setItem('seeded', 'yes')
    localStorage.setItem(key, JSON.stringify({ lessons: {}, reviewQueue }))
  }, { key: PROGRESS_KEY, reviewQueue: queue })

  await page.goto('/#/')
  const review = page.getByRole('region', { name: 'Spaced review' })
  await expect(review.getByRole('heading', { name: '2 questions due', exact: true })).toBeVisible()
  await review.getByRole('link', { name: 'Start review', exact: true }).click()
  await expect(page).toHaveURL(/#\/review$/)
  await expect(page.getByRole('heading', { name: 'Spaced review', exact: true, level: 1 })).toBeVisible()

  const session = page.getByRole('region', { name: 'Review question' })
  await session.getByRole('button', { name: inline.question.correctAnswer, exact: true }).click()
  await session.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(session.getByText('Correct', { exact: true })).toBeVisible()
  await expect(session.getByText('Next review in 3 days', { exact: true })).toBeVisible()
  await session.getByRole('button', { name: 'Next question', exact: true }).click()

  await answerIncorrectly(session, quizQuestion)
  await session.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(session.getByText('Incorrect', { exact: true })).toBeVisible()
  await expect(session.getByText('Next review tomorrow', { exact: true })).toBeVisible()
  await session.getByRole('button', { name: 'Finish review', exact: true }).click()

  await expect(page.getByRole('heading', { name: 'Review complete', exact: true })).toBeVisible()
  await expect(page.getByText('1 of 2 recalled', { exact: true })).toBeVisible()
  const { reviewQueue } = await storedProgress(page)
  expect(reviewQueue[inline.question.id]).toMatchObject({ box: 2, dueDate: localDay(3) })
  expect(reviewQueue[quizQuestion.id]).toMatchObject({ box: 1, dueDate: localDay(1) })

  await page.getByRole('link', { name: 'Back to course overview', exact: true }).click()
  await expect(review.getByRole('heading', { name: 'Nothing due today', exact: true })).toBeVisible()
  await expect(review.getByText('Next review tomorrow.', { exact: true })).toBeVisible()
  await expect(review.getByRole('link', { name: 'Start review' })).toHaveCount(0)
})

test('a wrong inline answer is explained and queued for review tomorrow', async ({ page }) => {
  const block = LESSONS.ch01l01.blocks.find(item => item.type === 'inline_quiz')
  if (block?.type !== 'inline_quiz' || !block.question.options) throw new Error('Expected a ch01l01 inline check')
  const wrong = block.question.options.find(option => option !== block.question.correctAnswer)!
  await page.goto('/#/lesson/ch01l01')
  const check = page.getByRole('region', { name: 'Check your understanding' }).first()
  await check.getByRole('button', { name: wrong, exact: true }).click()
  await check.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(check.getByText('Incorrect', { exact: true })).toBeVisible()
  await expect(check.getByText('This question comes back for review tomorrow.', { exact: true })).toBeVisible()
  await expect(check.getByText('+10 XP', { exact: true })).toHaveCount(0)
  const { reviewQueue } = await storedProgress(page)
  expect(reviewQueue[block.question.id]).toEqual({
    questionId: block.question.id, lessonId: 'ch01l01', box: 1, dueDate: localDay(1),
  })
})

test('first-try correct inline answers celebrate, earn XP, and drop particles when motion is reduced', async ({ page }) => {
  const checks = LESSONS.ch01l01.blocks.filter(item => item.type === 'inline_quiz')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#/lesson/ch01l01')
  const first = page.getByRole('region', { name: 'Check your understanding' }).first()
  if (checks[0]?.type !== 'inline_quiz') throw new Error('Expected a ch01l01 inline check')
  await first.getByRole('button', { name: checks[0].question.correctAnswer, exact: true }).click()
  await first.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(first.getByText('Correct', { exact: true })).toBeVisible()
  await expect(first.getByText('+10 XP', { exact: true })).toBeVisible()
  await expect(first.locator('.wb-burst')).toHaveCount(1)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  const second = page.getByRole('region', { name: 'Check your understanding' }).nth(1)
  if (checks[1]?.type !== 'inline_quiz') throw new Error('Expected a second ch01l01 inline check')
  await second.getByRole('button', { name: checks[1].question.correctAnswer, exact: true }).click()
  await second.getByRole('button', { name: 'Check answer', exact: true }).click()
  await expect(second.getByText('+10 XP', { exact: true })).toBeVisible()
  await expect(second.locator('.wb-burst')).toHaveCount(0)
  expect((await storedProgress(page)).totalXP).toBe(20)
})

test('a passed quiz counts up with a celebration that reduced motion skips', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#/lesson/ch01l01')
  let dialog = await takeLessonQuiz(page, LESSONS.ch01l01, answerCorrectly)
  await expect(dialog.getByText('100%', { exact: true })).toBeVisible()
  await expect(dialog.getByText('Quiz passed', { exact: true })).toBeVisible()
  await expect(dialog.locator('.wb-confetti')).toHaveCount(1)
  await dialog.getByRole('button', { name: 'Continue', exact: true }).click()

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#/lesson/ch01l02')
  dialog = await takeLessonQuiz(page, LESSONS.ch01l02, answerCorrectly)
  await expect(dialog.getByText('100%', { exact: true })).toBeVisible()
  await expect(dialog.locator('.wb-confetti')).toHaveCount(0)
})

test('a failed quiz encourages a retry and queues each missed question', async ({ page }) => {
  await page.goto('/#/lesson/ch01l01')
  const dialog = await takeLessonQuiz(page, LESSONS.ch01l01, answerIncorrectly)
  await expect(dialog.getByText('0%', { exact: true })).toBeVisible()
  await expect(dialog.getByText('5 missed questions come back for review tomorrow.', { exact: true })).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Retry quiz', exact: true })).toBeVisible()
  await expect(dialog.locator('.wb-confetti')).toHaveCount(0)
  const { reviewQueue } = await storedProgress(page)
  expect(Object.keys(reviewQueue).sort()).toEqual(LESSONS.ch01l01.quiz.questions.map(question => question.id).sort())
})
