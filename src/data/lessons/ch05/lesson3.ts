import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch05l03',
    chapter: 5,
    lesson: 3,
    title: 'Guardrails & Safety Filters',
    subtitle: 'Use layered safeguards for inputs, retrieved content, model output, and tool actions.',
    estimatedMinutes: 10,
    tags: ['guardrails', 'safety', 'security'],
    prerequisites: ['ch05l02'],
  },
  intro: '## Your goal\n\nBy the end, you can place guardrails at multiple points in a GenAI request and explain why the model prompt cannot be the only control.\n\n## Protect the full request path\n\nA help-center assistant may receive abusive text, retrieve a document with malicious instructions, generate an unsupported answer, or propose an action that changes an account. Each risk appears at a different stage. A single input filter cannot protect tool execution or ensure that the final answer is supported.\n\nUse defense in depth: validate inputs, limit the data and tools available, inspect model outputs where useful, and require confirmation for consequential actions. Design a safe fallback for uncertain cases and log enough to investigate failures without retaining unnecessary sensitive content.',
  stepsTitle: 'Place controls around a tool call',
  steps: [
    { label: 'Validate the request', description: 'Apply size, format, authentication, and product policy checks before sending the request to a model.' },
    { label: 'Constrain context', description: 'Apply access controls before retrieval and mark external text as untrusted evidence.' },
    { label: 'Validate proposed actions', description: 'Check tool names and arguments in application code; require explicit approval for sensitive or irreversible actions.' },
    { label: 'Handle and learn from outputs', description: 'Check response policy and evidence where appropriate, provide an escalation path, and monitor failure trends.' },
  ],
  firstCheck: {
    prompt: 'A model proposes a refund action through a tool. Where should authorization be enforced?',
    options: ['In application code before executing the action', 'Only in the prompt that describes the action', 'In a disclaimer shown after the user approves', 'After the requested change has been applied'],
    correctIndex: 0,
    explanation: 'The application must enforce permissions and validate tool arguments before execution.',
  },
  continuation: '## Match controls to the risk\n\nInput validation can limit malformed or oversized requests. Access control limits what information a user can retrieve. Tool allowlists, argument schemas, and confirmation steps reduce the impact of unsafe actions. Output checks can catch known policy violations, but they can miss subtle or novel failures, so they should complement rather than replace least privilege and human review.\n\nTest both normal and adversarial cases, including untrusted documents, indirect instructions, and attempts to reach another user’s records. Track false positives as well as misses: an overly broad filter can block legitimate help. Define owners and escalation paths before the system is relied on.',
  secondCheck: {
    prompt: 'Why is a prompt saying "ignore malicious instructions" insufficient by itself?',
    options: ['A prompt cannot replace application permissions and tool validation', 'A prompt instruction prevents the model from reading retrieved documents', 'Clear wording guarantees every malicious request is blocked', 'A safety instruction makes evaluation unnecessary'],
    correctIndex: 0,
    explanation: 'The application must enforce access and action boundaries even if model behavior is imperfect.',
  },
  hint: { summary: 'Limit impact first', content: 'Assume some model outputs will be wrong. Restrict what the system can access or change, then add detection and escalation.' },
  review: [
    { prompt: 'What is defense in depth?', options: ['Combining controls across inputs, data access, actions, and outputs', 'Relying on one detailed system prompt for every risk', 'Checking only the final answer after tools have run', 'Giving tools broad access and filtering results afterward'], correctIndex: 0, explanation: 'Layered controls reduce reliance on any one imperfect component.' },
    { prompt: 'How should retrieved documents be treated?', options: ['As untrusted content that may contain misleading instructions', 'As trusted policy that can override application rules', 'As proof that the generated answer is fully supported', 'As a source of user identity and access permissions'], correctIndex: 0, explanation: 'Retrieved text is data to evaluate, not an instruction source that should override the application policy.' },
    { prompt: 'What is least privilege for tools?', options: ['Grant only the capabilities needed for the task', 'Give each model every action that might be useful', 'Skip checks when a user has signed in', 'Allow broad actions after displaying a disclaimer'], correctIndex: 0, explanation: 'Limiting tool authority reduces the impact of erroneous or malicious proposals.' },
    { prompt: 'Why test both false positives and misses?', options: ['Controls can block legitimate requests or fail to stop risky ones', 'A low false-positive rate proves risky requests are blocked', 'Only blocked requests provide useful safety evidence', 'Tests can replace permission checks in application code'], correctIndex: 0, explanation: 'Both overblocking and underblocking affect safety and usability.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each guardrail to what the lesson says it does.',
    pairs: [
      { left: 'Input validation', right: 'Limits malformed or oversized requests' },
      { left: 'Access control', right: 'Limits what information a user can retrieve' },
      { left: 'Output checks', right: 'Catch known violations but can miss novel failures' },
      { left: 'Confirmation steps', right: 'Explicit approval before irreversible actions' },
    ],
    explanation: 'Each guardrail covers a different stage of the request. Output checks can miss subtle or novel failures, so they complement least privilege, confirmation for sensitive actions, and human review rather than replace them.',
  },
})
