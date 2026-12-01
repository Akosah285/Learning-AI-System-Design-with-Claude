import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch06l03',
    chapter: 6,
    lesson: 3,
    title: 'Evaluation & Benchmarking',
    subtitle: 'Compare candidate models using task-specific tests and useful error analysis.',
    estimatedMinutes: 10,
    tags: ['evaluation', 'benchmarking', 'quality'],
    prerequisites: ['ch06l02'],
  },
  intro: '## Your goal\n\nBy the end, you can design a small evaluation loop that compares a candidate model against a baseline and explains what an aggregate score misses.\n\n## Start with a product decision\n\nThe support assistant must answer policy questions accurately and identify when evidence is missing. A generic benchmark may not measure those behaviors. Build a representative set of questions with expected outcomes, define a scoring rubric, and include difficult cases such as conflicting sources and ambiguous requests.\n\nRun the current system and candidate with the same data and settings. Compare task quality, safety, latency, and cost. A score is useful only when its relationship to the user need is clear.',
  stepsTitle: 'Run a model comparison',
  steps: [
    { label: 'Define success', description: 'Choose measurable criteria such as answer support, correct fallback, and source selection for the target task.' },
    { label: 'Build representative cases', description: 'Include typical requests, important slices, edge cases, and examples of known failures.' },
    { label: 'Compare consistently', description: 'Run baseline and candidate under matched conditions; use human review or calibrated automated grading.' },
    { label: 'Inspect failures', description: 'Read incorrect outputs, group error types, and decide whether the next change should address data, prompts, retrieval, or model behavior.' },
  ],
  firstCheck: {
    prompt: 'A candidate improves on a general benchmark but has not been tested on support policies. What is missing?',
    options: ['Evaluation on representative examples from the target task', 'A second general benchmark with a larger test set', 'A larger model without product-task measurements', 'A decision to defer user requirements until release'],
    correctIndex: 0,
    explanation: 'General benchmarks do not replace testing the behavior the product requires.',
  },
  continuation: '## Read beyond the average\n\nBreak results down by task type, source quality, and risk. A high overall score can hide failures on rare but consequential policies. Review disagreement between automated graders and human reviewers, and keep a stable set for regression checks. If an automated judge is used, validate it on examples scored by people and document its limitations.\n\nAn evaluation loop continues after launch. Monitor quality signals and user reports, investigate changes in data or traffic, and add important failures to the test set. Do not tune against the evaluation set indefinitely without reserving fresh examples for an independent check.',
  secondCheck: {
    prompt: 'Why inspect individual failures after comparing aggregate scores?',
    options: ['They reveal which user scenarios or stages still break', 'They prove a candidate is worse whenever any error remains', 'They replace a matched baseline for future comparisons', 'They make aggregate metrics unnecessary for evaluation'],
    correctIndex: 0,
    explanation: 'Error analysis turns a score into an actionable diagnosis and can expose high-risk slices.',
  },
  hint: { summary: 'Separate the score from the decision', content: 'Agree on acceptance criteria before comparing models. This reduces the temptation to redefine success after seeing the results.' },
  review: [
    { prompt: 'What makes an evaluation task-specific?', options: ['Its cases and criteria represent the product’s intended user behavior', 'Its score comes from a widely used public benchmark', 'Its cases avoid examples of actual user tasks', 'Its criteria focus on model size rather than outcomes'], correctIndex: 0, explanation: 'Evaluation should reflect what users need the system to do.' },
    { prompt: 'What is an evaluation baseline?', options: ['A current system measured under the same conditions as a candidate', 'The largest available model regardless of task', 'A training-loss target measured on training data', 'An unrecorded random prediction for comparison'], correctIndex: 0, explanation: 'A matched baseline makes candidate comparisons interpretable.' },
    { prompt: 'Why calibrate an automated grader?', options: ['To understand whether its judgments align with human assessment', 'To remove human review from every high-risk decision', 'To guarantee the grader has no systematic bias', 'To increase the number of requests an API accepts'], correctIndex: 0, explanation: 'Automated grading can be useful but should be checked against human judgments and known limitations.' },
    { prompt: 'What should happen to important production failures?', options: ['Investigate them and add representative cases to future evaluation', 'Ignore them when the overall average score is high', 'Delete all related records before understanding the issue', 'Use the failures as training examples without reviewing them'], correctIndex: 0, explanation: 'Failures provide evidence for improving tests and system behavior, subject to privacy controls.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each evaluation element to its role in a model comparison.',
    pairs: [
      { left: 'Scoring rubric', right: 'Defines how each answer is judged for the task' },
      { left: 'Acceptance criteria', right: 'Agreed before comparing so success is not redefined' },
      { left: 'Stable set', right: 'Kept for regression checks on later changes' },
      { left: 'Fresh examples', right: 'Reserved for an independent check after tuning' },
    ],
    explanation: 'A rubric and acceptance criteria fix how success is judged before results are seen. A stable set catches regressions, while fresh examples guard against tuning to the evaluation set.',
  },
})
