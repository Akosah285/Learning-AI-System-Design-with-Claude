import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch11l03',
    chapter: 11,
    lesson: 3,
    title: 'Design an AI Code Assistant',
    subtitle: 'Practice balancing repository context, developer latency, privacy, and safe tool actions.',
    estimatedMinutes: 10,
    tags: ['mock-interview', 'code-assistant', 'developer-tools'],
    prerequisites: ['ch11l02'],
  },
  intro: '## Your goal\n\nBy the end, you can frame a code-assistant design around repository context, fast suggestions, data boundaries, and safe tool use.\n\n## Clarify the developer workflow\n\nA code assistant may offer inline completion, answer questions about a repository, or edit files through tools. These are different interactions with different latency and risk expectations. Ask which languages and editors are supported, whether code may leave the developer’s environment, how repository context is selected, and whether suggestions can be applied automatically.\n\nSketch a client that gathers bounded context, a service that routes inference and retrieval, and an editor interface that streams or presents suggestions. Keep sensitive code access explicit and distinguish read-only assistance from actions that change a repository.',
  stepsTitle: 'Design for the coding workflow',
  steps: [
    { label: 'Separate use cases', description: 'Distinguish low-latency completion from repository Q&A, code review, and edit actions.' },
    { label: 'Select context', description: 'Gather relevant files or symbols with workspace permissions and avoid sending unrelated repository content.' },
    { label: 'Return suggestions', description: 'Present completions or explanations with clear latency and cancellation behavior; let developers inspect changes.' },
    { label: 'Constrain actions', description: 'Validate tool operations, show diffs, and require confirmation for edits or commands with side effects.' },
  ],
  firstCheck: {
    prompt: 'Why should inline completion and repository Q&A have separate latency expectations?',
    options: ['They serve different user interactions and can use different context and computation', 'They always run on different hardware', 'Q&A never uses repository context', 'Completion requires a full interview'],
    correctIndex: 0,
    explanation: 'Inline suggestions are latency-sensitive; broader questions may justify more retrieval or reasoning time.',
  },
  continuation: '## Protect code and developer control\n\nRepository context can contain secrets, proprietary code, or untrusted instructions in comments and files. Apply workspace and organization policies before selecting context, minimize what is sent, and treat retrieved code as data rather than privileged instructions. Tool access should be narrow and auditable.\n\nFor edits, show the proposed diff and let the developer review or revert it. For generated code, evaluate correctness, relevance, and security on representative tasks; monitor acceptance and failure signals without collecting more source content than necessary. Measure suggestion latency separately from longer agentic tasks.',
  secondCheck: {
    prompt: 'An assistant proposes a repository edit. What is a safer user experience?',
    options: ['Show the change for review and require confirmation before consequential actions', 'Apply every edit invisibly', 'Run arbitrary shell commands by default', 'Hide the source context'],
    correctIndex: 0,
    explanation: 'Developer review and explicit confirmation preserve control over changes and side effects.',
  },
  hint: { summary: 'Preserve developer control', content: 'Make the boundary between suggestion and action visible. Read-only answers and repository edits should not share implicit permissions.' },
  extraBlock: {
    type: 'mock_interview',
    id: 'ch11l03-mock',
    title: 'Five-minute design practice',
    prompt: 'Design a repository-aware code assistant with inline completion and optional edits. Clarify the workflow, context boundary, and safe action model.',
    timerMinutes: 5,
    hints: [
      { revealAfterSeconds: 90, content: 'Separate completion latency from repository Q&A and clarify where code may be processed.' },
      { revealAfterSeconds: 180, content: 'Discuss bounded context selection, workspace permissions, diff review, cancellation, and evaluation.' },
    ],
    modelAnswer: 'Clarify editor workflows, supported languages, latency, privacy, and whether edits are automatic. The client gathers minimal authorized context and calls separate completion and retrieval-backed Q&A paths. Stream suggestions where useful, support cancellation, and keep edits as reviewable diffs with confirmation. Enforce tool permissions outside the model, protect repository content, and evaluate correctness, relevance, latency, and developer acceptance.',
    rubric: [
      { criterion: 'Workflow', description: 'Separates completion, repository Q&A, and edit actions.', weight: 25 },
      { criterion: 'Context', description: 'Explains relevant context selection, permissions, and privacy.', weight: 25 },
      { criterion: 'Safety', description: 'Keeps edits reviewable and tools constrained.', weight: 25 },
      { criterion: 'Operations', description: 'Measures latency, quality, failures, and developer outcomes.', weight: 25 },
    ],
  },
  review: [
    { prompt: 'Why distinguish completion from repository Q&A?', options: ['Their context needs and latency expectations differ', 'They use identical requests in every product', 'Completion always requires full-repository indexing', 'Q&A cannot use retrieval'], correctIndex: 0, explanation: 'Different workflows may need different model, context, and response strategies.' },
    { prompt: 'How should repository context be selected?', options: ['Use relevant, authorized files and minimize unnecessary content', 'Send every file by default', 'Ignore workspace permissions', 'Include secrets to improve answers'], correctIndex: 0, explanation: 'Context selection should respect privacy and access boundaries.' },
    { prompt: 'What should happen before a tool applies an edit?', options: ['Validate the action and present a reviewable change with appropriate confirmation', 'Assume every suggestion is safe', 'Hide the diff', 'Disable auditability'], correctIndex: 0, explanation: 'Review and validation preserve developer control and help limit unintended changes.' },
    { prompt: 'What does evaluation need to measure?', options: ['Task correctness, relevance, latency, and useful developer outcomes', 'Only the number of generated lines', 'Only model size', 'Only editor theme preference'], correctIndex: 0, explanation: 'Code-assistant evaluation should reflect both software task quality and the interactive workflow.' },
  ],
})
