import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch09l02',
    chapter: 9,
    lesson: 2,
    title: 'Cost Optimization',
    subtitle: 'Reduce avoidable spend while protecting quality, latency, and reliability.',
    estimatedMinutes: 9,
    tags: ['cost', 'optimization', 'tokens'],
    prerequisites: ['ch09l01'],
  },
  intro: '## Your goal\n\nBy the end, you can break down major GenAI cost drivers and select an optimization that preserves the user outcome.\n\n## Find what drives the bill\n\nA help assistant’s costs may include model input and output tokens, embeddings, retrieval infrastructure, storage, tool calls, retries, and idle capacity. Provider prices and billing rules change, so use current rate cards for a real estimate. First identify what is counted and which traffic patterns dominate spend.\n\nA simple starting point is requests multiplied by average input and output tokens and their respective prices. Then add other measured costs and account for retries or cached work. The equation is only as good as its units and assumptions.',
  stepsTitle: 'Investigate a cost increase',
  steps: [
    { label: 'Attribute usage', description: 'Break spend down by feature, model, input tokens, output tokens, retries, and supporting infrastructure.' },
    { label: 'Find avoidable work', description: 'Look for repeated prompts, oversized context, unbounded output, redundant tool calls, or requests routed to an unnecessarily costly model.' },
    { label: 'Choose a targeted change', description: 'Test caching, context reduction, output caps, model routing, or batching where it fits the measured cause.' },
    { label: 'Recheck user outcomes', description: 'Compare quality, latency, and failure rates alongside cost before broadening the change.' },
  ],
  firstCheck: {
    prompt: 'A large share of spend comes from long retrieved contexts. What is a targeted first experiment?',
    options: ['Reduce irrelevant context while measuring answer quality', 'Lower every model’s quality settings without testing', 'Disable cost attribution', 'Send even more documents'],
    correctIndex: 0,
    explanation: 'Context reduction targets the measured input-token driver, but quality must be checked to ensure useful evidence remains.',
  },
  continuation: '## Optimize the complete system\n\nA cheaper model may work for routine requests while a stronger model handles complex cases, but routing errors can harm quality. Caching can reduce repeated work when responses are safe to reuse. Better retrieval can reduce unnecessary context; output limits can prevent runaway generations. Batching or self-hosting may help at some workloads but can introduce latency or operational costs.\n\nSet a cost budget per user task or feature and watch it over time. Do not optimize the provider bill in isolation: include engineering and infrastructure effort, latency, support load, and the cost of incorrect answers.',
  secondCheck: {
    prompt: 'A smaller model cuts cost but increases unsupported answers. What should the team do?',
    options: ['Reassess the trade-off and use a safer model or routing strategy for affected cases', 'Keep it because cost is the only goal', 'Remove the quality evaluation', 'Increase output length for every request'],
    correctIndex: 0,
    explanation: 'Cost optimization must preserve the product’s quality and safety requirements.',
  },
  hint: { summary: 'Optimize the dominant measured driver', content: 'Attribute cost before changing architecture. A small reduction in the largest repeated cost can matter more than a sophisticated optimization elsewhere.' },
  review: [
    { prompt: 'What should a cost estimate include?', options: ['Token use and price plus relevant retrieval, storage, tools, retries, and infrastructure', 'Model input price only in all cases', 'A model’s benchmark score', 'A single user request regardless of volume'], correctIndex: 0, explanation: 'A complete estimate includes all meaningful costs and uses current pricing and units.' },
    { prompt: 'Why measure cost by feature or task?', options: ['It identifies which workload drives spend and where changes may help', 'It guarantees lower latency', 'It eliminates provider price changes', 'It replaces usage limits'], correctIndex: 0, explanation: 'Attribution makes optimization targeted rather than speculative.' },
    { prompt: 'When is a smaller model a good optimization?', options: ['When it meets the task quality and operational requirements at lower cost', 'Whenever it has fewer parameters', 'When no evaluation is available', 'When the task requires the highest possible quality regardless of cost'], correctIndex: 0, explanation: 'Model size alone does not determine whether it is fit for a task; evaluate the trade-off.' },
    { prompt: 'What should be monitored after a cost change?', options: ['Quality, latency, errors, and cost together', 'Only token price', 'Only model size', 'Nothing if spend fell'], correctIndex: 0, explanation: 'A cost improvement is useful only if user and reliability outcomes remain acceptable.' },
  ],
})
