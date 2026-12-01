import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch11l02',
    chapter: 11,
    lesson: 2,
    title: 'Design an AI Search Engine',
    subtitle: 'Practice connecting ingestion, retrieval, ranking, grounded answers, and evaluation.',
    estimatedMinutes: 10,
    tags: ['mock-interview', 'search', 'RAG'],
    prerequisites: ['ch11l01'],
  },
  intro: '## Your goal\n\nBy the end, you can structure an AI search interview around source ingestion, retrieval quality, grounded generation, and freshness.\n\n## Clarify what search means\n\nA team wants employees to ask questions across internal documents. Ask which sources are in scope, how permissions work, how quickly updates must appear, and whether users expect links, summaries, or direct answers. Establish quality measures such as relevant evidence in top results and answers supported by sources.\n\nSketch a separate ingestion path that extracts and chunks documents, stores searchable representations and access metadata, and refreshes changed content. At query time, authenticate the user, retrieve only permitted passages, rank them, and optionally generate a concise answer with citations.',
  stepsTitle: 'Structure the search design',
  steps: [
    { label: 'Clarify sources and users', description: 'Ask about document types, update frequency, access rules, query volume, and desired search experience.' },
    { label: 'Draw ingestion and query paths', description: 'Show how sources are indexed ahead of time and how a user query retrieves and ranks evidence.' },
    { label: 'Deep-dive on relevance', description: 'Discuss chunking, hybrid retrieval, ranking, freshness, and how the team will evaluate each stage.' },
    { label: 'Handle evidence gaps', description: 'Explain citations, unsupported-answer fallback, access filtering, and operational monitoring.' },
  ],
  firstCheck: {
    prompt: 'Why separate document ingestion from the user query path?',
    options: ['Indexing can happen ahead of time while queries need low-latency retrieval', 'Separate paths guarantee that generated answers are correct', 'Indexing ahead of time removes the need for query-time access checks', 'An indexed source does not need freshness updates'],
    correctIndex: 0,
    explanation: 'Separating paths clarifies update processing and keeps the query path focused on retrieval and response.',
  },
  continuation: '## Make freshness and permissions explicit\n\nA relevant answer can still be unsafe if it comes from a document the user cannot access. Apply authorization during retrieval and ensure cached results cannot cross permission boundaries. Track source versions and delete or reindex content when it changes. Freshness requirements affect ingestion cadence, storage, and operational complexity.\n\nEvaluate retrieval independently from generation: did useful passages appear, and were they ranked well? Then measure whether the final answer is supported by those passages. Keep traces linking the answer to retrieved source IDs so failures can be diagnosed without exposing unnecessary document contents.',
  secondCheck: {
    prompt: 'The answer cites a passage the user is not allowed to see. Which design boundary failed?',
    options: ['Authorization in the retrieval or result-delivery path', 'Answer style controls in the generation prompt', 'Sampling settings used to generate the response', 'Embedding size without a tenant access filter'],
    correctIndex: 0,
    explanation: 'Permissions must be enforced before restricted content is retrieved or returned.',
  },
  hint: { summary: 'Evaluate each stage, then the whole answer', content: 'A good retrieval score does not prove a grounded answer, and a fluent answer does not prove retrieval found the right source.' },
  extraBlock: {
    type: 'mock_interview',
    id: 'ch11l02-mock',
    title: 'Five-minute design practice',
    prompt: 'Design internal AI search over changing, permissioned documents. Clarify requirements and explain both ingestion and query paths.',
    timerMinutes: 5,
    hints: [
      { revealAfterSeconds: 90, content: 'Clarify user permissions, source types, freshness expectations, and what success means.' },
      { revealAfterSeconds: 180, content: 'Separate indexing from query-time retrieval; include authorization, ranking, citations, and a safe fallback.' },
    ],
    modelAnswer: 'Ingest approved sources, extract and chunk content, store searchable vectors or lexical indexes with source IDs and access metadata, and refresh on updates. At query time, authenticate the user, retrieve only authorized candidates, rank them, and provide selected evidence to a generator. Return citations and abstain or ask when evidence is weak. Evaluate retrieval, ranking, groundedness, freshness, and access isolation.',
    rubric: [
      { criterion: 'Requirements', description: 'Clarifies sources, users, permissions, freshness, and success.', weight: 25 },
      { criterion: 'Data flow', description: 'Separates ingestion from query and shows retrieval and ranking.', weight: 25 },
      { criterion: 'Grounding', description: 'Covers citations, evidence checks, and fallback behavior.', weight: 25 },
      { criterion: 'Evaluation', description: 'Measures retrieval, answer support, freshness, and access correctness.', weight: 25 },
    ],
  },
  review: [
    { prompt: 'What is the ingestion path responsible for?', options: ['Preparing and indexing source content before queries use it', 'Checking permissions for every user request on its own', 'Generating each response at query time', 'Keeping source content current without an update process'], correctIndex: 0, explanation: 'Ingestion prepares content for efficient query-time search.' },
    { prompt: 'When should access filtering happen?', options: ['Before restricted passages are exposed to the user or model', 'After citations and answers have been returned', 'Only when assembling the offline evaluation set', 'Only as an instruction in the generation prompt'], correctIndex: 0, explanation: 'Authorization must be enforced in the data path.' },
    { prompt: 'What does a citation prove?', options: ['It identifies evidence to inspect but does not guarantee the answer follows it', 'It guarantees the answer accurately reflects its source', 'It proves retrieval found every relevant source document', 'It updates model weights with the cited passage'], correctIndex: 0, explanation: 'Citations support traceability; evaluate the answer against the cited source.' },
    { prompt: 'What should be measured separately?', options: ['Retrieval, ranking, answer support, and end-to-end user success', 'Parameter count and training loss for the final model', 'Page load time without retrieval or answer measures', 'Index size without query or task outcomes'], correctIndex: 0, explanation: 'Stage metrics help diagnose problems while end-to-end measures check the user outcome.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each design element to what the lesson says it does or requires.',
    pairs: [
      { left: 'Source versions', right: 'Show when content must be deleted or reindexed' },
      { left: 'Traces', right: 'Tie each answer to retrieved IDs for diagnosis' },
      { left: 'Freshness requirements', right: 'Shape ingestion cadence, storage, and operations' },
      { left: 'Cached results', right: 'Must not be reused across permission boundaries' },
    ],
    explanation: 'Tracking source versions and freshness keeps the index current, and cached results must respect the same permissions as live retrieval. Traces that link answers to retrieved source IDs let failures be diagnosed without exposing extra document content.',
  },
})
