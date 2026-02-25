import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l03',
    chapter: 2,
    lesson: 3,
    title: 'Similarity Search at Scale',
    subtitle: 'Techniques for performing fast and accurate similarity search across billions of vectors.',
    estimatedMinutes: 20,
    tags: ['search', 'scalability', 'ANN'],
    prerequisites: ['ch02l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l03-intro',
      content: '## Similarity Search at Scale\n\nSearching through billions of vectors in milliseconds requires **approximate nearest neighbor (ANN)** algorithms, **quantization** techniques, and careful **sharding strategies**.\n\nIn this lesson, we\'ll cover how to design a similarity search pipeline that balances recall, latency, and cost, including techniques like product quantization, multi-stage retrieval, and hybrid search combining dense and sparse vectors.',
    },
    {
      type: 'hint',
      id: 'ch02l03-hint1',
      summary: 'Hybrid search combines the best of both worlds',
      content: 'Combining dense vector search (semantic) with sparse keyword search (BM25) often yields better results than either alone. The dense component captures meaning while the sparse component handles exact matches and rare terms.',
    },
  ],
  quiz: {
    id: 'ch02l03-quiz',
    lessonId: 'ch02l03',
    questions: [
      {
        id: 'ch02l03-q1',
        type: 'multiple_choice',
        prompt: 'What is hybrid search in the context of vector similarity?',
        options: [
          'Using two different LLMs simultaneously',
          'Combining dense vector search with sparse keyword search',
          'Searching across multiple cloud providers',
          'Using both CPU and GPU for search',
        ],
        correctIndex: 1,
        explanation: 'Hybrid search combines dense vector search (semantic similarity) with sparse keyword search (like BM25) to get the best of both approaches -- semantic understanding plus exact match capability.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
