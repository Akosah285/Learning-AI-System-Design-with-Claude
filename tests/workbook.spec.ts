import { test, expect } from '@playwright/test'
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
    if (question.type === 'multiple_choice') {
      await dialog.getByRole('button', { name: question.options[question.correctIndex], exact: true }).click()
    } else if (question.type === 'fill_blank') {
      await dialog.getByRole('textbox').fill(question.acceptedAnswers[0])
    }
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

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await page.getByRole('button', { name: 'Take quiz', exact: true }).click()
    const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
    for (const [index, quizQuestion] of lesson.quiz.questions.entries()) {
      if (quizQuestion.type !== 'multiple_choice') {
        throw new Error(`Expected multiple-choice review questions in ${lesson.meta.id}`)
      }
      await dialog.getByRole('button', { name: quizQuestion.options[quizQuestion.correctIndex], exact: true }).click()
      if (index < lesson.quiz.questions.length - 1) {
        await dialog.getByRole('button', { name: 'Next', exact: true }).click()
      }
    }
    await dialog.getByRole('button', { name: 'Submit answers' }).click()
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

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await page.getByRole('button', { name: 'Take quiz', exact: true }).click()
    const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
    for (const [index, quizQuestion] of lesson.quiz.questions.entries()) {
      if (quizQuestion.type !== 'multiple_choice') {
        throw new Error(`Expected multiple-choice review questions in ${lesson.meta.id}`)
      }
      await dialog.getByRole('button', { name: quizQuestion.options[quizQuestion.correctIndex], exact: true }).click()
      if (index < lesson.quiz.questions.length - 1) {
        await dialog.getByRole('button', { name: 'Next', exact: true }).click()
      }
    }
    await dialog.getByRole('button', { name: 'Submit answers' }).click()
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
      expect(lesson.quiz.questions).toHaveLength(4)
    }
  }
})
