import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch06l01',
    chapter: 6,
    lesson: 1,
    title: 'Fine-Tuning vs Prompting',
    subtitle: 'When to fine-tune a model versus when prompt engineering is sufficient.',
    estimatedMinutes: 20,
    tags: ['fine-tuning', 'prompting', 'trade-offs'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch06l01-intro',
      content: '## Fine-Tuning vs Prompting\n\nOne of the most important decisions in GenAI system design is whether to **fine-tune** a model or rely on **prompt engineering**. Fine-tuning offers better performance on specific tasks and lower inference costs, but requires training data, compute, and ongoing maintenance.\n\nWe\'ll explore the decision framework for choosing between fine-tuning, few-shot prompting, and RAG, including cost analysis and quality trade-offs.',
    },
    {
      type: 'hint',
      id: 'ch06l01-hint1',
      summary: 'Start with prompting, graduate to fine-tuning',
      content: 'Always start with prompt engineering and RAG. Only invest in fine-tuning when: (1) you have high-quality labeled data, (2) prompt engineering hits a quality ceiling, (3) you need to reduce per-token costs at scale, or (4) you need to embed specific domain knowledge.',
    },
  ],
  quiz: {
    id: 'ch06l01-quiz',
    lessonId: 'ch06l01',
    questions: [
      {
        id: 'ch06l01-q1',
        type: 'multiple_choice',
        prompt: 'When is fine-tuning most justified over prompt engineering?',
        options: [
          'When you have no training data',
          'When prompt engineering has hit a quality ceiling and you have labeled data',
          'When you want the simplest solution',
          'When you need real-time responses',
        ],
        correctIndex: 1,
        explanation: 'Fine-tuning is most justified when prompt engineering cannot achieve the required quality, you have sufficient high-quality labeled data, and the cost of fine-tuning is justified by improved performance or reduced inference costs at scale.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
