import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch05l01',
    chapter: 5,
    lesson: 1,
    title: 'Prompt Design Patterns',
    subtitle: 'Write prompts that clearly express a task, inputs, and expected output.',
    estimatedMinutes: 9,
    tags: ['prompts', 'design', 'outputs'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can turn a vague instruction into a clear prompt with a task, relevant context, constraints, and an output shape.\n\n## Improve one support prompt\n\nA prompt such as "Answer this question" leaves the model to guess the role, evidence, and format. A better prompt states that the model should answer using the supplied policy excerpt, say when the excerpt is insufficient, and return a concise answer with the source title. Put variable user text and retrieved content in clearly labeled fields so the request is understandable and easier to inspect.\n\nPrompt structure helps communicate intent, but it does not make the model deterministic or secure. Evaluate the result on representative queries and treat external content as untrusted.',
  stepsTitle: 'Build a task prompt',
  stepsFigure: 'prompt-assembly',
  steps: [
    { label: 'State the task', description: 'Describe the job in plain language, such as answering a policy question from supplied evidence.' },
    { label: 'Supply context', description: 'Include only the relevant policy passages, the user question, and any required audience context.' },
    { label: 'Set boundaries', description: 'Ask the model to acknowledge missing evidence and avoid inventing details beyond the supplied source.' },
    { label: 'Specify the output', description: 'Request a concise answer and source reference in a format the application can validate.' },
  ],
  firstCheck: {
    prompt: 'Which prompt is more testable?',
    options: ['Use the supplied policy; state gaps and cite its title', 'Answer from memory and cite the policy only when it seems useful', 'Follow the user’s preferred answer when evidence is unclear', 'Use retrieved text without checking whether it answers the question'],
    correctIndex: 0,
    explanation: 'The first instruction identifies evidence, fallback behavior, and expected output, which can be evaluated.',
  },
  continuation: '## Use patterns, then test them\n\nExamples can demonstrate the desired style or output format, especially when labels are ambiguous. Structured inputs can reduce confusion between instructions and user-supplied data. Keep prompts readable and versioned, and avoid adding long instructions that do not change the desired behavior.\n\nPrompt wording alone cannot guarantee correctness or prevent misuse. The application must enforce permissions, validate tool arguments, and check structured outputs. Run tests on common requests, edge cases, conflicting evidence, and malicious inputs. When behavior is wrong, classify the failure before adding another instruction: it may be a data, retrieval, model, or product issue.',
  secondCheck: {
    prompt: 'What is the best reason to add an example to a prompt?',
    options: ['It shows a behavior that is hard to specify in words', 'It makes output identical across models and requests', 'It lets examples decide which data a user may access', 'It replaces evaluation of the resulting behavior'],
    correctIndex: 0,
    explanation: 'Examples can make ambiguous expectations concrete, but their effect still needs evaluation.',
  },
  hint: { summary: 'Keep instructions and data distinct', content: 'Label task instructions, retrieved evidence, and the user question clearly. This improves readability but is not a security boundary.' },
  review: [
    { prompt: 'What belongs in a well-scoped prompt?', options: ['Task, relevant context, constraints, and output format', 'All available documents, even when unrelated', 'Sensitive details the model might infer from context', 'A broad request to be helpful without task criteria'], correctIndex: 0, explanation: 'A clear prompt communicates what to do, with which context, under what constraints, and in what form.' },
    { prompt: 'What can examples help with?', options: ['Showing a desired format or behavior', 'Guaranteeing correct answers for unseen requests', 'Determining which records a user may access', 'Replacing tests whenever prompt wording changes'], correctIndex: 0, explanation: 'Examples make expectations concrete; they do not guarantee model behavior.' },
    { prompt: 'Are delimiters a security boundary?', options: ['No; application controls and validation are still required', 'Yes; boundaries prevent all malicious text from influencing output', 'Yes; a clear prompt can replace access-control checks', 'Only when the model has a sufficiently large context window'], correctIndex: 0, explanation: 'Delimiters aid structure but do not prevent malicious content from influencing a model.' },
    { prompt: 'How should a prompt change be judged?', options: ['Run it against representative and edge-case evaluations', 'Choose the version with the most explicit instructions', 'Trust one successful output from a typical request', 'Remove old cases that no longer match the new prompt'], correctIndex: 0, explanation: 'A prompt change should be measured against the intended task and known failure cases.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each prompt-building step to what the lesson puts in it.',
    pairs: [
      { left: 'State the task', right: 'Describe the job in plain language' },
      { left: 'Supply context', right: 'Only the needed passages, question, and audience' },
      { left: 'Set boundaries', right: 'Admit missing evidence and avoid invented details' },
      { left: 'Specify the output', right: 'A concise answer with a source the app can check' },
    ],
    explanation: 'Each step adds one part of a testable prompt: the job, only the context it needs, limits on unsupported answers, and an answer shape the application can validate.',
  },
})
