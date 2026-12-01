import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch10l01',
    chapter: 10,
    lesson: 1,
    title: 'Estimation Fundamentals',
    subtitle: 'Build a transparent first estimate using units, explicit assumptions, and simple math.',
    estimatedMinutes: 10,
    tags: ['estimation', 'throughput', 'capacity'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can estimate average request rate and in-flight work, and explain why those numbers are not a complete capacity plan.\n\n## Estimate before choosing infrastructure\n\nSuppose a help-center assistant serves 100,000 questions per day. Divide by 86,400 seconds to estimate about 1.16 requests per second on average. If each request takes two seconds on average, Little’s Law gives about 2.3 requests in the system on average: concurrency ≈ throughput × time.\n\nThis is a starting point, not peak capacity. Traffic may arrive in bursts, requests can vary greatly in length, and model inference has its own queue and generation time. State assumptions and keep units visible so someone can adjust the estimate.',
  stepsTitle: 'Make an estimate easy to review',
  stepsFigure: 'capacity-estimate',
  steps: [
    { label: 'Define the boundary', description: 'Decide whether you are counting user requests, model calls, or all work across the system.' },
    { label: 'Write the assumptions', description: 'Use daily volume, seconds per day, average duration, and any peak factor you assume.' },
    { label: 'Calculate with units', description: 'Convert requests per day to requests per second, then multiply by average time for average in-flight requests.' },
    { label: 'Add uncertainty', description: 'Call out burstiness, long-tail requests, retries, and which measurements would refine the estimate.' },
  ],
  firstCheck: {
    prompt: 'What does Little’s Law estimate when given throughput and average time in the system?',
    options: ['Average in-flight work', 'Maximum achievable throughput at peak load', 'The model’s parameter count from its configuration', 'The slowest request’s guaranteed p99 latency'],
    correctIndex: 0,
    explanation: 'For a stable system and consistent boundaries, average work in the system is throughput multiplied by average time.',
  },
  continuation: '## Average is not peak\n\nAverages help compare scale, but they do not reveal burst capacity or tail latency. Apply a stated peak-to-average assumption for a first estimate, then use measured traffic to validate it. Make clear whether the peak factor applies to user requests or downstream model calls; one request can trigger multiple internal operations.\n\nFor inference, also estimate prompt and output token rates, concurrency, and the target latency. Capacity tests should use representative input lengths and request mix. Use the estimate to decide what to measure next, not to claim exact hardware requirements.',
  secondCheck: {
    prompt: 'Why is average request rate not enough to size a production system?',
    options: ['Bursts and variable request duration can create higher peak concurrency', 'Average request rate is the peak rate by definition', 'Daily averages already include every retry at peak', 'A request rate proves the model fits in accelerator memory'],
    correctIndex: 0,
    explanation: 'Production demand varies over time, and requests can hold resources for different durations.',
  },
  hint: { summary: 'Carry units through the math', content: 'Write requests/day ÷ seconds/day = requests/second. For average in-flight work, requests/second × seconds = requests.' },
  extraBlock: {
    type: 'estimation_calc',
    id: 'ch10l01-little-law-calc',
    title: 'Try Little’s Law',
    scenario: 'Assume a steady workload. Estimate average in-flight requests from request rate and average time in the system.',
    fields: [
      { id: 'requestRate', label: 'Request rate', unit: 'requests/second', defaultValue: 10 },
      { id: 'averageTime', label: 'Average time', unit: 'seconds', defaultValue: 2 },
    ],
    formulas: [
      { id: 'inFlight', label: 'Average in-flight requests', expression: 'requestRate * averageTime', unit: 'requests', expectedRange: { min: 18, max: 22 } },
    ],
    explanation: 'Little’s Law gives L = λW for a stable system with consistently defined boundaries. This estimates average in-flight work, not peak concurrency or tail latency.',
  },
  review: [
    { prompt: 'What is the average rate for 100,000 requests per day?', options: ['About 1.16 requests per second', 'About 11.6 requests per second', 'About 100 requests per second', 'About 1,160 requests per second'], correctIndex: 0, explanation: 'Divide 100,000 by 86,400 seconds per day to get approximately 1.16 requests per second.' },
    { prompt: 'What is Little’s Law in this context?', options: ['Average work = throughput × average time', 'Peak work = model size × token price', 'Latency = stored volume ÷ active users', 'Throughput = average time × retry count'], correctIndex: 0, explanation: 'The relationship estimates average work in a stable system when boundaries are consistent.' },
    { prompt: 'Does average in-flight work equal peak concurrency?', options: ['No; bursts and request variation can make peaks higher', 'Yes; the average rate represents every peak', 'Only when all requests use the same GPU', 'Only when requests generate no output tokens'], correctIndex: 0, explanation: 'Averages do not represent every peak or tail behavior.' },
    { prompt: 'Why state assumptions?', options: ['They make estimates clear and revisable', 'They make an estimate exact without measurements', 'They replace load tests on the target workload', 'They guarantee that planned capacity is sufficient'], correctIndex: 0, explanation: 'Transparent assumptions make an estimate discussable and testable.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each estimation step or term to what the lesson says about it.',
    pairs: [
      { left: 'Define the boundary', right: 'Decide whether to count user requests or model calls' },
      { left: 'Peak factor', right: 'Assumed multiplier from average load to burst load' },
      { left: 'Capacity tests', right: 'Use representative input lengths and request mix' },
      { left: 'Add uncertainty', right: 'Call out long-tail requests, retries, and burstiness' },
    ],
    explanation: 'A first estimate starts by fixing what it counts and states a peak factor instead of treating the average as the peak. Capacity tests need a representative request mix, and the estimate should name what could make real load higher.',
  },
})
