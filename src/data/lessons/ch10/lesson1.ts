import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch10l01',
    chapter: 10,
    lesson: 1,
    title: 'Estimation Fundamentals',
    subtitle: 'Core techniques for back-of-envelope calculations in system design interviews.',
    estimatedMinutes: 18,
    tags: ['estimation', 'math', 'fundamentals'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch10l01-intro',
      content: '## Estimation Fundamentals\n\nBack-of-envelope estimation is a critical interview skill. You need to quickly estimate **throughput**, **storage**, **bandwidth**, and **cost** for GenAI systems using reasonable assumptions and simple arithmetic.\n\nWe\'ll cover the essential numbers you should memorize (token costs, GPU FLOPS, network bandwidth), estimation frameworks, and practice with common GenAI scenarios.',
    },
    {
      type: 'hint',
      id: 'ch10l01-hint1',
      summary: 'Round aggressively, show your work',
      content: 'Interviewers care about your process, not exact numbers. Round to powers of 10, state your assumptions clearly, and show each step. Being off by 2x is fine; being off by 100x suggests a flawed mental model.',
    },
  ],
  quiz: {
    id: 'ch10l01-quiz',
    lessonId: 'ch10l01',
    questions: [
      {
        id: 'ch10l01-q1',
        type: 'multiple_choice',
        prompt: 'What is most important in back-of-envelope estimation during interviews?',
        options: [
          'Getting the exact number right',
          'Using a calculator',
          'Showing your reasoning process and stating assumptions clearly',
          'Memorizing all possible answers',
        ],
        correctIndex: 2,
        explanation: 'Interviewers care most about your reasoning process, clear assumptions, and logical derivation. Being off by a small factor is acceptable; what matters is demonstrating a sound mental model and structured approach.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
