import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch04l01',
    chapter: 4,
    lesson: 1,
    title: 'Model Serving Basics',
    subtitle: 'Fundamentals of deploying and serving large language models in production.',
    estimatedMinutes: 20,
    tags: ['serving', 'deployment', 'infrastructure'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch04l01-intro',
      content: '## Model Serving Basics\n\nServing LLMs in production is fundamentally different from serving traditional ML models. LLMs require **GPU infrastructure**, handle **variable-length inputs and outputs**, and have **high memory requirements** that demand careful resource planning.\n\nIn this lesson, we\'ll cover the basics of model serving: choosing between API providers and self-hosted solutions, understanding serving frameworks (vLLM, TGI, TensorRT-LLM), and designing for reliability.',
    },
    {
      type: 'hint',
      id: 'ch04l01-hint1',
      summary: 'API vs self-hosted trade-offs',
      content: 'API providers (OpenAI, Anthropic) offer simplicity and scalability but less control and potential vendor lock-in. Self-hosting gives you full control over costs, latency, and data privacy but requires significant infrastructure expertise.',
    },
  ],
  quiz: {
    id: 'ch04l01-quiz',
    lessonId: 'ch04l01',
    questions: [
      {
        id: 'ch04l01-q1',
        type: 'multiple_choice',
        prompt: 'What is a key advantage of self-hosting LLMs over using API providers?',
        options: [
          'Simpler deployment process',
          'Lower upfront costs',
          'Full control over data privacy and inference costs',
          'Automatic model updates',
        ],
        correctIndex: 2,
        explanation: 'Self-hosting gives you full control over data privacy (data never leaves your infrastructure) and inference costs (which can be optimized with GPU utilization), though it requires more infrastructure expertise.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
