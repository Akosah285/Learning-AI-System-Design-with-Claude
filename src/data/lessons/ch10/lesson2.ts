import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch10l02',
    chapter: 10,
    lesson: 2,
    title: 'LLM Cost & Latency Math',
    subtitle: 'Calculating inference costs, token economics, and latency budgets for LLM systems.',
    estimatedMinutes: 22,
    tags: ['cost', 'latency', 'tokens'],
    prerequisites: ['ch10l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch10l02-intro',
      content: '## LLM Cost & Latency Math\n\nUnderstanding LLM economics is essential. Key calculations include **cost per query** (input tokens x input price + output tokens x output price), **time to first token (TTFT)**, **tokens per second throughput**, and **GPU-hours per million requests**.\n\nWe\'ll work through realistic scenarios: calculating the monthly cost of serving 1M daily active users, estimating GPU requirements for self-hosted models, and optimizing token budgets.',
    },
    {
      type: 'hint',
      id: 'ch10l02-hint1',
      summary: 'Key numbers to memorize',
      content: 'GPT-4 Turbo: ~$10/1M input tokens, ~$30/1M output tokens. Claude 3 Opus: ~$15/$75. GPT-3.5: ~$0.50/$1.50. A typical query uses 500-2000 input tokens and generates 200-500 output tokens. An A100 GPU can serve ~30-50 tokens/second for a 70B parameter model.',
    },
  ],
  quiz: {
    id: 'ch10l02-quiz',
    lessonId: 'ch10l02',
    questions: [
      {
        id: 'ch10l02-q1',
        type: 'multiple_choice',
        prompt: 'How do you calculate the cost per LLM query?',
        options: [
          'Just the number of characters in the prompt',
          '(Input tokens x input price) + (output tokens x output price)',
          'A flat fee per request regardless of length',
          'Only the output tokens matter for cost',
        ],
        correctIndex: 1,
        explanation: 'LLM cost per query is calculated as (input tokens x input price per token) + (output tokens x output price per token). Both input and output contribute to cost, often with different per-token prices.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
