import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l02',
    chapter: 3,
    lesson: 2,
    title: 'Chunking & Indexing',
    subtitle: 'Strategies for splitting documents and building effective retrieval indexes.',
    estimatedMinutes: 22,
    tags: ['chunking', 'indexing', 'preprocessing'],
    prerequisites: ['ch03l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l02-intro',
      content: '## Chunking & Indexing\n\nThe quality of a RAG system depends heavily on how documents are **chunked** (split into retrievable segments) and **indexed**. Poor chunking leads to either too much irrelevant context or missing critical information.\n\nWe\'ll explore chunking strategies (fixed-size, semantic, recursive), overlap techniques, metadata enrichment, and how to build indexes that maximize retrieval quality.',
    },
    {
      type: 'hint',
      id: 'ch03l02-hint1',
      summary: 'Chunk size affects retrieval quality',
      content: 'Smaller chunks (100-200 tokens) are more precise but may lack context. Larger chunks (500-1000 tokens) provide more context but may dilute relevance. A common sweet spot is 256-512 tokens with 10-20% overlap between adjacent chunks.',
    },
  ],
  quiz: {
    id: 'ch03l02-quiz',
    lessonId: 'ch03l02',
    questions: [
      {
        id: 'ch03l02-q1',
        type: 'multiple_choice',
        prompt: 'Why is chunk overlap important in RAG systems?',
        options: [
          'It reduces storage costs',
          'It ensures information at chunk boundaries is not lost',
          'It speeds up embedding generation',
          'It simplifies the indexing process',
        ],
        correctIndex: 1,
        explanation: 'Chunk overlap ensures that information spanning chunk boundaries is captured in at least one chunk, preventing loss of important context that falls at the edges of splits.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
