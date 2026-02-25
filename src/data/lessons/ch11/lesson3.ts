import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch11l03',
    chapter: 11,
    lesson: 3,
    title: 'Design an AI Code Assistant',
    subtitle: 'Architecting an intelligent code completion and generation system at scale.',
    estimatedMinutes: 30,
    tags: ['mock-interview', 'code-assistant', 'design'],
    prerequisites: ['ch11l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch11l03-intro',
      content: '## Design an AI Code Assistant\n\nIn this final mock interview, we\'ll design an **AI code assistant** similar to GitHub Copilot or Cursor. The system provides **real-time code completion**, **chat-based code generation**, **codebase-aware context**, and **multi-file editing** capabilities.\n\nWe\'ll tackle unique challenges: sub-200ms latency for inline completions, repository-scale context management, language-specific handling, and ensuring code correctness and security.',
    },
    {
      type: 'hint',
      id: 'ch11l03-hint1',
      summary: 'Latency is the killer feature',
      content: 'For inline code completion, latency must be under 200ms to feel "instant." This requires: speculative execution, aggressive caching of common patterns, small specialized models for completion (vs larger models for chat), and edge deployment close to the IDE.',
    },
  ],
  quiz: {
    id: 'ch11l03-quiz',
    lessonId: 'ch11l03',
    questions: [
      {
        id: 'ch11l03-q1',
        type: 'multiple_choice',
        prompt: 'What is the primary latency requirement for inline code completion?',
        options: [
          'Under 5 seconds',
          'Under 1 second',
          'Under 200 milliseconds to feel instant',
          'Latency does not matter for code completion',
        ],
        correctIndex: 2,
        explanation: 'Inline code completion must feel instant to developers, requiring sub-200ms latency. This drives architectural decisions like using smaller specialized models, aggressive caching, and edge deployment.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
