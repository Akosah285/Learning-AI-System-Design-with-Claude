import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch09l02',
    chapter: 9,
    lesson: 2,
    title: 'Cost Optimization',
    subtitle: 'Strategies for reducing GenAI infrastructure costs without sacrificing quality.',
    estimatedMinutes: 22,
    tags: ['cost', 'optimization', 'efficiency'],
    prerequisites: ['ch09l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch09l02-intro',
      content: '## Cost Optimization\n\nGenAI costs can spiral quickly. Key optimization strategies include **model routing** (using cheaper models for simple queries), **prompt compression**, **output length limits**, **batch processing for non-real-time workloads**, and **strategic use of fine-tuned smaller models**.\n\nWe\'ll build a cost optimization framework that dynamically balances quality, latency, and cost across different request types and user tiers.',
    },
    {
      type: 'hint',
      id: 'ch09l02-hint1',
      summary: 'Model routing is the biggest cost lever',
      content: 'Not every query needs GPT-4. A model router that classifies query complexity and routes simple queries to smaller/cheaper models (GPT-3.5, Claude Haiku) while reserving expensive models for complex queries can reduce costs by 50-70% with minimal quality impact.',
    },
  ],
  quiz: {
    id: 'ch09l02-quiz',
    lessonId: 'ch09l02',
    questions: [
      {
        id: 'ch09l02-q1',
        type: 'multiple_choice',
        prompt: 'What is model routing in cost optimization?',
        options: [
          'Using only one model for all requests',
          'Directing queries to different models based on complexity to balance cost and quality',
          'Routing network traffic between data centers',
          'Switching models every hour',
        ],
        correctIndex: 1,
        explanation: 'Model routing classifies query complexity and directs simple queries to cheaper/faster models while reserving expensive models for complex queries, significantly reducing costs with minimal quality impact.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
