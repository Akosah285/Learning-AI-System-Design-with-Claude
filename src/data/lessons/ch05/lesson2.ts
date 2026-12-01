import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch05l02',
    chapter: 5,
    lesson: 2,
    title: 'Prompt Versioning & Testing',
    subtitle: 'Treat prompts as versioned product artifacts and detect regressions before release.',
    estimatedMinutes: 9,
    tags: ['prompts', 'testing', 'release'],
    prerequisites: ['ch05l01'],
  },
  intro: '## Your goal\n\nBy the end, you can explain why prompts need versions and outline a small regression test for a prompt change.\n\n## A prompt change is a behavior change\n\nA developer updates the help-center prompt to make answers shorter. Common billing questions look better, but the assistant now omits warnings from complicated return policies. Without a recorded version and repeatable tests, the regression may be hard to notice or reproduce.\n\nStore prompt text with an identifier, owner, change history, and model or configuration details. Evaluate candidate changes against the same examples and compare task quality, safety, and cost. Keep a known-good version available for rollback.',
  stepsTitle: 'Release a prompt safely',
  steps: [
    { label: 'Save the baseline', description: 'Record the current prompt, model settings, and evaluation results so the prior behavior can be reproduced.' },
    { label: 'Define the change', description: 'State the intended improvement and choose examples that exercise that behavior, including cases likely to regress.' },
    { label: 'Compare versions', description: 'Run both candidates on the same evaluation set; inspect quality, policy adherence, latency, and cost.' },
    { label: 'Stage and monitor', description: 'If the change passes review, release gradually where possible and keep a rollback path if production signals worsen.' },
  ],
  firstCheck: {
    prompt: 'Why save a known-good prompt version?',
    options: ['To reproduce behavior and roll back a harmful change', 'To keep output identical even when the model or settings change', 'To avoid recording the model and configuration used', 'To make future evaluation unnecessary'],
    correctIndex: 0,
    explanation: 'Version history makes changes traceable and enables a return to a previous behavior if a regression appears.',
  },
  continuation: '## Build a useful evaluation set\n\nInclude frequent requests, boundary cases, missing or conflicting evidence, and examples involving important policies. Define what counts as a good answer before looking at candidate outputs. Automated grading can help compare many examples, but calibrate it against human review and inspect failures rather than trusting one aggregate score.\n\nKeep evaluation examples separate from prompt demonstrations when possible, and protect any sensitive data used in testing. A/B tests can reveal user-impact differences, but only when exposure, outcome measures, and stop conditions are clearly defined.',
  secondCheck: {
    prompt: 'A prompt improves the average score but fails several high-impact policy cases. What should happen?',
    options: ['Investigate and address the failures before broad release', 'Ship because the aggregate score improved despite policy regressions', 'Remove the failing cases from the test set before release', 'Change acceptance criteria after observing the new results'],
    correctIndex: 0,
    explanation: 'Averages can conceal high-impact regressions. Review failures against product risk and acceptance criteria.',
  },
  hint: { summary: 'Review examples, not just scores', content: 'Keep a small set of outputs from both versions. Concrete examples help reviewers understand what changed and why a score moved.' },
  review: [
    { prompt: 'What information should be associated with a prompt release?', options: ['Prompt version, model settings, tests, and change rationale', 'Deployment date without the prompt or model version', 'A user credential for reproducing any request', 'No record once the prompt reaches production'], correctIndex: 0, explanation: 'Version and configuration details make a prompt behavior reproducible and auditable.' },
    { prompt: 'Why use a regression set?', options: ['To check that a change preserves important known behaviors', 'To cover every possible future user request', 'To replace monitoring after a prompt release', 'To compare model sizes without task examples'], correctIndex: 0, explanation: 'Regression cases protect previously important behavior while a prompt evolves.' },
    { prompt: 'What is a risk of relying only on an aggregate score?', options: ['High-impact failures can be hidden by good average results', 'The score identifies every individual failure automatically', 'The score verifies user access to source records', 'A passing average proves the prompt is safe'], correctIndex: 0, explanation: 'Review examples and slices as well as an overall score.' },
    { prompt: 'What does gradual release provide?', options: ['A way to observe impact and limit exposure before broad rollout', 'A guarantee that the release will produce no errors', 'A way to skip rollback after a regression appears', 'A substitute for evaluation before deployment'], correctIndex: 0, explanation: 'Staged rollout can limit impact and surface behavior changes before full deployment.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each prompt-release practice to the purpose the lesson gives it.',
    pairs: [
      { left: 'Known-good version', right: 'Kept ready so a harmful change can be rolled back' },
      { left: 'Evaluation set', right: 'Same examples run against both prompt candidates' },
      { left: 'Automated grading', right: 'Scores many outputs; calibrate it with human review' },
      { left: 'A/B tests', right: 'Need defined outcome measures and stop conditions' },
    ],
    explanation: 'A prompt change is a behavior change. A known-good version, a shared evaluation set, calibrated grading, and A/B tests with clear exposure, outcome measures, and stop conditions make regressions visible and reversible.',
  },
})
