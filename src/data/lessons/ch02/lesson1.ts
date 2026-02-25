import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l01',
    chapter: 2,
    lesson: 1,
    title: 'Embedding Models',
    subtitle: 'How text, images, and other data are converted into dense vector representations.',
    estimatedMinutes: 20,
    tags: ['embeddings', 'vectors', 'models'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l01-intro',
      content: '## Embedding Models\n\nEmbeddings are dense vector representations of data (text, images, audio) that capture semantic meaning in a continuous vector space. They are the foundation of modern search, recommendation, and RAG systems.\n\nIn this lesson, we\'ll explore how embedding models work, the key architectures (sentence-transformers, OpenAI embeddings, Cohere embed), and how to choose the right model for your use case.',
    },
    {
      type: 'hint',
      id: 'ch02l01-hint1',
      summary: 'Embedding dimensions matter',
      content: 'Higher-dimensional embeddings (e.g., 1536-dim from OpenAI) capture more nuance but require more storage and compute for similarity search. Lower dimensions (384-dim) are faster but may sacrifice recall. Always benchmark on your specific data.',
    },
  ],
  quiz: {
    id: 'ch02l01-quiz',
    lessonId: 'ch02l01',
    questions: [
      {
        id: 'ch02l01-q1',
        type: 'multiple_choice',
        prompt: 'What do embedding models produce?',
        options: [
          'Sparse keyword vectors',
          'Dense vector representations capturing semantic meaning',
          'SQL database indexes',
          'Plain text summaries',
        ],
        correctIndex: 1,
        explanation: 'Embedding models convert data into dense vector representations that capture semantic meaning in a continuous vector space, enabling similarity-based operations.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
