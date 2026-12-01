import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch04l03',
    chapter: 4,
    lesson: 3,
    title: 'GPU Scheduling & Batching',
    subtitle: 'Understand how request scheduling affects accelerator utilization and user latency.',
    estimatedMinutes: 9,
    tags: ['GPU', 'batching', 'scheduling'],
    prerequisites: ['ch04l02'],
  },
  intro: '## Your goal\n\nBy the end, you can explain why LLM servers batch requests and identify the trade-off between efficient GPU use and waiting time.\n\n## Why schedule generation?\n\nA GPU can process multiple sequences together, but live requests arrive at different times and have different prompt and output lengths. A fixed batch may wait for every sequence to finish before admitting new work. Continuous batching can add and remove sequences between generation iterations, improving utilization for some traffic patterns.\n\nScheduling still needs limits. Long prompts consume memory and prefill work; long generations hold resources over time. If the server accepts more work than it can serve, queues grow and users see increased delay. Measure the workload instead of optimizing utilization as an end in itself.',
  stepsTitle: 'Follow requests through a batch',
  stepsFigure: 'continuous-batching',
  steps: [
    { label: 'Receive mixed traffic', description: 'Requests arrive with different input lengths, output caps, priorities, and cancellation behavior.' },
    { label: 'Admit work', description: 'The scheduler checks available memory and capacity, then decides which requests can start or join active work.' },
    { label: 'Generate iteratively', description: 'The server advances active sequences and can make room for newly arrived requests between iterations.' },
    { label: 'Protect service goals', description: 'Apply queue bounds, timeouts, and fair scheduling so throughput gains do not create unbounded user waits.' },
  ],
  firstCheck: {
    prompt: 'What is the main idea behind continuous batching for autoregressive generation?',
    options: ['Adjust active requests between generation iterations', 'Wait for every request in a fixed batch to finish', 'Combine unrelated user data into one prompt', 'Increase model parameters during serving'],
    correctIndex: 0,
    explanation: 'Continuous batching can change batch membership as sequences progress, rather than holding a static batch until all requests end.',
  },
  continuation: '## Track utilization with user experience\n\nUseful signals include GPU memory use, active sequences, queue depth, tokens per second, time to first token, and inter-token latency. A high utilization percentage is not success if it causes timeouts or violates latency objectives. Conversely, low utilization during quiet periods may be an acceptable cost of responsive service.\n\nSet admission and queue policies around product priority and workload. Separate interactive traffic from long-running jobs if their latency needs differ. Test bursts and cancellations, and observe behavior under the same model, hardware, and token-length distribution expected in production.',
  secondCheck: {
    prompt: 'A batching change increases throughput but pushes p95 time-to-first-token beyond the target. What should you do?',
    options: ['Tune or roll back the change to restore the service objective', 'Keep it because throughput is the only metric', 'Remove the latency objective', 'Increase queue depth without testing'],
    correctIndex: 0,
    explanation: 'Throughput is one metric among service goals. The system must meet the agreed latency and reliability requirements too.',
  },
  hint: { summary: 'Bound the queue', content: 'More queued requests do not create more GPU capacity. Define admission, timeout, and overload behavior before traffic saturates the server.' },
  review: [
    { prompt: 'Why use batching in model serving?', options: ['To improve hardware utilization by processing multiple requests together', 'To guarantee every request has identical latency', 'To avoid measuring token lengths', 'To enforce user authorization'], correctIndex: 0, explanation: 'Batching can increase hardware utilization, with a potential latency trade-off.' },
    { prompt: 'What can continuous batching change?', options: ['Which sequences are active between generation iterations', 'The model’s training dataset per request', 'The user’s access permissions', 'The tokenization vocabulary after deployment'], correctIndex: 0, explanation: 'The server can admit and retire sequences as generation progresses.' },
    { prompt: 'What is a warning sign of overload?', options: ['Growing queue depth and rising tail latency', 'Stable latency with no queue', 'A model evaluation score', 'A fixed number of documents'], correctIndex: 0, explanation: 'Growing queues and tail latency can indicate demand exceeds service capacity.' },
    { prompt: 'How should a team evaluate a scheduler change?', options: ['Measure throughput, latency, resource use, and failures under representative traffic', 'Measure GPU utilization only', 'Test one request at a time', 'Assume published results match its workload'], correctIndex: 0, explanation: 'Scheduler behavior depends on request lengths, concurrency, hardware, and service objectives.' },
  ],
})
