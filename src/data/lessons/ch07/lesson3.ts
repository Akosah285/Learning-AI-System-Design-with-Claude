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
    options: ['A measurable improvement that outweighs coordination and serving costs', 'An expectation that added agents always improve answer quality', 'A goal to increase parallel model calls regardless of outcome', 'No baseline or evaluation evidence for the task'],
    correctIndex: 0,
    explanation: 'Multi-agent coordination adds cost and failure modes; evaluate whether it materially helps the task.',
  },
  continuation: '## Make handoffs observable\n\nDefine the message passed between agents, the evidence each may use, and what happens when outputs conflict. Set a maximum number of workers and handoffs, along with time and token budgets. The orchestrator should be able to stop, request clarification, or return a partial result rather than continuing without bounds.\n\nEvaluate not just final answers but also coordination failures: duplicated work, missing context, disagreement, and excessive retries. Use distinct data or methods when you need independent checks. If a single structured workflow performs just as well, it is usually easier to debug and operate.',
  secondCheck: {
    prompt: 'Two agents agree on an answer after reading the same incorrect source. What does their agreement prove?',
    options: ['It does not prove correctness; both may share the same evidence failure', 'It establishes independent confirmation even when both read one source', 'It shows that source retrieval did not affect either answer', 'It confirms the shared source is both correct and current'],
    correctIndex: 0,
    explanation: 'Agreement is not independent evidence when workers share the same faulty source or assumptions.',
  },
  hint: { summary: 'Count coordination as part of the design', content: 'Include extra calls, waiting, context transfer, and disagreement handling when estimating multi-agent latency and cost.' },
  review: [
    { prompt: 'When might multiple agents help?', options: ['When bounded roles or separate context materially improve the task', 'Whenever a task can be split, even without measuring results', 'When agents have no defined output contract', 'When no evaluation cases are available for comparison'], correctIndex: 0, explanation: 'Role separation can help, but should be justified for the actual task.' },
    { prompt: 'What is a risk of shared evidence across agents?', options: ['They may repeat the same error rather than verify independently', 'Agreement proves the source was independently confirmed', 'Sharing evidence removes model and coordination costs', 'Common context eliminates the need for orchestration'], correctIndex: 0, explanation: 'Shared faulty evidence can produce correlated errors.' },
    { prompt: 'What should a coordinator define?', options: ['Handoffs, conflict handling, stopping rules, and budgets', 'Agent names without input or output contracts', 'Retry behavior that continues without a fixed limit', 'A rule to merge all outputs as if they agree'], correctIndex: 0, explanation: 'Explicit coordination rules prevent unbounded work and unclear result merging.' },
    { prompt: 'What is a fair comparison for a multi-agent design?', options: ['A simpler baseline measured on success, cost, latency, and errors', 'The best multi-agent output against the baseline average', 'Different tasks that highlight each design’s strengths', 'The number of agents used to produce an answer'], correctIndex: 0, explanation: 'Compare systems on the same task and include the costs of coordination.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'Besides final answers, the lesson says to evaluate a two-word category of multi-agent problems: duplicated work, missing context, disagreement, and excessive retries. Name it.',
    acceptedAnswers: ['coordination failures', 'coordination failure', 'coordination errors', 'coordination problems'],
    explanation: 'Coordination failures are the extra ways a multi-agent design can go wrong beyond a bad final answer. Evaluating them shows whether the added agents are worth their cost compared with a simpler workflow.',
  },
})
