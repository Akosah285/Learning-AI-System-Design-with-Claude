import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch08l01',
    chapter: 8,
    lesson: 1,
    title: 'Image Generation Pipelines',
    subtitle: 'Designing scalable systems for text-to-image generation and editing.',
    estimatedMinutes: 22,
    tags: ['multimodal', 'image-generation', 'diffusion'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch08l01-intro',
      content: '## Image Generation Pipelines\n\nText-to-image systems like **Stable Diffusion**, **DALL-E**, and **Midjourney** require specialized serving infrastructure. Unlike text LLMs, image generation involves **diffusion models** with multiple denoising steps, requiring significant GPU memory and compute.\n\nWe\'ll design an image generation pipeline covering model serving, prompt preprocessing, image post-processing, content safety filtering, and caching strategies for common generations.',
    },
    {
      type: 'hint',
      id: 'ch08l01-hint1',
      summary: 'Diffusion models have unique serving challenges',
      content: 'Unlike autoregressive LLMs, diffusion models require a fixed number of denoising steps (typically 20-50), making latency more predictable but still GPU-intensive. Techniques like SDXL Turbo reduce steps to 1-4 for real-time generation.',
    },
  ],
  quiz: {
    id: 'ch08l01-quiz',
    lessonId: 'ch08l01',
    questions: [
      {
        id: 'ch08l01-q1',
        type: 'multiple_choice',
        prompt: 'How do diffusion models generate images?',
        options: [
          'By generating pixels left to right like text',
          'Through multiple denoising steps starting from random noise',
          'By retrieving and combining existing images',
          'Through a single forward pass like classification',
        ],
        correctIndex: 1,
        explanation: 'Diffusion models generate images through an iterative denoising process, starting from random noise and gradually refining it into a coherent image over multiple steps (typically 20-50).',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
