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
    options: ['Generation can take longer and use variable resources than a short request', 'Images never need storage', 'A queue guarantees content safety', 'It removes the need to report failures'],
    correctIndex: 0,
    explanation: 'A job model supports longer or variable work without holding a synchronous request open indefinitely.',
  },
  continuation: '## Design for cost and safe delivery\n\nImage requests can vary by resolution, number of outputs, and editing steps. Put explicit limits on these inputs and report progress or failure clearly. Queue policies should prevent one tenant or long job from starving interactive work. Track generation time, queue delay, output size, and retry rate.\n\nApply privacy and retention choices to both prompts and generated files. Validate access when a user retrieves an output, and do not assume generated content is suitable for every use merely because it was produced successfully. Test representative prompts, invalid requests, timeouts, and output delivery permissions.',
  secondCheck: {
    prompt: 'What should be checked when a completed image is downloaded?',
    options: ['Whether the requester is authorized to access that output', 'Only whether the image has a file extension', 'Whether the prompt was short', 'Whether another tenant has a similar request'],
    correctIndex: 0,
    explanation: 'Stored outputs need access checks at retrieval time, just like other user data.',
  },
  hint: { summary: 'Treat generation as a job lifecycle', content: 'Model the states—accepted, queued, running, complete, failed, and expired—so users and operators can understand what happened.' },
  review: [
    { prompt: 'Why queue image-generation work?', options: ['To manage variable-duration, resource-intensive jobs', 'To guarantee every image is correct', 'To avoid storing job status', 'To bypass user quotas'], correctIndex: 0, explanation: 'A queue helps control work admission and status for variable generation tasks.' },
    { prompt: 'What can affect image-generation resource use?', options: ['Resolution, output count, and generation steps', 'Only user account name', 'The final file name alone', 'A CSS color choice'], correctIndex: 0, explanation: 'Output and generation settings influence compute and storage needs.' },
    { prompt: 'What should be limited at request time?', options: ['Prompt size, requested output size, and allowed quota', 'Only successful jobs', 'Access checks', 'Failure reporting'], correctIndex: 0, explanation: 'Input and quota limits help protect capacity and cost.' },
    { prompt: 'What must the delivery path enforce?', options: ['Authorization and any applicable retention rules', 'The model’s confidence', 'That every job is public', 'That failed jobs are hidden'], correctIndex: 0, explanation: 'Generated files remain data assets and require access and lifecycle controls.' },
  ],
})
