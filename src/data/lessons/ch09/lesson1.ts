import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch09l01',
    chapter: 9,
    lesson: 1,
    title: 'Caching & Rate Limiting',
    subtitle: 'Reducing costs and improving reliability with intelligent caching and throttling.',
    estimatedMinutes: 20,
    tags: ['caching', 'rate-limiting', 'reliability'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch09l01-intro',
      content: '## Caching & Rate Limiting\n\nLLM inference is expensive. **Semantic caching** can reduce costs by 30-60% by reusing responses for semantically similar queries. Combined with **rate limiting** and **request throttling**, these techniques protect your system from cost overruns and abuse.\n\nWe\'ll design caching strategies specific to GenAI (exact match, semantic similarity, prompt-template caching) and rate limiting approaches that balance user experience with cost control.',
    },
    {
      type: 'hint',
      id: 'ch09l01-hint1',
      summary: 'Semantic caching goes beyond exact match',
      content: 'Traditional caching uses exact key matches. Semantic caching embeds the query and searches for similar cached queries within a threshold. This captures paraphrases and variations, dramatically improving cache hit rates for GenAI workloads.',
    },
  ],
  quiz: {
    id: 'ch09l01-quiz',
    lessonId: 'ch09l01',
    questions: [
      {
        id: 'ch09l01-q1',
        type: 'multiple_choice',
        prompt: 'How does semantic caching differ from traditional exact-match caching?',
        options: [
          'It uses larger cache sizes',
          'It matches queries based on meaning similarity, not just exact strings',
          'It only caches images',
          'It requires no storage',
        ],
        correctIndex: 1,
        explanation: 'Semantic caching embeds queries into vector space and matches based on similarity rather than exact string comparison, allowing it to serve cached results for paraphrased or semantically equivalent queries.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
