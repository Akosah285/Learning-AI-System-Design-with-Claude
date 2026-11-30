import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l06',
    chapter: 1,
    lesson: 6,
    title: 'Frame Product as ML Tasks',
    subtitle: 'Break a user-facing GenAI feature into components you can build and evaluate.',
    estimatedMinutes: 10,
    tags: ['ML-tasks', 'retrieval', 'evaluation'],
    prerequisites: ['ch01l05'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l06-intro',
      content: '## Your goal\n\nBy the end, you can decompose an AI search feature into smaller tasks, name each task\'s input and output, and choose a measure that fits its job.\n\n## From request to answer\n\nA user asks, "How long do I have to return a device?" The product may first classify the request or choose a route. It then retrieves candidate policy passages, ranks the passages, and generates a concise answer with citations. A final check can decide whether the evidence is strong enough to answer or whether to ask a clarifying question.\n\nThis decomposition helps locate errors. If the correct policy never appears, inspect retrieval. If it appears but is buried, inspect ranking. If the cited passage is correct but the response misstates it, inspect generation and answer validation. The overall experience depends on every step, not just the language model.',
    },
    {
      type: 'step_through',
      id: 'ch01l06-task-flow',
      title: 'Trace the request through the system',
      steps: [
        {
          label: 'Classify or route',
          description: 'Input: the user query. Output: an intent or destination when routing is useful. Measure routing quality on representative queries.',
        },
        {
          label: 'Retrieve candidates',
          description: 'Input: query and permitted documents. Output: candidate passages. Measure whether relevant evidence appears in the retrieved set.',
        },
        {
          label: 'Rank evidence',
          description: 'Input: query and candidates. Output: ordered passages. Measure whether the most useful evidence ranks near the top.',
        },
        {
          label: 'Generate and validate',
          description: 'Input: query and selected evidence. Output: an answer with sources, or a safe fallback. Evaluate correctness and support against the evidence.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l06-check-retrieval',
      question: {
        id: 'ch01l06-inline-q1',
        type: 'multiple_choice',
        prompt: 'The correct policy passage is missing from the candidate results. Which task should you investigate first?',
        options: [
          'Retrieval',
          'Answer formatting',
          'Response streaming',
          'UI theme selection',
        ],
        correctAnswer: 'Retrieval',
        explanation: 'Retrieval is responsible for finding candidate evidence. Ranking and generation cannot use a passage that was never retrieved.',
      },
    },
    {
      type: 'text',
      id: 'ch01l06-measurements',
      content: '## Give every task its own measure\n\nFor classification, measure whether the predicted route is correct. For retrieval, check whether relevant evidence appears among the candidates; for ranking, check whether useful evidence is near the top. For generation, evaluate whether the answer is correct, relevant, and supported by its sources. A formatting or extraction step needs a measure tied to the required fields or output structure.\n\nDo not treat one component score as the whole product score. Evaluate end-to-end success too: did the user get a useful, safe answer within the required time? Break results down by query type and failure mode so a strong average does not hide a weak group.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l06-check-measure',
      question: {
        id: 'ch01l06-inline-q2',
        type: 'multiple_choice',
        prompt: 'Which evaluation best matches a ranking component?',
        options: [
          'Whether relevant passages appear near the top of the ordered results',
          'Whether the final answer uses a friendly tone',
          'Whether the user interface loads a logo',
          'Whether a GPU is available',
        ],
        correctAnswer: 'Whether relevant passages appear near the top of the ordered results',
        explanation: 'Ranking quality concerns the order of candidate evidence. End-to-end answer quality needs separate evaluation.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l06-hint1',
      summary: 'Debug the earliest failing stage',
      content: 'Trace one failed answer through the pipeline. Find the first stage that lost or changed the needed information, then improve and re-evaluate that stage.',
    },
  ],
  quiz: {
    id: 'ch01l06-quiz',
    lessonId: 'ch01l06',
    questions: [
      {
        id: 'ch01l06-q1',
        type: 'multiple_choice',
        prompt: 'Why decompose a GenAI product into ML tasks?',
        options: [
          'It helps assign components, metrics, and debugging to specific stages',
          'It guarantees one model will solve every stage',
          'It removes the need for end-to-end evaluation',
          'It makes retrieval and generation identical',
        ],
        correctIndex: 0,
        explanation: 'Task decomposition makes the system easier to design, measure, and debug while retaining an end-to-end quality check.',
        points: 10,
      },
      {
        id: 'ch01l06-q2',
        type: 'multiple_choice',
        prompt: 'Which metric question fits a retrieval stage?',
        options: [
          'Did relevant evidence appear among the retrieved candidates?',
          'Did the final answer sound confident?',
          'Did the app use a particular color?',
          'Did every request use the largest model?',
        ],
        correctIndex: 0,
        explanation: 'Retrieval evaluation checks whether relevant evidence is found; ranking and generation need additional measures.',
        points: 10,
      },
      {
        id: 'ch01l06-q3',
        type: 'multiple_choice',
        prompt: 'The relevant document is retrieved but ranked below irrelevant passages. What should you inspect?',
        options: [
          'The ranking stage',
          'The user authentication page',
          'The final response typography',
          'The training cluster schedule',
        ],
        correctIndex: 0,
        explanation: 'The document was retrieved, so the ranking stage is the first identified failure.',
        points: 10,
      },
      {
        id: 'ch01l06-q4',
        type: 'multiple_choice',
        prompt: 'Why measure end-to-end success in addition to component metrics?',
        options: [
          'A user outcome depends on the stages working together',
          'Component metrics are always incorrect',
          'End-to-end success is the same as model size',
          'It removes the need to inspect individual failures',
        ],
        correctIndex: 0,
        explanation: 'Component scores help localize issues, while end-to-end evaluation checks whether the complete product meets the user need.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
