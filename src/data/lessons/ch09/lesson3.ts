import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch09l03',
    chapter: 9,
    lesson: 3,
    title: 'Monitoring & Observability',
    subtitle: 'Building comprehensive monitoring for GenAI systems in production.',
    estimatedMinutes: 20,
    tags: ['monitoring', 'observability', 'production'],
    prerequisites: ['ch09l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch09l03-intro',
      content: '## Monitoring & Observability\n\nGenAI systems require monitoring beyond traditional metrics. You need to track **output quality** (hallucination rates, relevance scores), **cost per request**, **latency distributions**, **token usage**, and **safety filter triggers**.\n\nWe\'ll design an observability stack for GenAI systems covering logging, metrics, traces, alerting, and dashboards that give you real-time visibility into system health and quality.',
    },
    {
      type: 'hint',
      id: 'ch09l03-hint1',
      summary: 'Log prompts and completions (carefully)',
      content: 'Logging full prompts and completions is invaluable for debugging but raises privacy concerns. Implement tiered logging: metadata always, full content in debug mode with PII redaction, and ensure logs comply with your data retention policies.',
    },
  ],
  quiz: {
    id: 'ch09l03-quiz',
    lessonId: 'ch09l03',
    questions: [
      {
        id: 'ch09l03-q1',
        type: 'multiple_choice',
        prompt: 'What unique metric should GenAI systems monitor beyond traditional system metrics?',
        options: [
          'CPU temperature',
          'Output quality metrics like hallucination rates and relevance scores',
          'Network packet loss only',
          'Disk I/O exclusively',
        ],
        correctIndex: 1,
        explanation: 'GenAI systems need to monitor output quality metrics (hallucination rates, relevance scores, safety filter triggers) in addition to traditional system metrics, as these directly impact the user experience and system reliability.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
