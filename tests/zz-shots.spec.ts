import { test, type Locator, type Page } from '@playwright/test'
import type { LessonData, QuizQuestion } from '../src/types'
import { LESSONS } from '../src/data/lessons'

const OUT = 'C:/Users/akwasiakosah/.copilot/session-state/2fafebb9-ac18-4a80-a5df-4ff925f3e9ae/files/shots'
const KEY = 'genai_sysdesign_progress'

async function answer(dialog: Locator, q: QuizQuestion, right: boolean) {
  if (q.type === 'multiple_choice') {
    const option = right ? q.options[q.correctIndex] : q.options.find((_, i) => i !== q.correctIndex)!
    await dialog.getByRole('button', { name: option, exact: true }).click()
  } else if (q.type === 'fill_blank') {
    await dialog.getByRole('textbox', { name: 'Your answer' }).fill(right ? q.acceptedAnswers[0] : 'not sure')
  } else if (right) {
    for (const pair of q.pairs) {
      await dialog.getByRole('button', { name: pair.left, exact: true }).click()
      await dialog.getByRole('button', { name: pair.right, exact: true }).click()
    }
  }
}

async function runQuiz(page: Page, data: LessonData, pattern: boolean[]) {
  await page.goto(`/#/lesson/${data.meta.id}`)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.getByRole('button', { name: 'Take quiz', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
  for (const [i, q] of data.quiz.questions.entries()) {
    await answer(dialog, q, pattern[i])
    if (i < data.quiz.questions.length - 1) await dialog.getByRole('button', { name: 'Next', exact: true }).click()
  }
  await dialog.getByRole('button', { name: 'Submit answers' }).click()
  return dialog
}

test.use({ viewport: { width: 1280, height: 900 } })

test('inline feedback', async ({ page }) => {
  const checks = LESSONS.ch01l02.blocks.filter(b => b.type === 'inline_quiz')
  if (checks[0]?.type !== 'inline_quiz' || checks[1]?.type !== 'inline_quiz') throw new Error('no checks')
  await page.goto('/#/lesson/ch01l02')
  const first = page.getByRole('region', { name: 'Check your understanding' }).first()
  await first.getByRole('button', { name: checks[0].question.correctAnswer, exact: true }).click()
  await first.getByRole('button', { name: 'Check answer', exact: true }).click()
  await page.waitForTimeout(260)
  await first.screenshot({ path: `${OUT}/inline-correct-burst.png` })
  await page.waitForTimeout(1400)
  await first.screenshot({ path: `${OUT}/inline-correct-settled.png` })
  const second = page.getByRole('region', { name: 'Check your understanding' }).nth(1)
  const wrong = checks[1].question.options!.find(o => o !== checks[1].question.correctAnswer)!
  await second.getByRole('button', { name: wrong, exact: true }).click()
  await second.getByRole('button', { name: 'Check answer', exact: true }).click()
  await page.waitForTimeout(800)
  await second.screenshot({ path: `${OUT}/inline-incorrect.png` })
})

test('quiz passed', async ({ page }) => {
  const dialog = await runQuiz(page, LESSONS.ch01l02, [true, true, true, false, true])
  await page.waitForTimeout(1500 + 500)
  await dialog.screenshot({ path: `${OUT}/quiz-pass-midway.png` })
  await page.waitForTimeout(1800)
  await dialog.screenshot({ path: `${OUT}/quiz-pass.png` })
})

test('quiz failed', async ({ page }) => {
  const dialog = await runQuiz(page, LESSONS.ch01l02, [false, true, false, false, true])
  await page.waitForTimeout(3500)
  await dialog.screenshot({ path: `${OUT}/quiz-fail.png` })
})

test('drag match', async ({ page }) => {
  const data = LESSONS.ch02l03
  const q = data.quiz.questions.at(-1)!
  if (q.type !== 'drag_match') throw new Error('expected drag_match')
  await page.goto(`/#/lesson/${data.meta.id}`)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.getByRole('button', { name: 'Take quiz', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Lesson quiz' })
  for (const [i, item] of data.quiz.questions.entries()) {
    if (i === data.quiz.questions.length - 1) break
    await answer(dialog, item, true)
    await dialog.getByRole('button', { name: 'Next', exact: true }).click()
  }
  await dialog.getByRole('button', { name: q.pairs[0].left, exact: true }).click()
  await dialog.getByRole('button', { name: q.pairs[0].right, exact: true }).click()
  await dialog.getByRole('button', { name: q.pairs[1].left, exact: true }).click()
  await dialog.getByRole('button', { name: q.pairs[2].right, exact: true }).click()
  await dialog.getByRole('button', { name: q.pairs[2].left, exact: true }).click()
  await page.waitForTimeout(300)
  await dialog.screenshot({ path: `${OUT}/drag-match.png` })
})

test('review flow', async ({ page }) => {
  const source = LESSONS.ch02l01
  const ids = [
    ...source.blocks.flatMap(b => (b.type === 'inline_quiz' ? [b.question.id] : [])),
    ...source.quiz.questions.filter(q => q.type === 'multiple_choice').map(q => q.id),
  ]
  const queue = Object.fromEntries(ids.map(id => [id, { questionId: id, lessonId: 'ch02l01', box: 1, dueDate: '2020-01-01' }]))
  await page.addInitScript(({ key, reviewQueue }) => {
    if (sessionStorage.getItem('seeded')) return
    sessionStorage.setItem('seeded', 'yes')
    localStorage.setItem(key, JSON.stringify({ lessons: {}, reviewQueue }))
  }, { key: KEY, reviewQueue: queue })
  await page.goto('/#/')
  const card = page.getByRole('region', { name: 'Spaced review' })
  await card.scrollIntoViewIfNeeded()
  await card.screenshot({ path: `${OUT}/dashboard-review-card.png` })
  await page.screenshot({ path: `${OUT}/dashboard.png` })
  await card.getByRole('link', { name: 'Start review' }).click()
  const session = page.getByRole('region', { name: 'Review question' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${OUT}/review-question.png` })
  const first = source.blocks.find(b => b.type === 'inline_quiz')
  if (first?.type !== 'inline_quiz') throw new Error('no inline')
  await session.getByRole('button', { name: first.question.correctAnswer, exact: true }).click()
  await session.getByRole('button', { name: 'Check answer', exact: true }).click()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/review-correct.png` })
  for (let i = 0; i < 4; i++) {
    await session.getByRole('button', { name: /Next question|Finish review/ }).click()
    await page.waitForTimeout(250)
    const text = await session.textContent()
    const all = [...source.blocks.flatMap(b => (b.type === 'inline_quiz' ? [b.question] : [])), ...source.quiz.questions]
    const current = all.find(q => text?.includes(q.prompt))
    if (!current) break
    const correct = current.type === 'multiple_choice' && 'correctIndex' in current
      ? (current as { options: string[]; correctIndex: number }).options[(current as { correctIndex: number }).correctIndex]
      : (current as { correctAnswer?: string }).correctAnswer
    await session.getByRole('button', { name: correct!, exact: true }).click()
    await session.getByRole('button', { name: 'Check answer', exact: true }).click()
  }
  await session.getByRole('button', { name: /Next question|Finish review/ }).click().catch(() => {})
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/review-summary.png` })
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } })
  test('quiz pass mobile', async ({ page }) => {
    const dialog = await runQuiz(page, LESSONS.ch01l02, [true, true, true, true, true])
    await page.waitForTimeout(3800)
    await dialog.screenshot({ path: `${OUT}/mobile-quiz-pass.png` })
  })
})
