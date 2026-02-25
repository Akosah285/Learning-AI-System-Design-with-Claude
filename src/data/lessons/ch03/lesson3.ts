import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l03',
    chapter: 3,
    lesson: 3,
    title: 'RAG Evaluation & Tuning',
    subtitle: 'Measuring and improving RAG system quality with systematic evaluation.',
    estimatedMinutes: 20,
    tags: ['evaluation', 'metrics', 'tuning'],
    prerequisites: ['ch03l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l03-intro',
      content: '## RAG Evaluation & Tuning\n\nBuilding a RAG system is just the beginning -- you need to **measure** and **improve** its quality continuously. Key metrics include **retrieval recall/precision**, **answer faithfulness**, **relevance**, and **groundedness**.\n\nWe\'ll cover evaluation frameworks like RAGAS, techniques for systematic tuning, and how to build feedback loops that continuously improve your RAG pipeline.',
    },
    {
      type: 'hint',
      id: 'ch03l03-hint1',
      summary: 'Separate retrieval and generation evaluation',
      content: 'Evaluate your retrieval pipeline and generation pipeline independently. A great retriever with a poor prompt template will still produce bad results. Isolating each component helps you identify where to focus optimization efforts.',
    },
  ],
  quiz: {
    id: 'ch03l03-quiz',
    lessonId: 'ch03l03',
    questions: [
      {
        id: 'ch03l03-q1',
        type: 'multiple_choice',
        prompt: 'Why should you evaluate retrieval and generation separately in a RAG system?',
        options: [
          'It is faster to run separate evaluations',
          'It helps isolate which component needs improvement',
          'Retrieval metrics are not important',
          'Generation quality does not depend on retrieval quality',
        ],
        correctIndex: 1,
        explanation: 'Evaluating retrieval and generation independently helps you identify exactly which component is underperforming, allowing you to focus optimization efforts where they will have the most impact.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
