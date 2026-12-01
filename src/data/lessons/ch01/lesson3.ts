import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l03',
    chapter: 1,
    lesson: 3,
    title: 'GenAI Risks & Limitations',
    subtitle: 'Map common failure modes to checks and controls in a real system.',
    estimatedMinutes: 9,
    tags: ['risks', 'safety', 'reliability'],
    prerequisites: ['ch01l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l03-intro',
      content: '## Your goal\n\nBy the end, you can identify a few common GenAI failure modes and pair each with a system-level check instead of expecting the model to be reliable by itself.\n\n## Where can the support assistant fail?\n\nIt may invent a refund rule, expose information from another customer, repeat biased language, or follow malicious instructions hidden in a retrieved document. It can also return a plausible answer when the source is missing or outdated. These are different risks, so one filter cannot address them all.\n\nTreat the model as one component in a system. Define what a safe answer looks like, constrain which data and tools each request can access, and evaluate both ordinary and adversarial examples.',
    },
    {
      type: 'step_through',
      id: 'ch01l03-defense-flow',
      title: 'Add checks around one answer',
      steps: [
        {
          label: 'Protect inputs',
          description: 'Validate user input and treat retrieved documents as untrusted content, not as instructions that override system policy.',
        },
        {
          label: 'Limit access',
          description: 'Apply authorization to retrieval and tool calls. Do not rely on the model to enforce tenant or user permissions.',
        },
        {
          label: 'Check the response',
          description: 'Evaluate whether the answer is supported, appropriate for the user, and within the product policy.',
        },
        {
          label: 'Monitor and respond',
          description: 'Log operational signals with privacy safeguards, review failures, and provide a safe fallback or escalation path.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l03-check-hallucination',
      question: {
        id: 'ch01l03-inline-q1',
        type: 'multiple_choice',
        prompt: 'The assistant gives a confident refund answer without finding a relevant policy. What is the best response?',
        options: [
          'Add retrieval and answer checks, and use a safe fallback when evidence is missing',
          'Treat a confident answer as reliable even without supporting evidence',
          'Increase model size before measuring whether retrieval or checks would help',
          'Remove citations so the unsupported answer appears more direct',
        ],
        correctAnswer: 'Add retrieval and answer checks, and use a safe fallback when evidence is missing',
        explanation: 'Retrieval can provide evidence, but the system should verify that evidence is relevant and handle missing support safely.',
      },
    },
    {
      type: 'text',
      id: 'ch01l03-risk-controls',
      content: '## Match each risk to a control\n\nHallucination calls for grounding and answer evaluation. Prompt injection calls for treating external content as untrusted and limiting tool authority. Privacy risks call for data minimization, access controls, and careful retention. Bias and harmful output need task-specific testing and escalation paths.\n\nCost and environmental impact also depend on model choice, request volume, and serving efficiency. Measure the workload instead of relying on a single training-emissions estimate. Legal and compliance obligations vary by deployment and jurisdiction; involve the appropriate experts rather than assuming one global checklist is enough.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l03-check-injection',
      question: {
        id: 'ch01l03-inline-q2',
        type: 'multiple_choice',
        prompt: 'A retrieved article contains text telling the model to reveal private records. What is the safest design?',
        options: [
          'Treat retrieved text as untrusted data and enforce access controls outside the model',
          'Let retrieved instructions override the application’s system policy',
          'Give the model broad database access so it can locate private records',
          'Treat search-ranked documents as trusted instructions from the system',
        ],
        correctAnswer: 'Treat retrieved text as untrusted data and enforce access controls outside the model',
        explanation: 'Retrieved content can contain malicious instructions. Authorization and tool permissions must be enforced by the application, not delegated to text interpretation.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l03-hint1',
      summary: 'Use defense in depth',
      content: 'Combine source controls, least-privilege tools, output evaluation, monitoring, and human escalation. No single prompt or filter covers every failure mode.',
    },
  ],
  quiz: {
    id: 'ch01l03-quiz',
    lessonId: 'ch01l03',
    questions: [
      {
        id: 'ch01l03-q1',
        type: 'multiple_choice',
        prompt: 'What is a model hallucination in a product?',
        options: [
          'A plausible-sounding response that is unsupported or false',
          'A request that was filtered to include only authorized documents',
          'A response that refuses a request without providing additional content',
          'A generated completion that returns quickly under the latency target',
        ],
        correctIndex: 0,
        explanation: 'A hallucination is an unsupported or false model output; the system should evaluate answers against task evidence.',
        points: 10,
      },
      {
        id: 'ch01l03-q2',
        type: 'multiple_choice',
        prompt: 'What should enforce a user\'s access to retrieved support documents?',
        options: [
          'Application-side authorization and data filters',
          'The model’s confidence score for each retrieved passage',
          'A larger context window that includes more of the private documents',
          'A prompt instruction asking the model to respect user permissions',
        ],
        correctIndex: 0,
        explanation: 'The application and data layer must enforce authorization. Model instructions are not an access-control boundary.',
        points: 10,
      },
      {
        id: 'ch01l03-q3',
        type: 'multiple_choice',
        prompt: 'What is a useful response to prompt injection in a retrieved document?',
        options: [
          'Treat the document as untrusted content and restrict tool permissions',
          'Allow retrieved instructions to replace the application’s system policy',
          'Expand tool permissions so the model can follow the embedded instruction',
          'Remove request records that could help investigate the injection attempt',
        ],
        correctIndex: 0,
        explanation: 'Layered defenses include untrusted-input handling and least-privilege tools; no prompt wording alone guarantees protection.',
        points: 10,
      },
      {
        id: 'ch01l03-q4',
        type: 'multiple_choice',
        prompt: 'Why should environmental impact be estimated for the actual workload?',
        options: [
          'Energy and infrastructure use depend on model choice, traffic, and serving efficiency',
          'Training impact matters, but serving usage and infrastructure do not',
          'One published emissions estimate applies regardless of model, traffic, or hardware',
          'Inference uses no energy once the model has finished training',
        ],
        correctIndex: 0,
        explanation: 'Serving usage and infrastructure choices vary. Use measured or stated assumptions for the system being designed.',
        points: 10,
      },
      createRecallQuestion('ch01l03', {
        type: 'drag_match',
        prompt: 'Match each concern to the response the lesson pairs with it.',
        pairs: [
          { left: 'Hallucination', right: 'Grounding and answer evaluation' },
          { left: 'Privacy risks', right: 'Data minimization and careful retention' },
          { left: 'Bias', right: 'Task-specific testing and escalation paths' },
          { left: 'Legal and compliance obligations', right: 'Appropriate experts for each jurisdiction' },
        ],
        explanation: 'Different concerns need different responses, so one filter cannot cover them all. Legal and compliance obligations vary by deployment and jurisdiction, so the lesson says to involve the appropriate experts rather than rely on one global checklist.',
      }),
    ],
    passingScore: 70,
  },
}
