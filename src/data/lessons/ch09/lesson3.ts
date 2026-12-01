import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch09l03',
    chapter: 9,
    lesson: 3,
    title: 'Monitoring & Observability',
    subtitle: 'Trace multi-stage AI requests while measuring service health and protecting sensitive data.',
    estimatedMinutes: 9,
    tags: ['monitoring', 'observability', 'SLO'],
    prerequisites: ['ch09l02'],
  },
  intro: '## Your goal\n\nBy the end, you can outline a trace for a GenAI request and choose useful service and quality signals without logging everything.\n\n## See where a request went\n\nA support answer may include authentication, retrieval, a model call, and a tool lookup. A trace links these operations into one request path; spans describe individual units of work and their timing. Without that context, a slow answer can be hard to distinguish from a slow retriever, queue, model, or external tool.\n\nTrack request volume, latency distributions, errors, token use, and resource saturation. Add quality signals such as retrieval success or user feedback where they can be measured responsibly. Observability should help diagnose issues without turning logs into an uncontrolled store of user content.',
  stepsTitle: 'Trace one answer end to end',
  steps: [
    { label: 'Create a request trace', description: 'Use a correlation identifier to link the application request with retrieval, model, and tool operations.' },
    { label: 'Record span details', description: 'Capture duration, outcome, and safe operational attributes for each stage.' },
    { label: 'Connect service goals', description: 'Compare latency and error rates with the service-level objectives relevant to users.' },
    { label: 'Protect telemetry', description: 'Redact or minimize sensitive content, restrict log access, and define retention before production use.' },
  ],
  firstCheck: {
    prompt: 'A response is slow, but the end-to-end duration alone does not reveal why. What helps most?',
    options: ['A trace with separate retrieval, model, and tool spans', 'More full-prompt logs without timing each request stage', 'A daily duration average with no component breakdown', 'A new model deployment before locating the delay'],
    correctIndex: 0,
    explanation: 'Per-stage spans show where time was spent and help identify the bottleneck.',
  },
  continuation: '## Monitor quality with care\n\nOperational metrics can show a service is available while answers are poor. Use task-appropriate quality measures, sampled human review, and user feedback to detect behavior changes. Define an SLO around the service outcome, such as latency or successful completion, and alert on meaningful sustained problems rather than every transient variation.\n\nDo not put full prompts, retrieved documents, or personal data into telemetry by default. Prefer counts, IDs, timings, and redacted attributes; sample or secure any content needed for debugging. Limit retention and access, and make sure operators know how to investigate a trace without exposing unnecessary data.',
  secondCheck: {
    prompt: 'Why should observability avoid collecting every full prompt and response by default?',
    options: ['They may contain sensitive data and increase exposure and retention risk', 'Full text is always safe to retain when used for debugging', 'Telemetry systems cannot capture prompt or response strings', 'Collecting more user text automatically improves answer quality'],
    correctIndex: 0,
    explanation: 'Collect the minimum useful data and protect any content retained for investigation.',
  },
  hint: { summary: 'Separate service health from answer quality', content: 'A low error rate does not prove the model is useful. Track both operational objectives and task-specific quality signals.' },
  review: [
    { prompt: 'What does distributed tracing help connect?', options: ['Operations across a single request path', 'Training examples across unrelated model runs', 'Private content from every user account', 'A prompt change to permanent model-weight updates'], correctIndex: 0, explanation: 'A trace links work across services and components for diagnosis.' },
    { prompt: 'What is a span?', options: ['A timed unit of work within a trace', 'A token limit for a generated response', 'An authorization rule for a database record', 'A policy that expires cached responses'], correctIndex: 0, explanation: 'Spans represent individual operations and their timing or outcome.' },
    { prompt: 'Why monitor quality separately from availability?', options: ['A service can respond successfully with an incorrect or unhelpful answer', 'An available endpoint proves its answers are correct', 'Quality and throughput describe the same service outcome', 'A healthy server guarantees every answer is grounded'], correctIndex: 0, explanation: 'Service health and model-task quality describe different outcomes.' },
    { prompt: 'What is a privacy-aware telemetry practice?', options: ['Minimize and protect sensitive content while retaining useful operational signals', 'Keep full user text indefinitely to support future debugging', 'Give all operators access to every trace by default', 'Disable retention limits so historical traces remain available'], correctIndex: 0, explanation: 'Data minimization and access controls reduce telemetry risk while preserving diagnostic value.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'Which three-letter acronym names the target you define around a service outcome, such as latency or successful completion?',
    acceptedAnswers: ['SLO', 'SLOs', 'service-level objective', 'service-level objectives'],
    explanation: 'The lesson defines an SLO around a service outcome such as latency or successful completion. Alerts should fire on meaningful sustained problems against that target, not on every transient variation.',
  },
})
