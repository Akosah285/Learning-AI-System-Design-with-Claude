import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch09l01',
    chapter: 9,
    lesson: 1,
    title: 'Caching & Rate Limiting',
    subtitle: 'Use cache semantics and request limits to protect capacity without serving unsafe stale results.',
    estimatedMinutes: 9,
    tags: ['caching', 'rate-limits', 'reliability'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can distinguish response caching from model prefix caching and explain how a token bucket limits bursts.\n\n## Two very different kinds of reuse\n\nA help assistant may receive the same public question repeatedly. A response cache can avoid repeating work, but only if the cache key captures the relevant user, permissions, prompt version, and source freshness. Returning an old answer can be unsafe when policies change or users have different access.\n\nPrefix caching is different: it can reuse computation for an unchanged prompt prefix while still generating a new answer. Provider-specific eligibility and pricing vary, so verify current behavior. Rate limits protect shared capacity by controlling request rate and burst size, often per user or tenant.',
  stepsTitle: 'Protect a busy endpoint',
  stepsFigure: 'cache-rate-limit',
  steps: [
    { label: 'Define cache eligibility', description: 'Decide which responses are safe to reuse and include relevant identity, version, and freshness context in the cache key.' },
    { label: 'Set a time-to-live', description: 'Expire or invalidate cached results when source content, permissions, or prompt behavior changes.' },
    { label: 'Apply a token bucket', description: 'Allow a configured burst capacity while refilling tokens at a sustained rate; reject or delay excess requests.' },
    { label: 'Handle throttling', description: 'Return a clear limit response and have clients retry with bounded backoff rather than immediately repeating the request.' },
  ],
  firstCheck: {
    prompt: 'Why can a cached answer not be keyed only by the question text?',
    options: ['Different users, permissions, source versions, or prompts may change the safe answer', 'Question text alone identifies the same permissions and evidence for each request', 'The key controls model accelerator memory rather than answer reuse', 'A cached response stays safe even after its source expires'],
    correctIndex: 0,
    explanation: 'The same wording can have different allowed evidence or answer behavior depending on user and system context.',
  },
  continuation: '## Make overload predictable\n\nA token bucket represents a sustained refill rate and a bounded burst capacity. Use separate limits where needed for tenants, users, and expensive operations. Limits should match service capacity and product priorities, not just hide saturation. For HTTP 429 responses, clients can respect `Retry-After` when supplied and use bounded backoff with jitter.\n\nObserve cache hit rate alongside freshness, errors, and user outcomes. A high hit rate is not useful if it serves stale or cross-user data. Test cache invalidation, permission changes, concurrent misses, bursts, and retry behavior.',
  secondCheck: {
    prompt: 'What does a token bucket allow beyond its sustained refill rate?',
    options: ['A bounded burst up to the bucket capacity', 'A sustained rate with no limit on temporary bursts', 'A cache hit whenever a request uses a valid token', 'A database rollback after the request exceeds its quota'],
    correctIndex: 0,
    explanation: 'The bucket capacity permits a limited burst; tokens then refill at the configured rate.',
  },
  hint: { summary: 'Cache only when context matches', content: 'Include every value that affects whether a result is safe and fresh. If you cannot define the cache key and invalidation rule, do not cache that response yet.' },
  review: [
    { prompt: 'What does response caching reuse?', options: ['A prior result when its key and freshness rules still apply', 'Model computation for a repeated prompt prefix', 'A new model checkpoint for each matching request', 'An authorization decision for a different user'], correctIndex: 0, explanation: 'Response caching can return a prior result, which requires careful context and freshness rules.' },
    { prompt: 'What does prefix caching reuse?', options: ['Computation for an unchanged prompt prefix', 'A final answer for every user with the same question', 'A previous authorization result for the full request', 'A rate-limit token from a completed request'], correctIndex: 0, explanation: 'Prefix caching reuses part of the model computation, not necessarily a prior response.' },
    { prompt: 'What does HTTP 429 commonly indicate?', options: ['The request rate is limited or too high', 'The returned answer failed a factuality check', 'The service returned a previously cached prompt', 'The model configuration was recently fine-tuned'], correctIndex: 0, explanation: '429 is the HTTP status for too many requests.' },
    { prompt: 'Why bound retries?', options: ['Immediate or endless retries can worsen overload', 'A retry always reduces the waiting time for a request', 'Retrying replaces the need for rate limits', 'Enough retries guarantee the service will recover'], correctIndex: 0, explanation: 'Bounded backoff helps clients recover without amplifying a capacity problem.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'Which rate-limiting mechanism allows a bounded burst up to its capacity and then refills at a sustained rate, rejecting or delaying excess requests?',
    acceptedAnswers: ['token bucket', 'token bucket algorithm', 'token bucket rate limiter'],
    explanation: 'A token bucket pairs a sustained refill rate with a bounded burst capacity. Limits are often set per user or tenant to protect shared capacity.',
  },
})
