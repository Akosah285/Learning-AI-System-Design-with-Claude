import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch06l02',
    chapter: 6,
    lesson: 2,
    title: 'Training Data Pipelines',
    subtitle: 'Building robust pipelines for collecting, cleaning, and managing training data.',
    estimatedMinutes: 22,
    tags: ['data', 'pipelines', 'training'],
    prerequisites: ['ch06l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch06l02-intro',
      content: '## Training Data Pipelines\n\nFine-tuning quality is directly proportional to data quality. A robust training data pipeline handles **data collection**, **cleaning and deduplication**, **labeling**, **quality validation**, and **versioning**.\n\nWe\'ll design an end-to-end training data pipeline covering data sourcing strategies, annotation workflows, synthetic data generation, and how to detect and handle data quality issues.',
    },
    {
      type: 'hint',
      id: 'ch06l02-hint1',
      summary: 'Data quality trumps data quantity',
      content: 'For fine-tuning, 1000 high-quality, diverse examples often outperform 100,000 noisy examples. Invest in data curation: remove duplicates, fix label errors, ensure diversity, and validate against held-out test sets before training.',
    },
  ],
  quiz: {
    id: 'ch06l02-quiz',
    lessonId: 'ch06l02',
    questions: [
      {
        id: 'ch06l02-q1',
        type: 'multiple_choice',
        prompt: 'What is more important for fine-tuning success: data quantity or data quality?',
        options: [
          'Data quantity -- more data always wins',
          'Data quality -- curated examples outperform noisy large datasets',
          'Neither -- the model architecture matters most',
          'They are equally important in all cases',
        ],
        correctIndex: 1,
        explanation: 'Data quality trumps quantity for fine-tuning. A smaller set of high-quality, diverse, accurately labeled examples typically produces better results than a much larger noisy dataset.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
