import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l02',
    chapter: 2,
    lesson: 2,
    title: 'Vector Databases',
    subtitle: 'Store searchable vectors with the metadata and source records your product needs.',
    estimatedMinutes: 9,
    tags: ['vector-db', 'storage', 'indexing'],
    prerequisites: ['ch02l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l02-intro',
      content: '## Your goal\n\nBy the end, you can describe the record a retrieval system stores, trace a search from question to source article, and name workload facts to check before choosing a database.\n\n## Give every vector a useful record\n\nContinue the help-center search. For each article, keep a stable ID, its embedding, useful metadata such as product area or tenant, and a way to fetch the original text. The vector supports similarity search; the metadata supports filtering and the ID connects the result back to its source.\n\nA vector database manages vector storage and search, but it does not decide which metadata matters, guarantee a good result, or remove the need to test your workload.',
    },
    {
      type: 'step_through',
      id: 'ch02l02-record-flow',
      title: 'Trace a filtered search',
      steps: [
        {
          label: 'Index',
          description: 'Embed the help articles and write vectors with their IDs and metadata, such as product area and access scope.',
        },
        {
          label: 'Encode',
          description: 'Embed the customer question with the compatible query encoder used for the indexed articles.',
        },
        {
          label: 'Search',
          description: 'Ask for the top candidates and apply the product or access filters required by the request.',
        },
        {
          label: 'Fetch',
          description: 'Use each returned ID to load the original article text. Check the actual database behavior and result quality when filters and approximate indexes are combined.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch02l02-check-record',
      question: {
        id: 'ch02l02-inline-q1',
        type: 'multiple_choice',
        prompt: 'A support result must only include articles from the signed-in customer\'s organization. What should the search record support?',
        options: [
          'A tenant or access-scope field that can be filtered and tested',
          'A larger embedding dimension to represent each organization',
          'A similarity score saved in the article text instead of metadata',
          'A unique embedding model assigned to each customer article',
        ],
        correctAnswer: 'A tenant or access-scope field that can be filtered and tested',
        explanation: 'Access scope is structured metadata, not semantic similarity. Store the required field and test how your chosen database applies it during vector search.',
      },
    },
    {
      type: 'text',
      id: 'ch02l02-choose-store',
      content: '## Choose for the workload, not the label\n\nBefore picking a standalone vector database or a vector-search feature in an existing database, write down expected data size, query rate, filters, freshness needs, access controls, latency target, and who will operate it. Compare candidates with representative queries and the same relevance checks.\n\nIf filtered search is important, test it explicitly: some approximate-index implementations apply filters after finding candidates, which can leave fewer than the requested number of results. Database and index behavior varies, so do not assume one product or index is best for every workload.',
    },
    {
      type: 'inline_quiz',
      id: 'ch02l02-check-filtering',
      question: {
        id: 'ch02l02-inline-q2',
        type: 'multiple_choice',
        prompt: 'A filtered approximate search often returns fewer useful results than expected. What is the best first move?',
        options: [
          'Assume every vector database applies approximate-search filters identically',
          'Measure the chosen database\'s filtered-search behavior and tune its documented options',
          'Remove tenant filters so the requested number of results is returned',
          'Increase vector size instead of measuring the filtered index behavior',
        ],
        correctAnswer: 'Measure the chosen database\'s filtered-search behavior and tune its documented options',
        explanation: 'Index and filter behavior is implementation-specific. Benchmark the actual query pattern and consult the chosen system\'s documented filtering and scan options.',
      },
    },
    {
      type: 'hint',
      id: 'ch02l02-hint1',
      summary: 'Keep retrieval separate from source storage',
      content: 'A vector result should lead to the text and metadata the application is authorized to show. Design and test the fetch step as part of retrieval, not as an afterthought.',
    },
  ],
  quiz: {
    id: 'ch02l02-quiz',
    lessonId: 'ch02l02',
    questions: [
      {
        id: 'ch02l02-q1',
        type: 'multiple_choice',
        prompt: 'Which set of fields best reconnects a vector-search result to a usable article?',
        options: [
          'Stable ID, embedding, useful metadata, and a source-text reference',
          'The embedding alone, without a source ID or article reference',
          'A similarity score and model name without the source record',
          'Every customer query copied into each indexed article record',
        ],
        correctIndex: 0,
        explanation: 'The vector supports retrieval, while the stable ID, metadata, and source reference let the application filter and fetch the relevant article.',
        points: 10,
      },
      {
        id: 'ch02l02-q2',
        type: 'multiple_choice',
        prompt: 'What should you test when choosing a vector database for a multi-tenant help center?',
        options: [
          'Only how quickly it inserts a single vector without query filters',
          'Representative relevance, latency, and access-filter behavior',
          'Whether the vendor labels the product a vector database',
          'Its maximum vector dimension without relevance or tenant tests',
        ],
        correctIndex: 1,
        explanation: 'The real workload includes both retrieval quality and operational constraints such as latency and tenant filtering.',
        points: 10,
      },
      {
        id: 'ch02l02-q3',
        type: 'multiple_choice',
        prompt: 'An approximate index plus a tenant filter returns too few candidates. Which assumption should you avoid?',
        options: [
          'That approximate-index filtering can behave differently by implementation',
          'That filtered-search result counts should be measured on the workload',
          'That every vector database applies tenant filters in exactly the same way',
          'That the source article still needs to be fetched after a search hit',
        ],
        correctIndex: 2,
        explanation: 'Filtering and approximate-index interactions vary by implementation. Check the chosen database and test with the real filter pattern.',
        points: 10,
      },
      {
        id: 'ch02l02-q4',
        type: 'multiple_choice',
        prompt: 'Why keep a stable article ID beside each vector?',
        options: [
          'To retrieve the original record after vector search',
          'To make vectors from unrelated embedding models compatible',
          'To guarantee that the nearest article answers the question',
          'To skip evaluation of vector-search relevance and access filtering',
        ],
        correctIndex: 0,
        explanation: 'The ID connects a search hit to the original article and its authorized metadata.',
        points: 10,
      },
      createRecallQuestion('ch02l02', {
        type: 'drag_match',
        prompt: 'Match each part of a stored search record to the job it does.',
        pairs: [
          { left: 'Vector', right: 'Lets search rank articles by similarity to the query' },
          { left: 'Metadata', right: 'Lets search filter by product area or access scope' },
          { left: 'Vector database', right: 'Manages storage and search but not which fields matter' },
        ],
        explanation: 'The vector supports similarity search and the metadata supports filtering. A vector database manages vector storage and search, but it does not decide which metadata matters or guarantee a good result.',
      }),
    ],
    passingScore: 70,
  },
}
