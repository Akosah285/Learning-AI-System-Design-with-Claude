import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l01',
    chapter: 3,
    lesson: 1,
    title: 'RAG Architecture',
    subtitle: 'Designing Retrieval-Augmented Generation systems that ground LLM responses in real data.',
    estimatedMinutes: 25,
    tags: ['RAG', 'architecture', 'retrieval'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l01-intro',
      content: '## RAG Architecture\n\nRetrieval-Augmented Generation (RAG) is the most widely adopted pattern for grounding LLM responses in factual, up-to-date information. A RAG system combines a **retrieval pipeline** (embedding + vector search) with a **generation pipeline** (LLM with retrieved context).\n\nIn this lesson, we\'ll design a complete RAG architecture from ingestion to response, covering the key components and their interactions.',
    },
    {
      type: 'hint',
      id: 'ch03l01-hint1',
      summary: 'RAG reduces hallucination',
      content: 'By providing relevant context from a trusted knowledge base, RAG significantly reduces LLM hallucination. The model generates responses grounded in retrieved documents rather than relying solely on its parametric knowledge.',
    },
  ],
  quiz: {
    id: 'ch03l01-quiz',
    lessonId: 'ch03l01',
    questions: [
      {
        id: 'ch03l01-q1',
        type: 'multiple_choice',
        prompt: 'What is the primary benefit of RAG over plain LLM generation?',
        options: [
          'Faster response times',
          'Lower compute costs',
          'Grounding responses in factual, retrieved data to reduce hallucination',
          'Simpler architecture',
        ],
        correctIndex: 2,
        explanation: 'RAG grounds LLM responses in factual data retrieved from a knowledge base, significantly reducing hallucination compared to relying solely on the model\'s parametric knowledge.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
