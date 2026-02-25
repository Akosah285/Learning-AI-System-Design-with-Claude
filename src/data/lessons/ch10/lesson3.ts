import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch10l03',
    chapter: 10,
    lesson: 3,
    title: 'Storage & Bandwidth Calc',
    subtitle: 'Estimating storage requirements and network bandwidth for GenAI data pipelines.',
    estimatedMinutes: 20,
    tags: ['storage', 'bandwidth', 'estimation'],
    prerequisites: ['ch10l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch10l03-intro',
      content: '## Storage & Bandwidth Calculations\n\nGenAI systems have unique storage needs: **vector databases** (storing billions of embeddings), **model weights** (7B-175B parameters), **conversation histories**, and **training datasets**. Network bandwidth calculations must account for **streaming responses** and **embedding API calls**.\n\nWe\'ll practice estimating storage for vector databases (dimensions x vectors x bytes), model weight storage, and bandwidth requirements for real-time and batch GenAI workloads.',
    },
    {
      type: 'hint',
      id: 'ch10l03-hint1',
      summary: 'Vector storage adds up fast',
      content: 'A single 1536-dim float32 embedding uses 6KB. One billion embeddings = 6TB just for vectors, plus metadata and index overhead (typically 1.5-2x). Plan for this when sizing your vector database infrastructure.',
    },
  ],
  quiz: {
    id: 'ch10l03-quiz',
    lessonId: 'ch10l03',
    questions: [
      {
        id: 'ch10l03-q1',
        type: 'multiple_choice',
        prompt: 'Approximately how much storage does 1 billion 1536-dimensional float32 embeddings require?',
        options: [
          '1.5 GB',
          '6 TB (plus index overhead)',
          '100 MB',
          '1 PB',
        ],
        correctIndex: 1,
        explanation: 'Each 1536-dim float32 embedding uses 1536 x 4 bytes = ~6KB. One billion embeddings = 6TB for raw vectors, plus 1.5-2x overhead for indexing and metadata.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
