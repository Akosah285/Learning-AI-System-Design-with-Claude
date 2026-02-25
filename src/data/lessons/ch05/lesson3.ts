import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch05l03',
    chapter: 5,
    lesson: 3,
    title: 'Guardrails & Safety Filters',
    subtitle: 'Building safety layers that prevent harmful outputs and ensure policy compliance.',
    estimatedMinutes: 22,
    tags: ['safety', 'guardrails', 'compliance'],
    prerequisites: ['ch05l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch05l03-intro',
      content: '## Guardrails & Safety Filters\n\nProduction GenAI systems need multiple layers of safety: **input validation**, **output filtering**, **content classification**, and **PII detection**. These guardrails prevent harmful content, ensure regulatory compliance, and protect your brand.\n\nWe\'ll design a comprehensive safety pipeline including pre-processing filters, output validators, and feedback mechanisms for continuously improving safety coverage.',
    },
    {
      type: 'hint',
      id: 'ch05l03-hint1',
      summary: 'Defense in depth for AI safety',
      content: 'No single safety filter is sufficient. Layer multiple approaches: input classifiers to block malicious prompts, system-level instructions, output classifiers for harmful content, PII scrubbers, and human review for edge cases. Each layer catches what others miss.',
    },
  ],
  quiz: {
    id: 'ch05l03-quiz',
    lessonId: 'ch05l03',
    questions: [
      {
        id: 'ch05l03-q1',
        type: 'multiple_choice',
        prompt: 'What is the best approach to AI safety in production systems?',
        options: [
          'A single, very accurate content filter',
          'Relying on the LLM\'s built-in safety training',
          'Defense in depth with multiple layered safety mechanisms',
          'Manual review of every response',
        ],
        correctIndex: 2,
        explanation: 'Defense in depth -- layering multiple safety mechanisms (input filters, system instructions, output classifiers, PII scrubbers, human review) -- is the most effective approach because each layer catches what others miss.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
