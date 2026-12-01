import type { LessonData } from '../../types'

function shuffle<T>(values: T[], seed: string): T[] {
  const shuffled = [...values]
  let state = 2166136261
  for (const character of seed) state = Math.imul(state ^ character.charCodeAt(0), 16777619) >>> 0

  for (let index = shuffled.length - 1; index > 0; index--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const swapIndex = state % (index + 1)
    const current = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = current
  }
  return shuffled
}

function moveCorrectAnswer(options: string[], correctAnswer: string, position: number, questionId: string): string[] {
  if (options.length !== 4 || options.filter(option => option === correctAnswer).length !== 1) {
    throw new Error(`Question ${questionId} must have four choices and one unique correct answer`)
  }

  const distractors = shuffle(options.filter(option => option !== correctAnswer), questionId)
  distractors.splice(position, 0, correctAnswer)
  return distractors
}

function targetPositions(questionIds: string[], seed: string): Map<string, number> {
  const slots = questionIds.map((_, index) => index % 4)
  return new Map(shuffle(slots, seed).map((slot, index) => [questionIds[index], slot]))
}

function requirePosition(positions: Map<string, number>, questionId: string): number {
  const position = positions.get(questionId)
  if (position === undefined) throw new Error(`No answer position assigned for ${questionId}`)
  return position
}

export function balanceAnswerOptions(lessons: Record<string, LessonData>): Record<string, LessonData> {
  const lessonValues = Object.values(lessons)
  const inlineIds = lessonValues.flatMap(lesson => lesson.blocks.flatMap(block =>
    block.type === 'inline_quiz' && block.question.type === 'multiple_choice' && block.question.options
      ? [block.question.id]
      : [],
  ))
  const inlinePositions = targetPositions(inlineIds, 'inline-checks')
  const reviewPositions = new Map<string, number>()

  for (const lesson of lessonValues) {
    const questions = lesson.quiz.questions.filter(question => question.type === 'multiple_choice')
    const positions = shuffle(questions.map((_, index) => index % 4), `${lesson.meta.id}:review`)
    questions.forEach((question, index) => reviewPositions.set(question.id, positions[index]))
  }

  return Object.fromEntries(Object.entries(lessons).map(([lessonId, lesson]) => {
    const blocks = lesson.blocks.map(block => {
      if (block.type !== 'inline_quiz' || block.question.type !== 'multiple_choice') return block
      const { options, correctAnswer, id } = block.question
      if (!options) throw new Error(`Multiple-choice question ${id} is missing its choices`)
      return {
        ...block,
        question: {
          ...block.question,
          options: moveCorrectAnswer(options, correctAnswer, requirePosition(inlinePositions, id), id),
        },
      }
    })
    const questions = lesson.quiz.questions.map(question => {
      if (question.type !== 'multiple_choice') return question
      const correctAnswer = question.options[question.correctIndex]
      if (correctAnswer === undefined) throw new Error(`Question ${question.id} has an invalid answer key`)
      const correctIndex = requirePosition(reviewPositions, question.id)
      return {
        ...question,
        options: moveCorrectAnswer(question.options, correctAnswer, correctIndex, question.id),
        correctIndex,
      }
    })
    return [lessonId, { ...lesson, blocks, quiz: { ...lesson.quiz, questions } }]
  })) as Record<string, LessonData>
}
