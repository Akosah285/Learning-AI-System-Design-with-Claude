import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l02',
    chapter: 2,
    lesson: 2,
    title: 'Vector Databases',
    subtitle: 'Storing and querying billions of vectors with specialized database systems.',
    estimatedMinutes: 22,
    tags: ['vector-db', 'storage', 'indexing'],
    prerequisites: ['ch02l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l02-intro',
      content: '## Vector Databases\n\nVector databases are purpose-built systems for storing, indexing, and querying high-dimensional vectors at scale. Popular choices include **Pinecone**, **Weaviate**, **Milvus**, **Qdrant**, and **pgvector**.\n\nEach offers different trade-offs in terms of scalability, filtering capabilities, managed vs. self-hosted options, and cost. Understanding these trade-offs is critical for GenAI system design.',
    },
    {
      type: 'hint',
      id: 'ch02l02-hint1',
      summary: 'HNSW vs IVF indexing',
      content: 'HNSW (Hierarchical Navigable Small World) graphs offer excellent recall and low latency but consume more memory. IVF (Inverted File Index) uses less memory but may sacrifice some recall. For most production systems, HNSW is preferred when memory budget allows.',
    },
  ],
  quiz: {
    id: 'ch02l02-quiz',
    lessonId: 'ch02l02',
    questions: [
      {
        id: 'ch02l02-q1',
        type: 'multiple_choice',
        prompt: 'Which indexing method typically offers the best recall for vector search?',
        options: [
          'B-tree index',
          'IVF (Inverted File Index)',
          'HNSW (Hierarchical Navigable Small World)',
          'Hash-based index',
        ],
        correctIndex: 2,
        explanation: 'HNSW graphs offer excellent recall and low latency for approximate nearest neighbor search, making them the preferred choice for most production vector search systems.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
