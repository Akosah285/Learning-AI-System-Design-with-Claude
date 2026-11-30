import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch07l03',
    chapter: 7,
    lesson: 3,
    title: 'Multi-Agent Systems',
    subtitle: 'Use multiple agents only when role separation improves the measured task outcome.',
    estimatedMinutes: 9,
    tags: ['multi-agent', 'orchestration', 'trade-offs'],
    prerequisites: ['ch07l02'],
  },
  intro: '## Your goal\n\nBy the end, you can sketch a multi-agent workflow and identify the coordination costs to compare against a single-agent baseline.\n\n## Divide work only when it helps\n\nAn AI research assistant might use one worker to retrieve sources and another to check whether claims are supported. A coordinator can assign work and combine results. This separation may help when tasks need distinct context or tools, but it also creates more model calls, handoffs, and opportunities for disagreement.\n\nMultiple agents do not automatically provide independent verification. If they share the same weak evidence or assumptions, they may repeat the same mistake. Define each role’s input and output, keep shared state explicit, and measure whether the system improves the user outcome.',
  stepsTitle: 'Sketch a multi-agent design',
  steps: [
    { label: 'Name the hard task', description: 'Identify why one model call or a simple workflow is insufficient, such as independent source gathering and critique.' },
    { label: 'Define bounded roles', description: 'Give each worker a clear responsibility, limited context, and explicit output contract.' },
    { label: 'Coordinate results', description: 'Specify how the orchestrator handles missing, conflicting, or low-confidence worker results.' },
    { label: 'Compare the baseline', description: 'Measure task success, consistency, latency, cost, and failure handling against a simpler design.' },
  ],
  firstCheck: {
    prompt: 'What should justify adding another agent to a workflow?',
    options: ['A measurable improvement that outweighs coordination and serving costs', 'The assumption that more agents are always more accurate', 'A desire to increase model-call count', 'A lack of task evaluation'],
    correctIndex: 0,
    explanation: 'Multi-agent coordination adds cost and failure modes; evaluate whether it materially helps the task.',
  },
  continuation: '## Make handoffs observable\n\nDefine the message passed between agents, the evidence each may use, and what happens when outputs conflict. Set a maximum number of workers and handoffs, along with time and token budgets. The orchestrator should be able to stop, request clarification, or return a partial result rather than continuing without bounds.\n\nEvaluate not just final answers but also coordination failures: duplicated work, missing context, disagreement, and excessive retries. Use distinct data or methods when you need independent checks. If a single structured workflow performs just as well, it is usually easier to debug and operate.',
  secondCheck: {
    prompt: 'Two agents agree on an answer after reading the same incorrect source. What does their agreement prove?',
    options: ['It does not prove correctness; both may share the same evidence failure', 'It guarantees independent verification', 'It means retrieval is unnecessary', 'It proves the source is current'],
    correctIndex: 0,
    explanation: 'Agreement is not independent evidence when workers share the same faulty source or assumptions.',
  },
  hint: { summary: 'Count coordination as part of the design', content: 'Include extra calls, waiting, context transfer, and disagreement handling when estimating multi-agent latency and cost.' },
  review: [
    { prompt: 'When might multiple agents help?', options: ['When bounded roles or separate context materially improve the task', 'Whenever one model is available', 'When no output contract exists', 'When the system has no evaluation data'], correctIndex: 0, explanation: 'Role separation can help, but should be justified for the actual task.' },
    { prompt: 'What is a risk of shared evidence across agents?', options: ['They may repeat the same error rather than verify independently', 'Their agreement guarantees truth', 'It makes cost zero', 'It eliminates orchestration'], correctIndex: 0, explanation: 'Shared faulty evidence can produce correlated errors.' },
    { prompt: 'What should a coordinator define?', options: ['Handoffs, conflict handling, stopping rules, and budgets', 'Only agent names', 'Unlimited retries', 'An assumption that all outputs agree'], correctIndex: 0, explanation: 'Explicit coordination rules prevent unbounded work and unclear result merging.' },
    { prompt: 'What is a fair comparison for a multi-agent design?', options: ['A simpler baseline measured on success, cost, latency, and errors', 'Only the best multi-agent output', 'A different task for each design', 'The number of agents'], correctIndex: 0, explanation: 'Compare systems on the same task and include the costs of coordination.' },
  ],
})
