import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch05l02',
    chapter: 5,
    lesson: 2,
    title: 'Prompt Versioning & Testing',
    subtitle: 'Managing prompt lifecycles with version control, A/B testing, and regression suites.',
    estimatedMinutes: 18,
    tags: ['versioning', 'testing', 'CI/CD'],
    prerequisites: ['ch05l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch05l02-intro',
      content: '## Prompt Versioning & Testing\n\nIn production systems, prompts are code. They need **version control**, **automated testing**, **A/B testing**, and **rollback capabilities**. A small prompt change can dramatically alter system behavior.\n\nWe\'ll cover how to build a prompt management system with versioning, evaluation pipelines that catch regressions, and deployment strategies that minimize risk.',
    },
    {
      type: 'hint',
      id: 'ch05l02-hint1',
      summary: 'Treat prompts like code deployments',
      content: 'Every prompt change should go through a review process, be tested against a regression suite of expected inputs/outputs, and be deployed gradually (canary or blue-green). Never push a prompt change directly to 100% of traffic.',
    },
  ],
  quiz: {
    id: 'ch05l02-quiz',
    lessonId: 'ch05l02',
    questions: [
      {
        id: 'ch05l02-q1',
        type: 'multiple_choice',
        prompt: 'Why should prompts be version-controlled in production systems?',
        options: [
          'To make prompts longer',
          'Because prompt changes can dramatically alter system behavior and need rollback capability',
          'Version control is only for source code',
          'To reduce API costs',
        ],
        correctIndex: 1,
        explanation: 'Prompts directly control system behavior, and small changes can cause dramatic shifts in output quality. Version control enables tracking changes, rolling back regressions, and auditing prompt evolution.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
