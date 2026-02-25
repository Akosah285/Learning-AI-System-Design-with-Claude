import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch07l01',
    chapter: 7,
    lesson: 1,
    title: 'Agent Design Patterns',
    subtitle: 'Architectural patterns for building autonomous AI agents that reason and act.',
    estimatedMinutes: 25,
    tags: ['agents', 'patterns', 'architecture'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch07l01-intro',
      content: '## Agent Design Patterns\n\nAI agents go beyond simple request-response by **reasoning**, **planning**, and **taking actions** autonomously. Key patterns include the **ReAct** (Reason + Act) loop, **plan-and-execute**, and **reflexion** patterns.\n\nWe\'ll explore how to design agent architectures that balance autonomy with safety, handle failures gracefully, and maintain controllable behavior in production environments.',
    },
    {
      type: 'hint',
      id: 'ch07l01-hint1',
      summary: 'The ReAct loop is foundational',
      content: 'The ReAct pattern alternates between reasoning (thinking about what to do) and acting (executing a tool or action). This cycle continues until the agent reaches a final answer. It provides transparency into the agent\'s decision-making process.',
    },
  ],
  quiz: {
    id: 'ch07l01-quiz',
    lessonId: 'ch07l01',
    questions: [
      {
        id: 'ch07l01-q1',
        type: 'multiple_choice',
        prompt: 'What does the ReAct agent pattern combine?',
        options: [
          'Reading and writing',
          'Reasoning and acting in an alternating loop',
          'Retrieval and caching',
          'Requests and responses',
        ],
        correctIndex: 1,
        explanation: 'ReAct (Reason + Act) alternates between reasoning steps (thinking about what to do next) and action steps (executing tools), providing a transparent and effective framework for autonomous AI agents.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
