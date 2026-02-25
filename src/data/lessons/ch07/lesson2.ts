import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch07l02',
    chapter: 7,
    lesson: 2,
    title: 'Tool Use & Function Calling',
    subtitle: 'Enabling LLMs to interact with external tools, APIs, and databases.',
    estimatedMinutes: 22,
    tags: ['tools', 'function-calling', 'APIs'],
    prerequisites: ['ch07l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch07l02-intro',
      content: '## Tool Use & Function Calling\n\nModern LLMs can be given access to **external tools** through function calling -- the ability to generate structured calls to APIs, databases, or code interpreters. This dramatically expands what GenAI systems can accomplish.\n\nWe\'ll cover how to design tool interfaces, handle tool execution safely, manage tool selection at scale, and build systems that gracefully handle tool failures.',
    },
    {
      type: 'hint',
      id: 'ch07l02-hint1',
      summary: 'Tool descriptions are critical',
      content: 'The quality of tool descriptions directly impacts how well the LLM selects and uses tools. Write clear, concise descriptions with examples. Include parameter constraints, return value formats, and common error cases in your tool specifications.',
    },
  ],
  quiz: {
    id: 'ch07l02-quiz',
    lessonId: 'ch07l02',
    questions: [
      {
        id: 'ch07l02-q1',
        type: 'multiple_choice',
        prompt: 'What is function calling in the context of LLMs?',
        options: [
          'Calling Python functions in a script',
          'The ability for LLMs to generate structured calls to external tools and APIs',
          'Making phone calls using AI',
          'Recursive function execution',
        ],
        correctIndex: 1,
        explanation: 'Function calling enables LLMs to generate structured requests to external tools, APIs, and databases, allowing them to take actions in the real world beyond just generating text.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
