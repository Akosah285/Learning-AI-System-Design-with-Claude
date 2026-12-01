import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch06l02',
    chapter: 6,
    lesson: 2,
    title: 'Training Data Pipelines',
    subtitle: 'Build a traceable dataset path that protects quality, privacy, and evaluation integrity.',
    estimatedMinutes: 9,
    tags: ['data', 'training', 'pipelines'],
    prerequisites: ['ch06l01'],
  },
  intro: '## Your goal\n\nBy the end, you can outline a training-data pipeline and identify checks that prevent contamination, privacy mistakes, and untraceable examples.\n\n## From examples to a dataset\n\nA tuning project starts with examples of the desired behavior. Before training, verify that each example is relevant, well-formed, permitted for the intended use, and representative of real requests. Duplicate or near-duplicate examples can distort results. Sensitive fields should be minimized or handled according to the product’s data policy.\n\nA reliable pipeline records where examples came from, which transformations were applied, and which dataset version trained a model. Keep evaluation examples separate so a model is not tested on examples it has already seen.',
  stepsTitle: 'Prepare a traceable dataset',
  steps: [
    { label: 'Define the data contract', description: 'Specify required fields, formats, task scope, permissions, and quality expectations before collecting examples.' },
    { label: 'Validate and filter', description: 'Check schema, remove invalid or duplicate records, review sensitive content, and route uncertain examples for human review.' },
    { label: 'Split by source or time', description: 'Create training and evaluation sets that avoid leakage from repeated or related examples where feasible.' },
    { label: 'Version the output', description: 'Record source, transformation, reviewer, and dataset version so a run can be reproduced and traced.' },
  ],
  firstCheck: {
    prompt: 'Why keep evaluation examples separate from training examples?',
    options: ['To measure behavior on data the model was not trained on', 'To keep the evaluation examples out of the training pipeline only', 'To ensure the model never makes an incorrect prediction', 'To avoid documenting which sources supplied training data'],
    correctIndex: 0,
    explanation: 'Held-out examples provide a more informative check of generalization than examples used to train.',
  },
  continuation: '## Preserve provenance and privacy\n\nData quality is not only formatting. Review whether examples reflect the desired product behavior and whether labels are consistent. Track corrections and exclusions so a dataset can be improved without silently changing its meaning. Protect source data, limit access, and apply retention rules appropriate to the product.\n\nWatch for leakage: duplicated examples or close variants across training and evaluation can make results look stronger than real-world performance. A dataset pipeline should make it possible to inspect samples, understand transformations, and connect a deployed model to its training data version.',
  secondCheck: {
    prompt: 'What is a likely consequence of near-duplicate examples crossing the train/evaluation split?',
    options: ['Evaluation may overstate performance on genuinely unseen data', 'The split proves the training data is private', 'The model becomes deterministic on unrelated inputs', 'Production monitoring is no longer needed'],
    correctIndex: 0,
    explanation: 'Related examples can leak information across splits and make the evaluation less representative.',
  },
  hint: { summary: 'Keep provenance with each dataset version', content: 'A run should be traceable to its source data and transformations. This supports reproducibility, debugging, and data-governance review.' },
  review: [
    { prompt: 'What belongs in a data contract?', options: ['Expected fields, format, task scope, and quality rules', 'A schema without task or validation requirements', 'A rule to silently discard malformed examples', 'A guarantee that all incoming data is unbiased'], correctIndex: 0, explanation: 'A data contract makes expected examples explicit so the pipeline can validate them.' },
    { prompt: 'Why track dataset provenance?', options: ['To reproduce training and understand where examples came from', 'To prove every example is safe without reviewing it', 'To avoid documenting data transformations', 'To make examples longer during preprocessing'], correctIndex: 0, explanation: 'Provenance connects training outcomes to source data and transformations.' },
    { prompt: 'What can duplicates across train and evaluation cause?', options: ['An overly optimistic evaluation estimate', 'A reliable guarantee of better generalization', 'Automatic compliance with privacy requirements', 'Lower storage use without any evaluation trade-off'], correctIndex: 0, explanation: 'Leakage can make an evaluation set less independent of training.' },
    { prompt: 'How should sensitive data be handled?', options: ['Minimize it and apply approved access and retention controls', 'Include every available field in each training example', 'Copy raw sensitive text into logs for convenience', 'Reuse it across training runs without access review'], correctIndex: 0, explanation: 'Data minimization and controlled handling reduce unnecessary exposure.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'Duplicated examples or close variants that cross the training and evaluation split can make results look stronger than real-world performance. What is this problem called?',
    acceptedAnswers: ['leakage', 'data leakage', 'train-test leakage', 'contamination', 'data contamination'],
    explanation: 'When related examples appear on both sides of the split, the evaluation is no longer independent of training. Splitting by source or time and removing duplicates reduces the risk.',
  },
})
