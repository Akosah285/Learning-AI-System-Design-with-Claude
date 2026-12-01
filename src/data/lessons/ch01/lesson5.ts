import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l05',
    chapter: 1,
    lesson: 5,
    title: 'Requirements & Estimation',
    subtitle: 'Turn user needs into measurable requirements and a transparent first estimate.',
    estimatedMinutes: 10,
    tags: ['requirements', 'estimation', 'capacity'],
    prerequisites: ['ch01l04'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch01l05-intro',
      content: '## Your goal\n\nBy the end, you can separate functional requirements from non-functional constraints and make a simple, assumption-based traffic estimate.\n\n## Define the help-center search\n\nFunctional requirements describe what users can do: ask a question, receive an answer, and inspect its sources. Non-functional requirements describe how the system must operate: response time, availability, access control, and cost. ML quality adds task outcomes such as retrieving a relevant article or producing an answer supported by its sources.\n\nRequirements should be specific enough to guide a design. "Fast" is not measurable; a target such as "most answers arrive within three seconds" is. The exact target must come from the product context. Ask who needs the system, what counts as success, what data is available, and which constraints are fixed.',
    },
    {
      type: 'step_through',
      id: 'ch01l05-requirements',
      title: 'Make requirements usable',
      steps: [
        {
          label: 'Name the users and task',
          description: 'For example, employees ask questions about company policies and need answers linked to permitted source documents.',
        },
        {
          label: 'List product behavior',
          description: 'Users can submit a question, receive an answer, and open the cited source. Decide what happens when evidence is unavailable.',
        },
        {
          label: 'Set operating constraints',
          description: 'Ask for latency, availability, privacy, access-control, and budget expectations. Replace vague adjectives with measurable targets.',
        },
        {
          label: 'Estimate traffic',
          description: 'Write down users, requests per user, and time period. Convert to average request rate before discussing peak capacity.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch01l05-check-nfr',
      question: {
        id: 'ch01l05-inline-q1',
        type: 'multiple_choice',
        prompt: 'Which is a non-functional requirement?',
        options: [
          'Most answers should arrive within three seconds',
          'Users can ask a policy question',
          'Answers include a link to the supporting source',
          'Users can submit a follow-up question',
        ],
        correctAnswer: 'Most answers should arrive within three seconds',
        explanation: 'Latency describes an operating constraint. The other options describe product behavior.',
      },
    },
    {
      type: 'text',
      id: 'ch01l05-estimate-example',
      content: '## Estimate average request rate\n\nSuppose 10,000 people each ask 10 questions per day. That is 100,000 requests per day. Dividing by 86,400 seconds per day gives about 1.16 requests per second on average. If you assume a peak-to-average factor of 3, plan to investigate roughly 3.5 requests per second at peak.\n\nThese are example assumptions, not measured product facts. Real traffic is bursty, and one user request may trigger several model or retrieval calls. Clarify whether the estimate counts user requests or internal operations, then validate it with usage data.',
    },
    {
      type: 'inline_quiz',
      id: 'ch01l05-check-estimation',
      question: {
        id: 'ch01l05-inline-q2',
        type: 'multiple_choice',
        prompt: 'Using 100,000 requests per day and 86,400 seconds per day, what is the approximate average request rate?',
        options: [
          'About 1.2 requests per second',
          'About 0.12 requests per second',
          'About 11.6 requests per second',
          'About 116 requests per second',
        ],
        correctAnswer: 'About 1.2 requests per second',
        explanation: '100,000 divided by 86,400 is about 1.16, which rounds to 1.2 requests per second.',
      },
    },
    {
      type: 'hint',
      id: 'ch01l05-hint1',
      summary: 'Write assumptions next to numbers',
      content: 'A useful estimate is easy to revise. Keep units visible and say whether you are counting user actions, model calls, average load, or peak load.',
    },
  ],
  quiz: {
    id: 'ch01l05-quiz',
    lessonId: 'ch01l05',
    questions: [
      {
        id: 'ch01l05-q1',
        type: 'multiple_choice',
        prompt: 'Which requirement is functional?',
        options: [
          'Users can ask a policy question and open the cited source',
          'The service must meet a 99.9% availability objective',
          'Most responses should arrive within three seconds',
          'Monthly serving cost must stay below a defined budget',
        ],
        correctIndex: 0,
        explanation: 'Functional requirements describe product capabilities. The others constrain how the service operates.',
        points: 10,
      },
      {
        id: 'ch01l05-q2',
        type: 'multiple_choice',
        prompt: 'Which is an ML quality measure for a grounded help-center answer?',
        options: [
          'Whether the answer is supported by its cited source',
          'The number of application servers handling the workload',
          'Whether average response time meets its service target',
          'The latency of the selected cloud region',
        ],
        correctIndex: 0,
        explanation: 'Groundedness checks whether an answer is supported by evidence; define the exact evaluation method for the task.',
        points: 10,
      },
      {
        id: 'ch01l05-q3',
        type: 'multiple_choice',
        prompt: '10,000 daily users each make 10 requests. Approximately what is the average request rate?',
        options: [
          '1.2 requests per second',
          '0.12 requests per second',
          '11.6 requests per second',
          '116 requests per second',
        ],
        correctIndex: 0,
        explanation: '100,000 daily requests divided by 86,400 seconds per day is approximately 1.16 requests per second.',
        points: 10,
      },
      {
        id: 'ch01l05-q4',
        type: 'multiple_choice',
        prompt: 'Why state assumptions in a capacity estimate?',
        options: [
          'They show what the number means and make it possible to revise',
          'They make the result exact despite uncertain inputs',
          'They remove the need to compare estimates with production measurements',
          'They ensure a measured peak will equal the daily average',
        ],
        correctIndex: 0,
        explanation: 'Explicit units and assumptions make the calculation transparent while keeping it appropriately approximate.',
        points: 10,
      },
      createRecallQuestion('ch01l05', {
        type: 'fill_blank',
        prompt: 'To plan for busy periods, the lesson multiplies an average of about 1.16 requests per second by an assumed value of 3, giving roughly 3.5 requests per second. What does the lesson call this assumed multiplier?',
        acceptedAnswers: ['peak-to-average factor', 'peak factor', 'peak-to-average ratio'],
        explanation: 'The lesson assumes a peak-to-average factor of 3 to turn the average rate into a peak planning number. It is an example assumption that should be validated with usage data.',
      }),
    ],
    passingScore: 70,
  },
}
