import type { FigureId, LessonBlock, LessonData, LessonMeta, QuizQuestion, StepThroughBlock } from '../../types'

type OptionIndex = 0 | 1 | 2 | 3

interface CheckPrompt {
  prompt: string
  options: [string, string, string, string]
  correctIndex: OptionIndex
  explanation: string
}

/** A recall question asks learners to produce or pair terms instead of recognising them. */
export type RecallPrompt =
  | { type: 'fill_blank'; prompt: string; acceptedAnswers: string[]; explanation: string }
  | { type: 'drag_match'; prompt: string; pairs: Array<{ left: string; right: string }>; explanation: string }

export function createRecallQuestion(lessonId: string, recall: RecallPrompt): QuizQuestion {
  const id = `${lessonId}-q5`
  return recall.type === 'fill_blank'
    ? { id, ...recall, caseSensitive: false, points: 10 }
    : { id, ...recall, points: 10 }
}

interface ShortLessonConfig {
  meta: LessonMeta
  intro: string
  stepsTitle: string
  stepsFigure?: FigureId
  steps: StepThroughBlock['steps']
  firstCheck: CheckPrompt
  continuation: string
  secondCheck: CheckPrompt
  hint: { summary: string; content: string }
  review: [CheckPrompt, CheckPrompt, CheckPrompt, CheckPrompt]
  recall: RecallPrompt
  extraBlock?: LessonBlock
}

export function createShortLesson(config: ShortLessonConfig): LessonData {
  const { meta, intro, stepsTitle, stepsFigure, steps, firstCheck, continuation, secondCheck, hint, review, recall, extraBlock } = config
  const createInlineQuiz = (check: CheckPrompt, number: 1 | 2): LessonBlock => ({
    type: 'inline_quiz',
    id: `${meta.id}-check-${number}`,
    question: {
      id: `${meta.id}-inline-q${number}`,
      type: 'multiple_choice',
      prompt: check.prompt,
      options: check.options,
      correctAnswer: check.options[check.correctIndex],
      explanation: check.explanation,
    },
  })

  const blocks: LessonBlock[] = [
    { type: 'text', id: `${meta.id}-intro`, content: intro },
    { type: 'step_through', id: `${meta.id}-flow`, title: stepsTitle, ...(stepsFigure ? { figure: stepsFigure } : {}), steps },
    createInlineQuiz(firstCheck, 1),
    { type: 'text', id: `${meta.id}-continuation`, content: continuation },
    createInlineQuiz(secondCheck, 2),
    ...(extraBlock ? [extraBlock] : []),
    { type: 'hint', id: `${meta.id}-hint`, ...hint },
  ]

  return {
    meta,
    blocks,
    quiz: {
      id: `${meta.id}-quiz`,
      lessonId: meta.id,
      questions: [
        ...review.map((question, index): QuizQuestion => ({
          id: `${meta.id}-q${index + 1}`,
          type: 'multiple_choice',
          prompt: question.prompt,
          options: question.options,
          correctIndex: question.correctIndex,
          explanation: question.explanation,
          points: 10,
        })),
        createRecallQuestion(meta.id, recall),
      ],
      passingScore: 70,
    },
  }
}
