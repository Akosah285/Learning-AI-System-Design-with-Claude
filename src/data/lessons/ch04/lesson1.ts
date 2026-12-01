import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch04l01',
    chapter: 4,
    lesson: 1,
    title: 'Model Serving Basics',
    subtitle: 'Choose a serving approach by balancing control, operations, and workload needs.',
    estimatedMinutes: 9,
    tags: ['serving', 'deployment', 'infrastructure'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can explain what happens between an application request and a model response, and compare hosted inference with self-managed serving.\n\n## Follow one support request\n\nA help-center assistant sends a prompt to an inference service and waits for generated tokens. Before choosing infrastructure, identify the model, request volume, input and output lengths, latency target, privacy constraints, and operating team. These shape whether a managed API or a self-hosted model is a reasonable starting point.\n\nA hosted service can reduce infrastructure work, while self-hosting can offer more control over deployment, data path, and runtime settings. Neither is automatically cheaper or more reliable. Compare the full workload and operational responsibilities.',
  stepsTitle: 'Trace a serving request',
  steps: [
    { label: 'Accept the request', description: 'The application authenticates the caller, validates the request, and applies a timeout or request-size limit.' },
    { label: 'Choose an endpoint', description: 'Route to a hosted API or an internal model service according to privacy, quality, availability, and cost requirements.' },
    { label: 'Run inference', description: 'The server tokenizes input, schedules model work, and generates output. Track queue time and generation time separately.' },
    { label: 'Return safely', description: 'Stream or return the response, record operational metrics, and handle timeouts or provider errors without losing user context.' },
  ],
  firstCheck: {
    prompt: 'What should guide the first choice between a hosted API and self-hosting?',
    options: ['Workload requirements and operational constraints', 'Self-hosting is cheaper at any request volume', 'A hosted API removes every privacy concern', 'Choose by benchmark score without workload details'],
    correctIndex: 0,
    explanation: 'The choice depends on the workload, privacy and control needs, cost structure, and the team’s ability to operate the service.',
  },
  continuation: '## Size the service around the workload\n\nInference has variable input and output lengths, and generated tokens take time to produce. A useful baseline records requests per second, prompt and completion tokens, time to first token, inter-token latency, and errors. Test the chosen model under representative traffic instead of relying on a vendor comparison or a single peak-throughput number.\n\nFor self-hosting, include deployment, scaling, upgrades, capacity planning, and on-call ownership in the cost. For a hosted endpoint, check current limits, data handling terms, regional availability, and failure behavior before production use.',
  secondCheck: {
    prompt: 'Which measure helps distinguish initial response delay from generation speed?',
    options: ['Time to first token and inter-token latency', 'End-to-end duration and output length only', 'Average latency without queue time', 'Training throughput and loss'],
    correctIndex: 0,
    explanation: 'Time to first token measures initial delay; inter-token latency helps describe the pace of streamed generation.',
  },
  hint: { summary: 'Measure the whole request', content: 'Separate application overhead, queueing, time to first token, and token generation. A single end-to-end average can hide where users wait.' },
  review: [
    { prompt: 'What does an inference service do?', options: ['Runs a trained model to produce a response for a request', 'Trains or updates the model as each request arrives', 'Returns a cached answer without running model inference', 'Authorizes the caller and selects permitted data'], correctIndex: 0, explanation: 'Inference is the use of a trained model to produce outputs for incoming requests.' },
    { prompt: 'When is self-hosting a reasonable option?', options: ['When control needs and operating capability justify the added responsibility', 'When the team wants control, even without staff to operate the service', 'When the workload has not been measured or bounded', 'When latency and privacy needs do not affect deployment'], correctIndex: 0, explanation: 'Self-hosting offers control but also makes the team responsible for operating the service.' },
    { prompt: 'Why measure prompt and output lengths?', options: ['They affect compute, memory, and request time', 'They determine which users may access the service', 'They replace capacity tests under realistic traffic', 'They make requests use the same amount of compute'], correctIndex: 0, explanation: 'Input and generated token counts influence inference resource use and latency.' },
    { prompt: 'What is a useful serving baseline?', options: ['Latency, throughput, token use, and error behavior under representative traffic', 'Model size and benchmark score without serving measurements', 'One successful request at a quiet time of day', 'Training accuracy measured without production traffic'], correctIndex: 0, explanation: 'A workload-aware baseline supports realistic capacity and user-experience decisions.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each stage of a serving request to what happens during it.',
    pairs: [
      { left: 'Accept the request', right: 'Authenticate the caller and apply size or time limits' },
      { left: 'Choose an endpoint', right: 'Route to a hosted API or an internal model service' },
      { left: 'Run inference', right: 'Tokenize input, schedule model work, generate output' },
      { left: 'Return safely', right: 'Stream the response, record metrics, handle errors' },
    ],
    explanation: 'These four stages sit between an application request and a model response. Tracking them separately shows where users wait and where failures need handling.',
  },
})
