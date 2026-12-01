import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch04l02',
    chapter: 4,
    lesson: 2,
    title: 'Inference Optimization',
    subtitle: 'Reduce serving cost or latency by locating the bottleneck before changing the model.',
    estimatedMinutes: 9,
    tags: ['inference', 'latency', 'optimization'],
    prerequisites: ['ch04l01'],
  },
  intro: '## Your goal\n\nBy the end, you can identify a likely inference bottleneck and choose an optimization that targets it without assuming every technique improves every workload.\n\n## Diagnose before tuning\n\nA support assistant feels slow. The delay could come from a long prompt, queueing, model prefill, token-by-token decode, network time, or a downstream tool. Measure each stage and compare against a target before changing parameters. Otherwise, a faster model kernel may not matter if the request spends most of its time waiting elsewhere.\n\nCommon techniques include reducing unnecessary context, selecting a smaller model, quantization, optimized kernels, and streaming. Each trades among quality, memory, latency, throughput, or implementation effort. Validate the output quality after every change.',
  stepsTitle: 'Find the limiting stage',
  steps: [
    { label: 'Set a latency goal', description: 'Define a user-facing target and clarify whether it applies to first token, complete response, or a percentile.' },
    { label: 'Trace one request', description: 'Measure prompt assembly, queue wait, prefill, decode, network, and any tool calls separately.' },
    { label: 'Select one lever', description: 'If prompts are too long, trim or retrieve less context; if generation dominates, test output limits, model choice, or serving optimizations.' },
    { label: 'Check the trade-off', description: 'Re-run quality and load tests. Keep the change only if it improves the target workload without unacceptable quality or reliability loss.' },
  ],
  firstCheck: {
    prompt: 'The model kernel is fast, but users wait mostly on a slow external tool. What should you optimize first?',
    options: ['The measured tool path or its integration', 'The model kernel before checking tool timing', 'The prompt template before tracing request stages', 'Replica count before measuring concurrent load'],
    correctIndex: 0,
    explanation: 'Optimize the stage that accounts for the observed delay. Model changes may not help a tool-bound request.',
  },
  continuation: '## Common levers, different costs\n\nQuantization can reduce weight memory and may improve throughput, but the effect on quality and speed depends on model, hardware, and implementation. Batching can improve accelerator utilization while increasing queueing delay for an individual request. Speculative decoding and optimized kernels can help particular workloads but require careful measurement.\n\nStart with the least disruptive change that targets the bottleneck. Use a fixed evaluation set to watch for quality regressions, and test at realistic concurrency. Record both median and tail latency: a lower average can still leave some users waiting too long.',
  secondCheck: {
    prompt: 'Why can larger batches worsen the latency of an individual request?',
    options: ['A request may wait longer for work to be grouped', 'A larger batch always reduces request wait time', 'Batching changes the model weights at inference', 'Grouped requests no longer generate tokens'],
    correctIndex: 0,
    explanation: 'Batching can improve throughput but may add waiting before a request is processed.',
  },
  hint: { summary: 'Change one variable at a time', content: 'Keep the model, prompt set, and load profile fixed while comparing an optimization. This makes regressions and gains easier to attribute.' },
  review: [
    { prompt: 'What is the first step in inference optimization?', options: ['Measure the request path and locate the bottleneck', 'Add accelerator capacity before measuring demand', 'Change the model based on one unexplained complaint', 'Remove quality checks to reduce request time'], correctIndex: 0, explanation: 'Measurement reveals whether the limiting factor is generation, queueing, networking, or another stage.' },
    { prompt: 'What is a possible quantization trade-off?', options: ['Lower memory use with workload-dependent quality and speed effects', 'Lower memory use with no quality change on any task', 'More training examples become available at inference', 'Application permissions are enforced by the model'], correctIndex: 0, explanation: 'Quantization changes numerical representation and must be evaluated for both resource and quality effects.' },
    { prompt: 'What does batching commonly improve?', options: ['Throughput or accelerator utilization, depending on workload', 'Answer correctness without any quality evaluation', 'Privacy enforcement for grouped user requests', 'Freshness of retrieved source documents'], correctIndex: 0, explanation: 'Batching can increase hardware utilization, but its effect on per-request latency should be measured.' },
    { prompt: 'Why test tail latency?', options: ['Averages can hide slow experiences for a subset of requests', 'Tail latency always matches the median request time', 'It measures model quality on training examples', 'It makes error tracking unnecessary'], correctIndex: 0, explanation: 'Percentile measurements show whether slower requests meet the service target.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each source of delay to the lever the lesson suggests when it dominates.',
    pairs: [
      { left: 'Long prompt', right: 'Trim it or retrieve less context' },
      { left: 'Token-by-token decode', right: 'Test output limits or a different model' },
      { left: 'Downstream tool', right: 'Improve that integration, not the model kernel' },
    ],
    explanation: 'The lesson says to measure each stage first and pull the lever that targets the stage causing the delay. A faster model kernel does not help a request that spends most of its time waiting on a tool.',
  },
})
