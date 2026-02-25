import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch04l03',
    chapter: 4,
    lesson: 3,
    title: 'GPU Scheduling & Batching',
    subtitle: 'Maximizing GPU utilization through intelligent request scheduling and batching.',
    estimatedMinutes: 22,
    tags: ['GPU', 'batching', 'scheduling'],
    prerequisites: ['ch04l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch04l03-intro',
      content: '## GPU Scheduling & Batching\n\nGPU utilization is the single most important factor in LLM serving economics. **Continuous batching** (also called in-flight batching) allows new requests to join a batch as others complete, dramatically improving throughput over static batching.\n\nWe\'ll explore batching strategies, GPU memory management, multi-tenant scheduling, and how frameworks like vLLM use PagedAttention to maximize GPU efficiency.',
    },
    {
      type: 'hint',
      id: 'ch04l03-hint1',
      summary: 'Continuous batching is a game-changer',
      content: 'Static batching waits for all requests in a batch to complete before starting the next batch. Continuous batching allows new requests to enter as slots free up, improving throughput by 2-5x in real-world workloads with variable sequence lengths.',
    },
  ],
  quiz: {
    id: 'ch04l03-quiz',
    lessonId: 'ch04l03',
    questions: [
      {
        id: 'ch04l03-q1',
        type: 'multiple_choice',
        prompt: 'How does continuous batching improve LLM serving throughput?',
        options: [
          'By using larger GPUs',
          'By allowing new requests to join a batch as others complete',
          'By reducing model size',
          'By caching all responses',
        ],
        correctIndex: 1,
        explanation: 'Continuous batching allows new requests to enter the batch as slots free up from completed requests, avoiding the idle GPU time that occurs with static batching when waiting for the longest request to finish.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
