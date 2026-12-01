import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l02',
    chapter: 1,
    lesson: 2,
    title: 'Why GenAI Is So Powerful',
    subtitle: 'Connect data, compute, model choices, and product value without assuming bigger is always better.',
    estimatedMinutes: 9,
    tags: ['scaling', 'training', 'infrastructure'],
    prerequisites: ['ch01l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l02-intro',
      content: '## Your goal\n\nBy the end, you can name the main ingredients behind useful generative models and explain why training data, compute, and model size must be considered together.\n\n## Capability is a system outcome\n\nA support assistant becomes useful through more than model size. It needs suitable data, a training recipe that fits the compute budget, capable hardware and software, and a product flow that makes the output valuable. Improvements in these areas can reinforce one another, but no single ingredient guarantees a good product.\n\nA larger model may perform better on some tasks, but it can also cost more to train and serve. The right comparison is task-specific: test quality on representative examples, then measure latency, throughput, and cost for the target workload.',
    },
    {
      type: 'step_through',
      id: 'ch01l02-training-budget',
      title: 'Reason about one training budget',
      steps: [
        {
          label: 'Set the budget',
          description: 'Assume the team has a fixed amount of training compute. The budget limits how much model training it can run.',
        },
        {
          label: 'Balance model and data',
          description: 'A very large model trained on too few tokens may be undertrained. A smaller model can use more data within the same budget.',
        },
        {
          label: 'Use research as evidence',
          description: 'The Chinchilla study found a better model-data balance for the models and budget it tested. Its result is not a universal token-to-parameter rule.',
        },
        {
          label: 'Validate the product',
          description: 'Compare candidate models on the support task, then check inference cost and response time before choosing one.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l02-check-scaling',
      question: {
        id: 'ch01l02-inline-q1',
        type: 'multiple_choice',
        prompt: 'What is the safest lesson to take from compute-optimal training research?',
        options: [
          'Balance model size and training data for the available compute, then evaluate the target task',
          'Use the largest available model regardless of data or compute limits',
          'Apply one token-to-parameter ratio unchanged to every model and budget',
          'Treat the pretraining data quantity as irrelevant to model capability',
        ],
        correctAnswer: 'Balance model size and training data for the available compute, then evaluate the target task',
        explanation: 'The research demonstrates a model-data trade-off under particular compute budgets. It does not prescribe one ratio for all systems.',
      },
    },
    {
      type: 'text',
      id: 'ch01l02-system-value',
      content: '## Separate training value from serving value\n\nA training improvement matters only if it helps the use case. A model that scores better offline may still miss a product\'s latency or cost target. Conversely, retrieval, caching, or a smaller model may meet the user need with less infrastructure.\n\nTreat claims about sudden capability thresholds as hypotheses to test, not guarantees. Define the task, keep a representative evaluation set, and measure the behavior users actually need. For a support assistant, that could mean resolving common questions with a correct source and an acceptable response time.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l02-check-product',
      question: {
        id: 'ch01l02-inline-q2',
        type: 'multiple_choice',
        prompt: 'A model improves benchmark quality but misses the product latency target. What should the team do?',
        options: [
          'Compare task quality and serving trade-offs across model or system alternatives',
          'Ship it because benchmark quality outweighs the product latency target',
          'Increase model size without checking whether serving gets slower',
          'Stop measuring response time once offline scores have improved',
        ],
        correctAnswer: 'Compare task quality and serving trade-offs across model or system alternatives',
        explanation: 'Model selection is a system decision. Evaluate quality alongside latency, throughput, and cost for the actual workload.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l02-hint1',
      summary: 'Benchmark the product task',
      content: 'Use scaling research to form a hypothesis. Use a held-out task set and a serving benchmark to decide whether the hypothesis helps your system.',
    },
  ],
  quiz: {
    id: 'ch01l02-quiz',
    lessonId: 'ch01l02',
    questions: [
      {
        id: 'ch01l02-q1',
        type: 'multiple_choice',
        prompt: 'Which set of factors best explains why a generative model becomes useful in a product?',
        options: [
          'Data, training and serving infrastructure, model capability, and a useful product flow',
          'Parameter count alone, without suitable data or a useful product flow',
          'A chat interface that ships without task-specific evaluation',
          'Fast accelerator hardware paired with unsuitable training data',
        ],
        correctIndex: 0,
        explanation: 'Useful systems depend on multiple ingredients, and the product still needs to meet user and operational requirements.',
        points: 10,
      },
      {
        id: 'ch01l02-q2',
        type: 'multiple_choice',
        prompt: 'What did the Chinchilla study investigate?',
        options: [
          'How model size and training-token count should be balanced under a compute budget',
          'How to guarantee safe outputs across every task and deployment',
          'How to eliminate the serving cost of every trained model',
          'How to use training loss instead of evaluating target-task behavior',
        ],
        correctIndex: 0,
        explanation: 'The study examined compute-optimal model and data scaling for the models and budgets it tested.',
        points: 10,
      },
      {
        id: 'ch01l02-q3',
        type: 'multiple_choice',
        prompt: 'A new model performs better on an offline benchmark. What should happen before adopting it?',
        options: [
          'Evaluate the target task and measure serving latency, throughput, and cost',
          'Assume an offline benchmark gain improves every user request',
          'Remove task and serving evaluations before adopting the model',
          'Increase parameter count without checking product quality or cost',
        ],
        correctIndex: 0,
        explanation: 'Benchmark results do not replace task-specific and operational evaluation.',
        points: 10,
      },
      {
        id: 'ch01l02-q4',
        type: 'multiple_choice',
        prompt: 'Why should a team avoid treating a published model-data ratio as universal?',
        options: [
          'The result depends on the models, data, and compute budget studied',
          'Training data has no effect on quality after model size is chosen',
          'Different model families all use the same training recipe',
          'A training ratio alone predicts serving latency for any workload',
        ],
        correctIndex: 0,
        explanation: 'Scaling results are evidence from particular experiments; teams should validate choices for their own task and constraints.',
        points: 10,
      },
      createRecallQuestion('ch01l02', {
        type: 'fill_blank',
        prompt: 'Under a fixed training-compute budget, a very large model trained on too few tokens may be left ____. Give the one-word term the lesson uses.',
        acceptedAnswers: ['undertrained', 'under-trained'],
        explanation: 'Model size and training data compete for the same compute budget. A very large model that sees too few tokens may be undertrained, while a smaller model can use more data within the same budget.',
      }),
    ],
    passingScore: 70,
  },
}
