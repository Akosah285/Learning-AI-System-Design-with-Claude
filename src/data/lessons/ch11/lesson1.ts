import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch11l01',
    chapter: 11,
    lesson: 1,
    title: 'Design a ChatBot Platform',
    subtitle: 'End-to-end system design for a scalable, multi-tenant chatbot platform.',
    estimatedMinutes: 30,
    tags: ['mock-interview', 'chatbot', 'design'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch11l01-intro',
      content: '## Design a ChatBot Platform\n\nIn this mock interview, we\'ll design a **multi-tenant chatbot platform** similar to ChatGPT or Claude. The system must handle millions of concurrent conversations, support multiple LLM backends, manage conversation history, and provide real-time streaming responses.\n\nWe\'ll walk through the complete interview framework: requirements, high-level design, deep dives on key components, and trade-off discussions.',
    },
    {
      type: 'hint',
      id: 'ch11l01-hint1',
      summary: 'Key design considerations',
      content: 'Focus on: (1) Conversation state management across sessions, (2) Streaming architecture for real-time token delivery, (3) Multi-model support and routing, (4) Rate limiting per user/tenant, (5) Conversation memory and context window management.',
    },
  ],
  quiz: {
    id: 'ch11l01-quiz',
    lessonId: 'ch11l01',
    questions: [
      {
        id: 'ch11l01-q1',
        type: 'multiple_choice',
        prompt: 'What is the most critical architectural decision when designing a chatbot platform?',
        options: [
          'Choosing the database color scheme',
          'Streaming architecture for real-time token delivery and conversation state management',
          'Using the newest JavaScript framework',
          'Making the logo animated',
        ],
        correctIndex: 1,
        explanation: 'The most critical decisions involve streaming architecture (for real-time user experience), conversation state management (for multi-turn interactions), and model routing (for cost and quality optimization).',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
