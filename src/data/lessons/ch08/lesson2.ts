import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch08l02',
    chapter: 8,
    lesson: 2,
    title: 'Vision-Language Models',
    subtitle: 'Building systems that understand and reason about both images and text.',
    estimatedMinutes: 22,
    tags: ['VLM', 'multimodal', 'vision'],
    prerequisites: ['ch08l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch08l02-intro',
      content: '## Vision-Language Models\n\nVision-language models (VLMs) like **GPT-4V**, **Claude Vision**, and **LLaVA** can process both images and text, enabling applications like **visual Q&A**, **document understanding**, **image captioning**, and **visual reasoning**.\n\nWe\'ll design systems that leverage VLMs for production use cases, covering image preprocessing, multi-turn visual conversations, and handling the unique latency and cost characteristics of multimodal inputs.',
    },
    {
      type: 'hint',
      id: 'ch08l02-hint1',
      summary: 'Image tokens are expensive',
      content: 'Images are tokenized into hundreds or thousands of tokens (e.g., a 1024x1024 image may consume ~765 tokens in GPT-4V). This significantly impacts cost and context window usage. Consider image resizing, cropping to regions of interest, and caching visual embeddings.',
    },
  ],
  quiz: {
    id: 'ch08l02-quiz',
    lessonId: 'ch08l02',
    questions: [
      {
        id: 'ch08l02-q1',
        type: 'multiple_choice',
        prompt: 'Why is image preprocessing important for vision-language model systems?',
        options: [
          'Images don\'t need preprocessing',
          'To make images look better',
          'Because images consume many tokens, impacting cost and context window',
          'To convert images to text before processing',
        ],
        correctIndex: 2,
        explanation: 'Images are tokenized into hundreds or thousands of tokens, significantly impacting cost and context window usage. Preprocessing (resizing, cropping) helps manage these costs while maintaining the visual information needed for the task.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
