import { test } from '@playwright/test'
import { writeFileSync } from 'node:fs'
import { LESSONS } from '../src/data/lessons'

test('scratch dump', () => {
  const out: string[] = []
  for (const data of Object.values(LESSONS)) {
    out.push(`=== ${data.meta.id} ${data.meta.title}`)
    for (const q of data.quiz.questions) {
      if (q.type === 'multiple_choice') {
        out.push(`MCQ: ${q.prompt}`)
        q.options.forEach((o, i) => out.push(`   ${i === q.correctIndex ? '*' : '-'} ${o}`))
      } else if (q.type === 'fill_blank') {
        out.push(`RECALL fill: ${q.prompt} => ${q.acceptedAnswers.join(' | ')}`)
      } else if (q.type === 'drag_match') {
        out.push(`RECALL drag: ${q.prompt}`)
        q.pairs.forEach(p => out.push(`   ${p.left} -> ${p.right}`))
      }
    }
    for (const b of data.blocks) {
      if (b.type === 'inline_quiz') out.push(`INLINE: ${JSON.stringify(b.question).slice(0, 400)}`)
    }
  }
  writeFileSync('C:/Users/akwasiakosah/.copilot/session-state/2fafebb9-ac18-4a80-a5df-4ff925f3e9ae/files/quiz-dump.txt', out.join('\n'))
})
