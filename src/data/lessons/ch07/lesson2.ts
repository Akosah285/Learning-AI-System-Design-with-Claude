import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch07l02',
    chapter: 7,
    lesson: 2,
    title: 'Tool Use & Function Calling',
    subtitle: 'Separate a model’s proposed tool call from the application’s authorized execution.',
    estimatedMinutes: 9,
    tags: ['tools', 'function-calling', 'validation'],
    prerequisites: ['ch07l01'],
  },
  intro: '## Your goal\n\nBy the end, you can describe the tool-call lifecycle and identify which checks must happen before an external action is executed.\n\n## A model proposes; the application decides\n\nA customer asks for an order update. The model may request `get_order_status` with an order identifier. The application receives that proposal, validates the tool name and arguments, checks that the caller may access the order, executes the function, and returns a bounded result to the model. The model can then explain the result to the customer.\n\nA tool call is not proof of authorization or intent. Treat arguments as untrusted input, enforce access in application code, and require confirmation for consequential actions. Keep tool outputs narrow so the model only receives information needed for the task.',
  stepsTitle: 'Follow a safe tool call',
  steps: [
    { label: 'Declare the tool', description: 'Provide a narrow description and input schema for the action the application is willing to expose.' },
    { label: 'Receive a proposal', description: 'The model returns a tool name and arguments; it has not executed the action yet.' },
    { label: 'Validate and authorize', description: 'Reject unknown tools or invalid fields, check caller permissions, and require confirmation where appropriate.' },
    { label: 'Execute and return', description: 'Run the application function, return only necessary results, and handle errors or duplicate requests explicitly.' },
  ],
  firstCheck: {
    prompt: 'A model requests account cancellation. What must happen before the application executes it?',
    options: ['Validate arguments and authorization, and obtain required confirmation', 'Assume the model already verified the user', 'Execute because the tool name is valid', 'Return the cancellation result without calling the tool'],
    correctIndex: 0,
    explanation: 'The model proposes a call. Application code must enforce permissions and product confirmation rules before performing an action.',
  },
  continuation: '## Design tools for safe execution\n\nExpose small tools with clear names, typed arguments, and limited authority. Validate identifiers and values against trusted application state, not just a schema. Use idempotency or duplicate detection for actions that could be retried, and set timeouts for external services. Return explicit errors when a tool fails so the system can recover or ask the user what to do.\n\nFor sensitive actions, separate read tools from write tools and use confirmation or human approval. Log the action and outcome while avoiding unnecessary personal data. Evaluate correct tool choice, argument validity, permission failures, and recovery from tool errors.',
  secondCheck: {
    prompt: 'Why should a payment or account-change tool handle duplicate requests safely?',
    options: ['Retries or repeated model proposals can otherwise perform the action more than once', 'Typed arguments always prevent duplicate execution', 'A model never repeats a tool call', 'Duplicate actions improve reliability'],
    correctIndex: 0,
    explanation: 'Network errors and retries can cause repeated calls, so side-effecting tools need appropriate idempotency or duplicate handling.',
  },
  hint: { summary: 'Keep authority in the application', content: 'A model selects from available options; it does not grant itself permissions. Check the authenticated user and resource access at execution time.' },
  review: [
    { prompt: 'What does function calling usually return to the application?', options: ['A proposed tool name and structured arguments', 'A completed action with authorization guaranteed', 'A database transaction already committed', 'A trusted user identity'], correctIndex: 0, explanation: 'The application receives a model proposal and decides whether and how to execute it.' },
    { prompt: 'Where should resource authorization be checked?', options: ['In the application before returning or changing the resource', 'Only in the tool description', 'Only in the model prompt', 'After sensitive data is exposed'], correctIndex: 0, explanation: 'Application-side authorization protects data and actions independently of model behavior.' },
    { prompt: 'What is a benefit of narrow tool schemas?', options: ['They limit and clarify the arguments an action accepts', 'They guarantee the model will choose correctly', 'They remove the need for permission checks', 'They authorize all users'], correctIndex: 0, explanation: 'Schemas support validation but do not replace authorization or product rules.' },
    { prompt: 'How should tool errors be handled?', options: ['Return an explicit result and use a defined retry, fallback, or user handoff', 'Pretend the action succeeded', 'Hide the error from all logs', 'Retry forever'], correctIndex: 0, explanation: 'Explicit errors let the workflow recover without reporting a false success.' },
  ],
})
