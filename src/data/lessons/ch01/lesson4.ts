import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l04',
    chapter: 1,
    lesson: 4,
    title: 'The Interview Framework',
    subtitle: 'Use a repeatable structure to keep a GenAI system-design interview focused.',
    estimatedMinutes: 9,
    tags: ['interview', 'communication', 'system-design'],
    prerequisites: ['ch01l03'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l04-intro',
      content: '## Your goal\n\nBy the end, you can guide a system-design interview from an ambiguous prompt to a reasoned design, while making your assumptions and trade-offs visible.\n\n## Start with the problem, not the model\n\nSuppose you are asked to design an AI search assistant for a company help center. Do not begin by naming a model. First learn who uses it, what tasks they need to complete, and what a successful answer looks like. Then draw the main request flow and choose one or two areas to explore deeply.\n\nA useful interview has four moves: clarify and scope, sketch the high-level system, deep-dive into the riskiest or most important parts, and close with trade-offs and open questions. These are guide rails, not a script. Follow the interviewer\'s signals and leave time for discussion.',
    },
    {
      type: 'step_through',
      id: 'ch01l04-framework',
      title: 'Walk through the four moves',
      steps: [
        {
          label: 'Clarify and scope',
          description: 'Ask about users, primary tasks, data sources, constraints, and success metrics. State any assumptions you need to make.',
        },
        {
          label: 'Sketch the system',
          description: 'Draw the core request path: client, API, retrieval or model components, data stores, and response. Keep the first diagram simple.',
        },
        {
          label: 'Deep-dive selectively',
          description: 'Choose a high-impact issue such as grounding, latency, evaluation, privacy, or serving capacity. Explain alternatives and their costs.',
        },
        {
          label: 'Close deliberately',
          description: 'Summarize the design, its main trade-offs, failure handling, and what you would validate next.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l04-check-scope',
      question: {
        id: 'ch01l04-inline-q1',
        type: 'multiple_choice',
        prompt: 'The prompt is "Design an AI help-center search." What is the strongest first move?',
        options: [
          'Clarify users, tasks, constraints, and how success will be measured',
          'Pick the largest language model',
          'Start estimating GPU count',
          'Draw a detailed multi-region deployment',
        ],
        correctAnswer: 'Clarify users, tasks, constraints, and how success will be measured',
        explanation: 'Clarifying the product and constraints gives the later architecture and estimates a purpose.',
      },
    },
    {
      type: 'text',
      id: 'ch01l04-interview-signals',
      content: '## Make your reasoning observable\n\nInterviewers cannot assess a trade-off you never explain. State why you choose retrieval, generation, a smaller model, or a fallback; mention what you gain and what you give up. Keep checking that the design still meets the user goal.\n\nStrong answers are collaborative: invite correction, use a diagram that evolves with the conversation, and flag uncertainty instead of inventing precision. You do not need to cover every subsystem. Spend time where a decision has the greatest effect on quality, latency, cost, safety, or reliability.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l04-check-deep-dive',
      question: {
        id: 'ch01l04-inline-q2',
        type: 'multiple_choice',
        prompt: 'You have a clear high-level diagram and limited time. What should you do next?',
        options: [
          'Choose a high-impact design risk and explain alternatives and trade-offs',
          'Add every technology you have used before',
          'Keep drawing without explaining decisions',
          'Skip evaluation and failure handling',
        ],
        correctAnswer: 'Choose a high-impact design risk and explain alternatives and trade-offs',
        explanation: 'A focused deep dive shows judgment. Pick a question that materially affects the stated requirements.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l04-hint1',
      summary: 'Think aloud, then check in',
      content: 'Briefly state your reasoning and ask whether the interviewer wants more depth there or in another part of the design.',
    },
  ],
  quiz: {
    id: 'ch01l04-quiz',
    lessonId: 'ch01l04',
    questions: [
      {
        id: 'ch01l04-q1',
        type: 'multiple_choice',
        prompt: 'Why clarify requirements before choosing a model?',
        options: [
          'The user task and constraints determine which architecture is appropriate',
          'It guarantees the interviewer will agree',
          'It removes the need to evaluate the system',
          'Model choice is unrelated to the product goal',
        ],
        correctIndex: 0,
        explanation: 'A system design should follow from users, tasks, and constraints rather than starting with a technology choice.',
        points: 10,
      },
      {
        id: 'ch01l04-q2',
        type: 'multiple_choice',
        prompt: 'Which sequence is a useful interview structure?',
        options: [
          'Scope, high-level design, focused deep dive, summary',
          'Choose model, estimate GPUs, finish',
          'Draw every service, then ask what the product does',
          'List vendors, compare prices, finish',
        ],
        correctIndex: 0,
        explanation: 'This sequence establishes the problem, communicates a design, explores key decisions, and leaves room to summarize.',
        points: 10,
      },
      {
        id: 'ch01l04-q3',
        type: 'multiple_choice',
        prompt: 'What makes a deep dive useful?',
        options: [
          'It focuses on an important risk or trade-off from the requirements',
          'It covers every technology in the stack',
          'It avoids discussing failure modes',
          'It replaces the high-level design',
        ],
        correctIndex: 0,
        explanation: 'A deep dive should illuminate a decision that materially affects the system.',
        points: 10,
      },
      {
        id: 'ch01l04-q4',
        type: 'multiple_choice',
        prompt: 'How should you handle an uncertain estimate during the interview?',
        options: [
          'State assumptions, show the calculation, and label the result as an estimate',
          'Present a precise number without assumptions',
          'Avoid explaining the estimate',
          'Claim uncertainty means no estimate is possible',
        ],
        correctIndex: 0,
        explanation: 'Transparent assumptions and order-of-magnitude reasoning make an estimate discussable and correctable.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
