import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch07l03',
    chapter: 7,
    lesson: 3,
    title: 'Multi-Agent Systems',
    subtitle: 'Designing systems where multiple specialized agents collaborate on complex tasks.',
    estimatedMinutes: 25,
    tags: ['multi-agent', 'collaboration', 'orchestration'],
    prerequisites: ['ch07l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch07l03-intro',
      content: '## Multi-Agent Systems\n\nComplex tasks often benefit from **multiple specialized agents** working together rather than a single monolithic agent. Multi-agent architectures include **hierarchical** (manager + workers), **peer-to-peer** (debate/consensus), and **pipeline** (sequential handoff) patterns.\n\nWe\'ll design multi-agent systems covering communication protocols, shared memory, conflict resolution, and how to maintain coherent behavior across independent agents.',
    },
    {
      type: 'hint',
      id: 'ch07l03-hint1',
      summary: 'Specialization beats generalization',
      content: 'A system of specialized agents (researcher, coder, reviewer) often outperforms a single generalist agent on complex tasks. Each agent can have its own optimized prompt, tools, and context window, making the overall system more effective and debuggable.',
    },
  ],
  quiz: {
    id: 'ch07l03-quiz',
    lessonId: 'ch07l03',
    questions: [
      {
        id: 'ch07l03-q1',
        type: 'multiple_choice',
        prompt: 'What is an advantage of multi-agent systems over single-agent approaches?',
        options: [
          'They always use less compute',
          'They are simpler to debug',
          'Specialized agents can be individually optimized for their specific roles',
          'They require fewer API calls',
        ],
        correctIndex: 2,
        explanation: 'Multi-agent systems allow each agent to be specialized and individually optimized (custom prompts, tools, context) for its specific role, often outperforming a single generalist agent on complex tasks.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
