import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch07l01',
    chapter: 7,
    lesson: 1,
    title: 'Agent Design Patterns',
    subtitle: 'Use an agent loop only when the task benefits from selecting actions over multiple steps.',
    estimatedMinutes: 9,
    tags: ['agents', 'orchestration', 'workflows'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can distinguish a fixed workflow from an agentic loop and choose a control pattern that matches the task’s uncertainty.\n\n## Should support search be an agent?\n\nA straightforward question-answer request can often follow a fixed path: retrieve policy text, generate a response, and return a citation. A more open-ended task—such as finding an order, checking its status, and then deciding what help article applies—may need the system to choose among actions based on intermediate results.\n\nAn agent is not simply a model with a persona. It is a system in which a model or controller selects actions, receives observations, and continues toward a goal. Extra autonomy adds tool, state, and failure-management complexity, so start with the simplest workflow that meets the user need.',
  stepsTitle: 'Choose a control pattern',
  stepsFigure: 'agent-control-loop',
  steps: [
    { label: 'Define the task', description: 'List the goal, permitted data, possible actions, and what counts as completion.' },
    { label: 'Check predictability', description: 'If every request follows the same steps, use a deterministic workflow. Consider a loop when intermediate results change the next useful action.' },
    { label: 'Bound the loop', description: 'Set allowed tools, maximum steps, timeouts, and a stopping condition. Keep authorization outside model judgment.' },
    { label: 'Test failure paths', description: 'Exercise missing data, tool errors, repeated actions, and requests that should stop or escalate.' },
  ],
  firstCheck: {
    prompt: 'A support request always needs the same retrieval and answer steps. What is the simplest starting design?',
    options: ['A fixed workflow with explicit stages', 'An agent loop with broad access and open-ended steps', 'Multiple agents debating every request in parallel', 'A workflow that retries until the user gets an answer'],
    correctIndex: 0,
    explanation: 'A deterministic workflow is easier to reason about when the task has a known sequence.',
  },
  continuation: '## Autonomy needs boundaries\n\nA bounded agent loop can choose from a small set of tools, act, inspect the result, and stop when it has enough information. Keep durable state explicit and distinguish model proposals from actions the application actually performed. A tool failure or uncertain result should lead to a defined retry, fallback, or human handoff—not an endless loop.\n\nEvaluate success rate, number of steps, tool errors, latency, and cost. Include cases where the best action is to stop, ask a clarifying question, or refuse. Compare the agent to a simpler workflow so the added flexibility proves its value.',
  secondCheck: {
    prompt: 'What is an important safeguard for an agent loop?',
    options: ['A bounded action set and explicit stopping condition', 'Retries and tool access without fixed limits', 'Executing proposals without application authorization', 'Suppressing failed tool results from the workflow'],
    correctIndex: 0,
    explanation: 'Bounded actions and stops limit runaway behavior and clarify when control returns to the application or user.',
  },
  hint: { summary: 'Start deterministic; add a loop for a reason', content: 'Use an agent when the next action genuinely depends on observations. Do not add autonomy just because the model can call tools.' },
  review: [
    { prompt: 'What distinguishes an agentic loop from a fixed workflow?', options: ['The next action can depend on intermediate observations', 'It must use several different models', 'It runs without application code or orchestration', 'It can continue without an explicit stopping rule'], correctIndex: 0, explanation: 'Agentic control selects actions based on the task state and observations.' },
    { prompt: 'Why start with the simplest workflow?', options: ['It reduces complexity when a fixed sequence already meets the need', 'A fixed workflow guarantees every answer is correct', 'A simple workflow can safely allow unlimited tool calls', 'Less workflow code removes the need for task evaluation'], correctIndex: 0, explanation: 'Simple workflows are often easier to test and operate when the task is predictable.' },
    { prompt: 'What should bound an agent?', options: ['Allowed actions, step or time limits, and a stop condition', 'A longer prompt without action or time limits', 'Open-ended access to every available tool', 'A detailed persona without execution limits'], correctIndex: 0, explanation: 'Explicit boundaries help control cost, behavior, and failure handling.' },
    { prompt: 'What should an evaluation compare?', options: ['Success, cost, latency, and failures against a simpler baseline', 'Success only, ignoring baseline cost and latency', 'The single best agent trace against an average baseline run', 'Agent names and model-call counts without task outcomes'], correctIndex: 0, explanation: 'The added flexibility should justify its operational trade-offs.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'When every request follows the same steps, the lesson recommends starting with this kind of workflow instead of an agent loop. Name it.',
    acceptedAnswers: ['deterministic workflow', 'fixed workflow', 'deterministic', 'fixed'],
    explanation: 'A deterministic workflow is easier to test and operate when the task has a known sequence. Add a loop only when intermediate observations change the next useful action.',
  },
})
