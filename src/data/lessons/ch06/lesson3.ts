import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch06l03',
    chapter: 6,
    lesson: 3,
    title: 'Evaluation & Benchmarking',
    subtitle: 'Systematic approaches to evaluating fine-tuned models against baselines.',
    estimatedMinutes: 20,
    tags: ['evaluation', 'benchmarking', 'metrics'],
    prerequisites: ['ch06l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch06l03-intro',
      content: '## Evaluation & Benchmarking\n\nHow do you know if your fine-tuned model is actually better? Systematic evaluation requires **task-specific benchmarks**, **human evaluation protocols**, **automated metrics** (BLEU, ROUGE, BERTScore), and **A/B testing in production**.\n\nWe\'ll build an evaluation framework that compares fine-tuned models against base models, measures regression on general capabilities, and provides confidence in deployment decisions.',
    },
    {
      type: 'hint',
      id: 'ch06l03-hint1',
      summary: 'Watch for catastrophic forgetting',
      content: 'Fine-tuning can cause a model to lose general capabilities while gaining task-specific skills. Always evaluate on both your target task AND a set of general benchmarks to ensure the model hasn\'t degraded on important capabilities.',
    },
  ],
  quiz: {
    id: 'ch06l03-quiz',
    lessonId: 'ch06l03',
    questions: [
      {
        id: 'ch06l03-q1',
        type: 'multiple_choice',
        prompt: 'What is catastrophic forgetting in the context of fine-tuning?',
        options: [
          'When the model forgets its API key',
          'When the model loses general capabilities while gaining task-specific skills',
          'When training data is accidentally deleted',
          'When the model generates empty outputs',
        ],
        correctIndex: 1,
        explanation: 'Catastrophic forgetting occurs when fine-tuning causes a model to lose its general capabilities while becoming better at the specific task. This is why you should always evaluate on both target tasks and general benchmarks.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
