import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l01',
    chapter: 1,
    lesson: 1,
    title: 'GenAI Overview',
    subtitle: 'Distinguish prediction from generation and see where each fits in a product.',
    estimatedMinutes: 8,
    tags: ['GenAI', 'models', 'foundations'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l01-intro',
      content: '## Your goal\n\nBy the end, you can explain the difference between a model that predicts a label and one that generates content, and identify the role each could play in an AI product.\n\n## Start with one support request\n\nA customer writes, "My refund has not arrived." A classifier might route the request to billing. A retrieval system might find the refund policy. A generative model might draft a response from that policy. These are different jobs in one user flow.\n\nA discriminative model is commonly trained to predict a label or score from an input, such as `P(category | message)`. A generative model learns patterns in data so it can produce new samples. These are useful roles, not hard boundaries: one system can combine both, and architectures can be trained for different tasks.',
    },
    {
      type: 'step_through',
      id: 'ch01l01-model-roles',
      title: 'Match the model to the job',
      figure: 'genai-product-flow',
      steps: [
        {
          label: 'Read the message',
          description: 'Input: "My refund has not arrived." Decide what the product needs to do before choosing a model.',
        },
        {
          label: 'Route the request',
          description: 'A classifier can predict a support category such as billing. Measure whether the chosen category is correct.',
        },
        {
          label: 'Find evidence',
          description: 'A retriever can locate the current refund article. Check that the passage is relevant and the user may access it.',
        },
        {
          label: 'Draft a response',
          description: 'A generative model can turn the question and retrieved passage into a reply. Check the answer against the source before treating it as correct.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l01-check-classification',
      question: {
        id: 'ch01l01-inline-q1',
        type: 'multiple_choice',
        prompt: 'Which ML task routes support messages into a fixed set of categories using labeled examples?',
        options: [
          'A classifier that predicts a category',
          'A retriever that ranks articles by semantic relevance',
          'A generative model that drafts a category label from the message',
          'A rules engine that routes requests using configured keywords',
        ],
        correctAnswer: 'A classifier that predicts a category',
        explanation: 'Routing to a fixed set of categories is a classification task. A product may then call retrieval or generation for later steps.',
      },
    },
    {
      type: 'text',
      id: 'ch01l01-model-families',
      content: '## A few common generative families\n\nAutoregressive language models generate text one token at a time. Diffusion models iteratively refine noise into an image or other output. VAEs and GANs are other generative approaches with different training and generation behavior. Classical discriminative models such as logistic regression, decision trees, and SVMs can still be the right choice for a bounded prediction task.\n\nFor system design, ask what the model must return and how it will be served. Sequential text generation has different latency and capacity needs from a single classification score or a multi-step image-generation process.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l01-check-generation',
      question: {
        id: 'ch01l01-inline-q2',
        type: 'multiple_choice',
        prompt: 'A product needs to draft a natural-language answer from retrieved policy text. Which role is generation?',
        options: [
          'Produce a new response conditioned on the question and evidence',
          'Assign the question to a known support category before drafting',
          'Retrieve a policy passage and return it without generating a response',
          'Select an inference endpoint based on request size and capacity',
        ],
        correctAnswer: 'Produce a new response conditioned on the question and evidence',
        explanation: 'Generation produces new content. The surrounding system still needs retrieval, access control, and answer evaluation.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l01-hint1',
      summary: 'Start from the output',
      content: 'Ask whether the product needs a label, a ranked list, or newly generated content. That output often reveals the first ML task to design.',
    },
  ],
  quiz: {
    id: 'ch01l01-quiz',
    lessonId: 'ch01l01',
    questions: [
      {
        id: 'ch01l01-q1',
        type: 'multiple_choice',
        prompt: 'What is a typical discriminative-model task?',
        options: [
          'Predict a label or score from an input',
          'Generate new content from patterns learned in the training data',
          'Retrieve passages that are semantically related to an input',
          'Estimate the next token in a sequence from preceding context',
        ],
        correctIndex: 0,
        explanation: 'Discriminative models are commonly used to predict labels or scores from inputs.',
        points: 10,
      },
      {
        id: 'ch01l01-q2',
        type: 'multiple_choice',
        prompt: 'What does a generative model do?',
        options: [
          'Learn patterns in data so it can produce new samples',
          'Classify inputs into a known set of categories without generating content',
          'Retrieve an existing record rather than produce a new sample',
          'Guarantee that each generated sample is factually correct for its task',
        ],
        correctIndex: 0,
        explanation: 'Generative models learn patterns that can be used to produce new content; correctness still depends on the task and system.',
        points: 10,
      },
      {
        id: 'ch01l01-q3',
        type: 'multiple_choice',
        prompt: 'A support product routes messages, retrieves policies, and drafts replies. What is the best design assumption?',
        options: [
          'The product may combine several ML tasks and model roles',
          'One generative model should handle routing, retrieval, and response writing',
          'A classifier and a generative model cannot appear in one product flow',
          'A retrieved passage guarantees the generated response is correct',
        ],
        correctIndex: 0,
        explanation: 'A product flow can combine classification, retrieval, and generation, with each component evaluated for its own job.',
        points: 10,
      },
      {
        id: 'ch01l01-q4',
        type: 'multiple_choice',
        prompt: 'Why can serving needs differ between an autoregressive text model and a classifier?',
        options: [
          'Text generation emits tokens over time, while classification may return a score in one pass',
          'Text generation returns one score, while classification emits tokens over time',
          'Serving depends mainly on model size, not on how outputs are produced',
          'Autoregressive generation and classification have identical latency patterns',
        ],
        correctIndex: 0,
        explanation: 'The output process affects latency and capacity planning; measure the actual model and workload.',
        points: 10,
      },
      createRecallQuestion('ch01l01', {
        type: 'fill_blank',
        prompt: 'Which family of generative models iteratively refines noise into an image or other output?',
        acceptedAnswers: ['diffusion models', 'diffusion', 'diffusion model'],
        explanation: 'The lesson lists diffusion models as the family that iteratively refines noise into an output, while autoregressive language models generate text one token at a time.',
      }),
    ],
    passingScore: 70,
  },
}
