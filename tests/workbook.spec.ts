import { test, expect } from '@playwright/test'
import { CURRICULUM } from '../src/data/curriculum'
import { lesson } from '../src/data/lessons/ch01/lesson1'
import { lesson as ch02l01 } from '../src/data/lessons/ch02/lesson1'
import { lesson as ch02l02 } from '../src/data/lessons/ch02/lesson2'
import { lesson as ch02l03 } from '../src/data/lessons/ch02/lesson3'
import { lesson as ch03l01 } from '../src/data/lessons/ch03/lesson1'
import { lesson as ch03l02 } from '../src/data/lessons/ch03/lesson2'
import { lesson as ch03l03 } from '../src/data/lessons/ch03/lesson3'

const chapter2Lessons = [ch02l01, ch02l02, ch02l03]
const chapter3Lessons = [ch03l01, ch03l02, ch03l03]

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
  const step = page.getByRole('region', { name: 'Discriminative Models — Step by Step' })
  await step.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(step.getByText('Support Vector Machines (SVMs)', { exact: true })).toBeVisible()
  const inlineQuiz = page.getByRole('region', { name: 'Check your understanding' }).first()
  await inlineQuiz.getByRole('button', { name: 'Support Vector Machines', exact: true }).click()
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
