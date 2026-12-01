import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch06l01',
    chapter: 6,
    lesson: 1,
    title: 'Fine-Tuning vs Prompting',
    subtitle: 'Choose adaptation methods based on a measured gap, not a preference for training.',
    estimatedMinutes: 9,
    tags: ['fine-tuning', 'prompting', 'model-adaptation'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can decide when to try prompt changes, retrieval, or fine-tuning, and explain what evidence should support that decision.\n\n## Start with the failure\n\nA support assistant gives inconsistent answers in the required format. First determine whether the instructions are unclear, the relevant policy is missing, or the base model struggles with a repeated behavior. Prompt improvements can address task framing. Retrieval can supply current facts. Fine-tuning may help when a stable pattern or specialized behavior is not reliably learned through simpler methods.\n\nFine-tuning adds training work and a need for representative examples, held-out evaluation, deployment management, and ongoing monitoring. It does not automatically add current knowledge or make outputs safe. Compare each approach against a baseline on the same task set.',
  stepsTitle: 'Choose an adaptation path',
  stepsFigure: 'adaptation-path',
  steps: [
    { label: 'Describe the gap', description: 'Collect examples of the failure and separate missing knowledge, instruction ambiguity, format inconsistency, and model capability.' },
    { label: 'Try the simplest fit', description: 'Improve instructions for task clarity; add retrieval when current or private facts need to be supplied at request time.' },
    { label: 'Test fine-tuning fit', description: 'Consider tuning for repeated behavior or format gaps when you have suitable examples and can support a training lifecycle.' },
    { label: 'Compare against baseline', description: 'Use held-out examples to compare quality, safety, latency, and cost before adopting the added complexity.' },
  ],
  firstCheck: {
    prompt: 'The answer is wrong because the latest refund policy is missing from the prompt. What should you try first?',
    options: ['Retrieve the current policy and supply it as evidence', 'Fine-tune on stale examples', 'Increase the model temperature', 'Remove citations'],
    correctIndex: 0,
    explanation: 'Retrieval is a better fit for providing current external facts than relying on model weights or prompt wording.',
  },
  continuation: '## Fine-tuning is a means, not a milestone\n\nSupervised fine-tuning teaches a model from examples of desired inputs and outputs. Parameter-efficient methods such as LoRA train smaller update matrices; QLoRA also uses a quantized frozen base. These approaches can reduce resource requirements, but the actual quality and savings depend on data, model, hardware, and training setup.\n\nKeep training examples representative and separate evaluation data from training data. Compare the tuned model with the untuned baseline, and include failure cases that matter to users. If a prompt-only or retrieval-based design meets the requirement, it may be simpler to maintain.',
  secondCheck: {
    prompt: 'What is a good reason to consider fine-tuning?',
    options: ['A stable behavior gap persists and representative training and evaluation data are available', 'The product needs facts that change daily', 'The team has not defined success criteria', 'A model score is slightly lower on one example'],
    correctIndex: 0,
    explanation: 'Tuning may help a repeatable behavior gap, but it requires suitable data and evaluation.',
  },
  hint: { summary: 'Keep a baseline', content: 'Before tuning, save baseline outputs and scores on the same evaluation set. That makes any improvement or regression visible.' },
  review: [
    { prompt: 'When is retrieval often useful?', options: ['When answers need current or private external information', 'When every output needs a new style only', 'When no source documents exist', 'As a replacement for authorization'], correctIndex: 0, explanation: 'Retrieval supplies external evidence at request time, subject to access control and freshness.' },
    { prompt: 'What does supervised fine-tuning use?', options: ['Examples of inputs paired with desired outputs', 'Only production latency metrics', 'A vector index without examples', 'A prompt with no model'], correctIndex: 0, explanation: 'Supervised fine-tuning trains on example input-output behavior.' },
    { prompt: 'What is a useful baseline for a tuning experiment?', options: ['The untuned model evaluated on the same held-out task set', 'A single training example', 'A different task and metric', 'No comparison'], correctIndex: 0, explanation: 'The baseline enables a fair comparison on the task the team wants to improve.' },
    { prompt: 'What does LoRA change during adaptation?', options: ['It trains low-rank update matrices while base weights are frozen', 'It guarantees no quality change', 'It replaces the evaluation set', 'It adds current facts automatically'], correctIndex: 0, explanation: 'LoRA is a parameter-efficient adaptation method; results depend on setup and task.' },
  ],
})
