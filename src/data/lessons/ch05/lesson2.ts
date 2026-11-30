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
    options: ['To reproduce behavior and roll back a harmful change', 'To guarantee all model outputs are identical', 'To avoid tracking which model was used', 'To remove the need for a test set'],
    correctIndex: 0,
    explanation: 'Version history makes changes traceable and enables a return to a previous behavior if a regression appears.',
  },
  continuation: '## Build a useful evaluation set\n\nInclude frequent requests, boundary cases, missing or conflicting evidence, and examples involving important policies. Define what counts as a good answer before looking at candidate outputs. Automated grading can help compare many examples, but calibrate it against human review and inspect failures rather than trusting one aggregate score.\n\nKeep evaluation examples separate from prompt demonstrations when possible, and protect any sensitive data used in testing. A/B tests can reveal user-impact differences, but only when exposure, outcome measures, and stop conditions are clearly defined.',
  secondCheck: {
    prompt: 'A prompt improves the average score but fails several high-impact policy cases. What should happen?',
    options: ['Investigate and address the failures before broad release', 'Ship because the average improved', 'Delete the failing examples', 'Use a different metric after release'],
    correctIndex: 0,
    explanation: 'Averages can conceal high-impact regressions. Review failures against product risk and acceptance criteria.',
  },
  hint: { summary: 'Review examples, not just scores', content: 'Keep a small set of outputs from both versions. Concrete examples help reviewers understand what changed and why a score moved.' },
  review: [
    { prompt: 'What information should be associated with a prompt release?', options: ['Prompt version, model/configuration, tests, and change rationale', 'Only the date of the deployment', 'A secret user token', 'No record after launch'], correctIndex: 0, explanation: 'Version and configuration details make a prompt behavior reproducible and auditable.' },
    { prompt: 'Why use a regression set?', options: ['To check that a change does not break known important behaviors', 'To guarantee every future query is covered', 'To replace production monitoring', 'To increase model size'], correctIndex: 0, explanation: 'Regression cases protect previously important behavior while a prompt evolves.' },
    { prompt: 'What is a risk of relying only on an aggregate score?', options: ['High-impact failures can be hidden by good average results', 'It always catches every failure', 'It measures source permissions', 'It guarantees the prompt is safe'], correctIndex: 0, explanation: 'Review examples and slices as well as an overall score.' },
    { prompt: 'What does gradual release provide?', options: ['A way to observe impact and limit exposure before broad rollout', 'A guarantee of zero errors', 'A replacement for rollback', 'A substitute for evaluation'], correctIndex: 0, explanation: 'Staged rollout can limit impact and surface behavior changes before full deployment.' },
  ],
})
