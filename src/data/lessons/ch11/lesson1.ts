import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch11l01',
    chapter: 11,
    lesson: 1,
    title: 'Design a ChatBot Platform',
    subtitle: 'Practice scoping a multi-tenant assistant and reasoning through its request path.',
    estimatedMinutes: 10,
    tags: ['mock-interview', 'chatbot', 'design'],
    prerequisites: [],
  },
  intro: '## Your goal\n\nBy the end, you can frame a chatbot platform interview around tenant isolation, conversation state, streaming, and model-service reliability.\n\n## Start with the people and product\n\nA company wants a chatbot that multiple customer organizations can configure. Before drawing services, clarify who can create bots, what data each tenant may connect, how users authenticate, and whether responses need citations or tool actions. Ask for expected traffic, latency targets, availability needs, and how conversation history should be retained.\n\nA possible high-level path is client, API gateway, conversation service, model router, retrieval or tools, and a response stream. Keep tenant identity and authorization attached to every data access. Then choose one design risk—such as conversation state or model overload—to explore in depth.',
  stepsTitle: 'Frame the platform',
  stepsFigure: 'tenant-chatbot',
  steps: [
    { label: 'Scope the product', description: 'Clarify tenant setup, end-user flows, supported data sources, and whether bots may call tools.' },
    { label: 'Draw the request path', description: 'Show authentication, conversation state, model routing, retrieval or tools, and streaming response delivery.' },
    { label: 'Deep-dive on isolation', description: 'Explain how tenant identity scopes configuration, history, retrieval results, and operational controls.' },
    { label: 'Close with operations', description: 'State latency and capacity assumptions, overload behavior, evaluation signals, and open questions.' },
  ],
  firstCheck: {
    prompt: 'What should be clarified early for a multi-tenant chatbot?',
    options: ['Tenant boundaries, user roles, data access, and product tasks', 'The framework and programming language before user needs', 'A model provider before defining data and latency requirements', 'A shared conversation experience before tenant isolation rules'],
    correctIndex: 0,
    explanation: 'Tenant boundaries and user needs shape data isolation and system behavior.',
  },
  continuation: '## Design for ongoing conversations\n\nConversation history can grow beyond a model context window. Decide what to retain, how to summarize or select relevant history, and how to let users delete it. Stream responses to improve perceived responsiveness, but define behavior when generation fails mid-stream. Apply quotas per tenant so a high-volume customer does not consume all shared capacity.\n\nEvaluate answer quality, tenant isolation, time to first token, completion latency, and error rates. If the platform supports multiple models, route according to task fit and availability, with a fallback that preserves safety and clearly communicates limitations.',
  secondCheck: {
    prompt: 'Why apply quotas per tenant in a shared chatbot platform?',
    options: ['To prevent one tenant from consuming disproportionate shared capacity', 'To let tenants inspect one another’s conversation history', 'To guarantee answer quality for every tenant', 'To replace identity checks across the platform'],
    correctIndex: 0,
    explanation: 'Tenant-aware limits help protect fairness and platform reliability.',
  },
  hint: { summary: 'Keep isolation end to end', content: 'Check tenant identity at configuration, retrieval, conversation storage, and tool boundaries—not only at login.' },
  extraBlock: {
    type: 'mock_interview',
    id: 'ch11l01-mock',
    title: 'Five-minute design practice',
    prompt: 'Design a multi-tenant chatbot platform. Clarify requirements, sketch the request flow, and identify one deep-dive risk.',
    timerMinutes: 5,
    hints: [
      { revealAfterSeconds: 90, content: 'Ask how tenants, end users, connected data, and conversation retention should work.' },
      { revealAfterSeconds: 180, content: 'Consider tenant-scoped retrieval and history, streaming, quotas, and behavior during model outages.' },
    ],
    modelAnswer: 'Clarify tenant setup, user roles, data sources, latency, traffic, and retention. Route authenticated requests through a conversation service that scopes history and retrieval by tenant, then calls a model endpoint and streams the response. Add per-tenant quotas, bounded context, timeouts, safe fallbacks, and traces. Evaluate answer quality, isolation, latency, and availability.',
    rubric: [
      { criterion: 'Requirements', description: 'Clarifies users, tenant boundaries, data, and success criteria.', weight: 25 },
      { criterion: 'Architecture', description: 'Explains request flow, state, retrieval or tools, and streaming.', weight: 25 },
      { criterion: 'Reliability', description: 'Covers quotas, timeouts, fallbacks, and observability.', weight: 25 },
      { criterion: 'Trade-offs', description: 'States assumptions and balances quality, latency, cost, and privacy.', weight: 25 },
    ],
  },
  review: [
    { prompt: 'What is a key multi-tenant requirement?', options: ['Keep data and authorization scoped to the correct tenant', 'Share conversation history across tenants for consistency', 'Apply one global data-access rule to every customer', 'Trust an earlier login without checking tenant context'], correctIndex: 0, explanation: 'Tenant isolation must apply across stored and retrieved data.' },
    { prompt: 'What should a design do with long conversation history?', options: ['Define retention and a strategy for selecting or summarizing context', 'Send all prior messages without a retention or size limit', 'Remove tenant metadata when summarizing old turns', 'Assume the model context window will not constrain history'], correctIndex: 0, explanation: 'History grows and needs product, privacy, and context management decisions.' },
    { prompt: 'Why stream a generated response?', options: ['It can improve perceived responsiveness while generation continues', 'It guarantees that generated claims are correct', 'It removes the time needed to generate tokens', 'It prevents interruptions from causing partial responses'], correctIndex: 0, explanation: 'Streaming can show progress earlier but still needs clear handling of interrupted output.' },
    { prompt: 'What should a mock interview answer make explicit?', options: ['Assumptions, component choices, trade-offs, and failure handling', 'Vendor names without how they meet stated requirements', 'A precise capacity estimate without workload assumptions', 'A model choice without rationale or evaluation'], correctIndex: 0, explanation: 'Interviewers need to see reasoning and how the design meets requirements.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'In the lesson\'s chatbot request path, which component sits between the conversation service and retrieval or tools, and picks a model based on task fit and availability? Give the two-word name.',
    acceptedAnswers: ['model router', 'router', 'model routing', 'LLM router'],
    explanation: 'The lesson\'s path runs from client and API gateway through the conversation service to a model router, then retrieval or tools and a response stream. When several models are available, the router chooses by task fit and availability, with a safe fallback.',
  },
})
