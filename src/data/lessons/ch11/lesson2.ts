import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch11l02',
    chapter: 11,
    lesson: 2,
    title: 'Design an AI Search Engine',
    subtitle: 'Building a next-generation search engine powered by LLMs and semantic understanding.',
    estimatedMinutes: 30,
    tags: ['mock-interview', 'search', 'design'],
    prerequisites: ['ch11l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch11l02-intro',
      content: '## Design an AI Search Engine\n\nIn this mock interview, we\'ll design an **AI-powered search engine** similar to Perplexity AI. The system combines **web crawling**, **semantic indexing**, **real-time RAG**, and **LLM-generated answers with citations**.\n\nWe\'ll address the unique challenges: freshness of results, attribution and citation accuracy, handling ambiguous queries, and balancing speed with answer quality.',
    },
    {
      type: 'hint',
      id: 'ch11l02-hint1',
      summary: 'Citation accuracy is paramount',
      content: 'Unlike a general chatbot, an AI search engine must provide accurate citations. Design for: (1) Source tracking through the retrieval pipeline, (2) Grounded generation that references specific documents, (3) Post-processing to verify citations match claims, (4) Fallback to "I don\'t know" when confidence is low.',
    },
  ],
  quiz: {
    id: 'ch11l02-quiz',
    lessonId: 'ch11l02',
    questions: [
      {
        id: 'ch11l02-q1',
        type: 'multiple_choice',
        prompt: 'What distinguishes an AI search engine from a standard chatbot?',
        options: [
          'AI search engines don\'t use LLMs',
          'The need for real-time retrieval, citation accuracy, and source attribution',
          'AI search engines only return links',
          'Chatbots are always more expensive',
        ],
        correctIndex: 1,
        explanation: 'AI search engines must combine real-time retrieval with LLM generation while maintaining citation accuracy and source attribution -- requirements that standard chatbots typically do not have.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
