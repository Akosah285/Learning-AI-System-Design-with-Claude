import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch08l01',
    chapter: 8,
    lesson: 1,
    title: 'Image Generation Pipelines',
    subtitle: 'Trace an image request through validation, generation, storage, and delivery.',
    estimatedMinutes: 9,
    tags: ['image-generation', 'pipelines', 'serving'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can outline an image-generation request path and name the product constraints that affect its design.\n\n## A prompt becomes an image job\n\nA user requests an illustration for a help article. The application validates the prompt and account limits, checks applicable content policy, and submits a generation job. Image generation may take longer than a text completion and consume substantial accelerator resources, so many products handle it asynchronously: return a job ID, track status, and notify or poll when the result is ready.\n\nThe system must also decide how outputs are stored, who can view them, how long they persist, and how failures are retried. Model choice is only one part of the pipeline.',
  stepsTitle: 'Follow an image job',
  stepsFigure: 'image-job-lifecycle',
  steps: [
    { label: 'Validate and authorize', description: 'Check request size, account permissions, content policy, and quota before consuming generation capacity.' },
    { label: 'Queue the job', description: 'Create a job record and schedule work so a slow generation does not block unrelated application requests.' },
    { label: 'Generate and inspect', description: 'Run the model, capture status and errors, and apply any required output checks before publication.' },
    { label: 'Store and deliver', description: 'Save the result with access and retention metadata, then provide a controlled download or display path.' },
  ],
  firstCheck: {
    prompt: 'Why might an image-generation product use an asynchronous job?',
    options: ['Generation can take longer and use variable resources than a short request', 'All generations have predictable duration and memory use', 'Queueing work verifies the safety of every output', 'A job queue removes the need to report failed work'],
    correctIndex: 0,
    explanation: 'A job model supports longer or variable work without holding a synchronous request open indefinitely.',
  },
  continuation: '## Design for cost and safe delivery\n\nImage requests can vary by resolution, number of outputs, and editing steps. Put explicit limits on these inputs and report progress or failure clearly. Queue policies should prevent one tenant or long job from starving interactive work. Track generation time, queue delay, output size, and retry rate.\n\nApply privacy and retention choices to both prompts and generated files. Validate access when a user retrieves an output, and do not assume generated content is suitable for every use merely because it was produced successfully. Test representative prompts, invalid requests, timeouts, and output delivery permissions.',
  secondCheck: {
    prompt: 'To keep one tenant from retrieving another tenant’s generated image, what must the download request verify?',
    options: ['Whether the requester is authorized to access that output', 'Whether the returned file uses an allowed image format', 'Whether the original prompt passed input validation', 'Whether another tenant requested a similar image'],
    correctIndex: 0,
    explanation: 'Stored outputs need access checks at retrieval time, just like other user data.',
  },
  hint: { summary: 'Treat generation as a job lifecycle', content: 'Model the states—accepted, queued, running, complete, failed, and expired—so users and operators can understand what happened.' },
  review: [
    { prompt: 'Why queue image-generation work?', options: ['To manage variable-duration, resource-intensive jobs', 'To verify every generated image before delivery', 'To avoid exposing job progress or status', 'To process work without enforcing user quotas'], correctIndex: 0, explanation: 'A queue helps control work admission and status for variable generation tasks.' },
    { prompt: 'Which combination most directly changes per-job image-generation compute?', options: ['Resolution, output count, and generation steps', 'Resolution, output count, and result-retention period', 'Output count, queue wait time, and download expiry', 'Generation steps, access permissions, and stored-file retention'], correctIndex: 0, explanation: 'Output resolution, number of results, and generation steps affect compute demand; bound them and measure the workload.' },
    { prompt: 'What should be limited at request time?', options: ['Prompt size, output size, and quota', 'Only jobs that have already succeeded', 'Access checks for generated files', 'Reporting when generation fails'], correctIndex: 0, explanation: 'Input and quota limits help protect capacity and cost.' },
    { prompt: 'What must the delivery path enforce?', options: ['Authorization and any applicable retention rules', 'The model’s confidence in its own output', 'Public access for every completed job', 'Concealment of failed jobs from the requester'], correctIndex: 0, explanation: 'Generated files remain data assets and require access and lifecycle controls.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each stage of an image job to what happens during it.',
    pairs: [
      { left: 'Validate and authorize', right: 'Check permissions, policy, and quota before using capacity' },
      { left: 'Queue the job', right: 'Create a job record so slow work does not block others' },
      { left: 'Generate and inspect', right: 'Run the model and apply output checks before publishing' },
      { left: 'Store and deliver', right: 'Save with access and retention data, then serve it' },
    ],
    explanation: 'Image generation is a job lifecycle, not a single call. Checks before capacity is used, a queued job record, output inspection, and controlled delivery each protect cost, users, or data.',
  },
})
