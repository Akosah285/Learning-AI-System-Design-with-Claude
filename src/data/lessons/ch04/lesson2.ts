import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch04l02',
    chapter: 4,
    lesson: 2,
    title: 'Inference Optimization',
    subtitle: 'Techniques for reducing latency and cost of LLM inference at scale.',
    estimatedMinutes: 25,
    tags: ['optimization', 'inference', 'performance'],
    prerequisites: ['ch04l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch04l02-intro',
      content: '## Inference Optimization\n\nLLM inference is expensive and slow compared to traditional ML models. Key optimization techniques include **quantization** (reducing model precision), **KV-cache optimization**, **speculative decoding**, and **model distillation**.\n\nUnderstanding these techniques and their trade-offs is essential for designing cost-effective GenAI systems that meet latency requirements.',
    },
    {
      type: 'hint',
      id: 'ch04l02-hint1',
      summary: 'Quantization: less precision, more speed',
      content: 'Quantizing a model from FP16 to INT8 can roughly double throughput with minimal quality loss. INT4 quantization (GPTQ, AWQ) can further reduce memory by 4x, enabling larger models on fewer GPUs, though quality trade-offs become more significant.',
    },
  ],
  quiz: {
    id: 'ch04l02-quiz',
    lessonId: 'ch04l02',
    questions: [
      {
        id: 'ch04l02-q1',
        type: 'multiple_choice',
        prompt: 'What does quantization do to an LLM?',
        options: [
          'Increases model parameters',
          'Reduces numerical precision to decrease memory and increase speed',
          'Adds more training data',
          'Increases the context window size',
        ],
        correctIndex: 1,
        explanation: 'Quantization reduces the numerical precision of model weights (e.g., FP16 to INT8), which decreases memory usage and increases inference speed, typically with minimal impact on output quality.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
