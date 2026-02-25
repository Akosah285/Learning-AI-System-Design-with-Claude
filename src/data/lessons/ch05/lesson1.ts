import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch05l01',
    chapter: 5,
    lesson: 1,
    title: 'Prompt Design Patterns',
    subtitle: 'Proven patterns for crafting effective prompts that produce reliable outputs.',
    estimatedMinutes: 20,
    tags: ['prompts', 'patterns', 'design'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch05l01-intro',
      content: '## Prompt Design Patterns\n\nPrompt engineering is both an art and a science. Effective prompts follow established patterns: **few-shot examples**, **chain-of-thought reasoning**, **role assignment**, and **structured output formatting**.\n\nIn this lesson, we\'ll explore the most important prompt design patterns, when to use each, and how to combine them for complex GenAI system behaviors.',
    },
    {
      type: 'hint',
      id: 'ch05l01-hint1',
      summary: 'Chain-of-thought improves reasoning',
      content: 'Adding "Let\'s think step by step" or providing worked examples with reasoning steps can dramatically improve LLM performance on complex tasks. This is especially effective for math, logic, and multi-step planning problems.',
    },
  ],
  quiz: {
    id: 'ch05l01-quiz',
    lessonId: 'ch05l01',
    questions: [
      {
        id: 'ch05l01-q1',
        type: 'multiple_choice',
        prompt: 'Which prompt pattern is most effective for improving LLM reasoning on complex tasks?',
        options: [
          'Using shorter prompts',
          'Chain-of-thought prompting',
          'Removing all examples',
          'Using only system messages',
        ],
        correctIndex: 1,
        explanation: 'Chain-of-thought prompting, which encourages the model to show its reasoning steps, dramatically improves performance on complex reasoning tasks like math, logic, and multi-step planning.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
