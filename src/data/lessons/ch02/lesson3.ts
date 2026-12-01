import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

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
          'It returns a more relevant set than exact search for every query',
          'It can search documents without encoding the query in a shared space',
          'It provides predictable latency regardless of data size or filters',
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
          'Use dense semantic search alone and assume it preserves exact identifiers',
          'A hybrid of semantic and keyword retrieval, evaluated on exact-code queries',
          'Increase embedding dimensions and assume rare codes become easier to match',
          'Remove the policy code so semantic search can focus on the surrounding text',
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
          'The need to encode queries into a compatible vector space',
          'Tenant and user access checks on retrieved results',
          'The source article needed to inspect returned search candidates',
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
          'Choose the shorter index configuration name without a workload comparison',
          'Measure vector dimensions while omitting retrieval relevance and latency',
          'Treat faster search as proof that the most useful results are returned',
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
          'A paraphrase like \"my package has not arrived\" with no exact terms',
          'An exact identifier like \"RF-204\" that semantic matching may not preserve',
          'A request with no words or identifiers available to search',
          'A request to summarize a source article that has already been selected',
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
          'Ship it because lower raw latency matters more than retrieved relevance',
          'Measure recall and latency with the production filter pattern, then tune or choose another design',
          'Remove tenant filtering so the index returns more candidate articles',
          'Change embedding models without testing the index and filter interaction',
        ],
        correctIndex: 1,
        explanation: 'Retrieval quality must be evaluated on the real query and filter workload, alongside latency and cost.',
        points: 10,
      },
      createRecallQuestion('ch02l03', {
        type: 'drag_match',
        prompt: 'Match each retrieval technique to how the lesson describes it.',
        pairs: [
          { left: 'HNSW', right: 'Navigates a graph to reach nearby vectors' },
          { left: 'IVF', right: 'Groups vectors, then searches selected groups' },
          { left: 'Product quantization', right: 'Compresses vectors to cut memory use' },
          { left: 'BM25', right: 'Sparse keyword search, unlike dense vectors' },
        ],
        explanation: 'HNSW and IVF are index families with different search strategies, product quantization can reduce memory with possible effects on ranking quality, and BM25 helps with exact terms. None is best for every workload, so each needs testing.',
      }),
    ],
    passingScore: 70,
  },
}
