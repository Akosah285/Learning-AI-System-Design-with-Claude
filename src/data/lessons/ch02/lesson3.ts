import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l03',
    chapter: 2,
    lesson: 3,
    title: 'Similarity Search at Scale',
    subtitle: 'Balance retrieval quality, latency, and cost using a measured search pipeline.',
    estimatedMinutes: 10,
    tags: ['search', 'scalability', 'ANN'],
    prerequisites: ['ch02l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l03-intro',
      content: '## Your goal\n\nBy the end, you can explain what approximate nearest-neighbor search trades, name two index families, and sketch a fair way to compare search quality and speed.\n\n## Start with the query mix\n\nThe help center now has millions of articles. An exact search compares a query with every vector. That gives you a useful quality baseline, but the work grows with the collection. Approximate nearest-neighbor (ANN) search examines a smaller set of candidates to reduce search work; it can miss some of the exact nearest results.\n\nThere is no universally best index. HNSW navigates a graph; IVF groups vectors and searches selected groups. Compression methods such as product quantization can reduce memory, with possible effects on ranking quality. Treat these as design options to test, not automatic upgrades.',
    },
    {
      type: 'step_through',
      id: 'ch02l03-benchmark-flow',
      title: 'Make the comparison fair',
      steps: [
        {
          label: 'Create a baseline',
          description: 'Use a representative, labeled set of support questions and record the relevant articles found by exact search.',
        },
        {
          label: 'Measure the trade-off',
          description: 'For each ANN configuration, compare recall at the chosen result count with latency, throughput, and memory use.',
        },
        {
          label: 'Test the real path',
          description: 'Include production-like filters and query types. Keep the configuration that meets relevance and service targets at acceptable cost.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch02l03-check-ann',
      question: {
        id: 'ch02l03-inline-q1',
        type: 'multiple_choice',
        prompt: 'What is the defining trade-off of approximate nearest-neighbor search?',
        options: [
          'It may miss some exact nearest results to reduce search work',
          'It always returns more relevant results than exact search',
          'It removes the need to embed the query',
          'It guarantees a fixed latency on every workload',
        ],
        correctAnswer: 'It may miss some exact nearest results to reduce search work',
        explanation: 'ANN narrows the search work to improve speed or resource use, and should be measured for the recall it delivers on your data.',
      },
    },
    {
      type: 'text',
      id: 'ch02l03-hybrid',
      content: '## Match retrieval to the query\n\nA customer who asks \"Where is my refund?\" benefits from matching related wording. A customer who searches for an exact order or policy ID needs that rare identifier preserved. Dense vector search can help with meaning; sparse keyword search such as BM25 can help with exact terms. A hybrid system combines candidate lists, but it still needs evaluation on both kinds of query.\n\nFor each test, ask: did a useful source appear in the top results, how long did the search take, and did access filters keep the results safe and relevant? Improve the measured failure, not a score in isolation.',
    },
    {
      type: 'inline_quiz',
      id: 'ch02l03-check-hybrid',
      question: {
        id: 'ch02l03-inline-q2',
        type: 'multiple_choice',
        prompt: 'A user searches for the exact policy code \"RF-204\". Which design is worth testing?',
        options: [
          'Dense semantic retrieval alone, without checking exact-term results',
          'A hybrid of semantic and keyword retrieval, evaluated on exact-code queries',
          'A larger embedding dimension as a guaranteed fix',
          'Removing the code from the source article',
        ],
        correctAnswer: 'A hybrid of semantic and keyword retrieval, evaluated on exact-code queries',
        explanation: 'Keyword retrieval can preserve exact identifiers while dense retrieval helps with paraphrases. Test whether combining them improves the query set you care about.',
      },
    },
    {
      type: 'hint',
      id: 'ch02l03-hint1',
      summary: 'Use relevance and systems metrics together',
      content: 'Recall@k asks whether relevant items appear among the first k results. Pair a relevance measure with latency, throughput, and resource use so a fast but unhelpful index does not look successful.',
    },
  ],
  quiz: {
    id: 'ch02l03-quiz',
    lessonId: 'ch02l03',
    questions: [
      {
        id: 'ch02l03-q1',
        type: 'multiple_choice',
        prompt: 'What does ANN search trade for reduced search work?',
        options: [
          'Some chance of missing exact nearest neighbors',
          'The need for query vectors',
          'All access controls',
          'The original article text',
        ],
        correctIndex: 0,
        explanation: 'Approximate search can reduce work, but may return a different set from exact nearest-neighbor search.',
        points: 10,
      },
      {
        id: 'ch02l03-q2',
        type: 'multiple_choice',
        prompt: 'How should you compare an ANN index with an exact-search baseline?',
        options: [
          'Compare recall on representative labeled queries alongside latency and resource use',
          'Choose whichever has the shortest index name',
          'Measure only the average vector dimension',
          'Assume higher speed means better relevance',
        ],
        correctIndex: 0,
        explanation: 'A fair comparison measures search quality and systems performance on a representative workload.',
        points: 10,
      },
      {
        id: 'ch02l03-q3',
        type: 'multiple_choice',
        prompt: 'Which query is most likely to benefit from testing a keyword-search component?',
        options: [
          'A paraphrase like \"my package has not arrived\"',
          'An exact identifier like \"RF-204\"',
          'A request with no searchable text',
          'A request to summarize an article already selected',
        ],
        correctIndex: 1,
        explanation: 'Sparse keyword search can be useful for exact terms and rare identifiers that semantic matching may not preserve.',
        points: 10,
      },
      {
        id: 'ch02l03-q4',
        type: 'multiple_choice',
        prompt: 'A faster index returns fewer relevant articles after tenant filtering. What should you do?',
        options: [
          'Ship it because raw latency is the only success measure',
          'Measure recall and latency with the production filter pattern, then tune or choose another design',
          'Remove the tenant filter',
          'Assume a different vector model fixes the index behavior',
        ],
        correctIndex: 1,
        explanation: 'Retrieval quality must be evaluated on the real query and filter workload, alongside latency and cost.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
