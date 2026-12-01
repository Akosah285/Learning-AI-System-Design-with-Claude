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
    options: ['Retrieve the current policy and supply it as evidence', 'Fine-tune on old examples that omit the new policy', 'Raise temperature to make stored facts more current', 'Remove source checks so the model can answer freely'],
    correctIndex: 0,
    explanation: 'Retrieval is a better fit for providing current external facts than relying on model weights or prompt wording.',
  },
  continuation: '## Fine-tuning is a means, not a milestone\n\nSupervised fine-tuning teaches a model from examples of desired inputs and outputs. Parameter-efficient methods such as LoRA train smaller update matrices; QLoRA also uses a quantized frozen base. These approaches can reduce resource requirements, but the actual quality and savings depend on data, model, hardware, and training setup.\n\nKeep training examples representative and separate evaluation data from training data. Compare the tuned model with the untuned baseline, and include failure cases that matter to users. If a prompt-only or retrieval-based design meets the requirement, it may be simpler to maintain.',
  secondCheck: {
    prompt: 'What is a good reason to consider fine-tuning?',
    options: ['A persistent behavior gap with representative training and evaluation data', 'The product needs new facts that change every day', 'Success criteria are still undefined for the behavior', 'One example scores slightly below an arbitrary target'],
    correctIndex: 0,
    explanation: 'Tuning may help a repeatable behavior gap, but it requires suitable data and evaluation.',
  },
  hint: { summary: 'Keep a baseline', content: 'Before tuning, save baseline outputs and scores on the same evaluation set. That makes any improvement or regression visible.' },
  review: [
    { prompt: 'When is retrieval often useful?', options: ['When answers need current or private external information', 'When the only goal is to change response tone', 'When no relevant source information is available', 'When application-side authorization is not implemented'], correctIndex: 0, explanation: 'Retrieval supplies external evidence at request time, subject to access control and freshness.' },
    { prompt: 'What does supervised fine-tuning use?', options: ['Examples of inputs paired with desired outputs', 'Preference scores without target responses', 'A vector index of unlabeled source documents', 'Production latency measurements as training targets'], correctIndex: 0, explanation: 'Supervised fine-tuning trains on example input-output behavior.' },
    { prompt: 'What is a useful baseline for a tuning experiment?', options: ['The untuned model evaluated on the same held-out task set', 'The tuned model measured on its training examples', 'A different task measured with a different metric', 'A published score without a comparable evaluation'], correctIndex: 0, explanation: 'The baseline enables a fair comparison on the task the team wants to improve.' },
    { prompt: 'What does LoRA change during adaptation?', options: ['It trains low-rank updates while base weights stay frozen', 'It changes all base weights using a full fine-tuning run', 'It replaces evaluation with a smaller training set', 'It inserts changing external facts into model weights automatically'], correctIndex: 0, explanation: 'LoRA is a parameter-efficient adaptation method; results depend on setup and task.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'Fill the blank with the lesson\'s term: ____ methods such as LoRA train smaller update matrices, which can reduce resource requirements.',
    acceptedAnswers: ['parameter-efficient', 'parameter-efficient methods', 'parameter-efficient fine-tuning', 'PEFT'],
    explanation: 'Parameter-efficient methods such as LoRA train small update matrices instead of every weight, which can lower resource needs. They still require good data, evaluation, and a plan for serving the adapted model.',
  },
})
