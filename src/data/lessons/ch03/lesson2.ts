import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l02',
    chapter: 3,
    lesson: 2,
    title: 'Chunking & Indexing',
    subtitle: 'Choose useful retrieval units and keep each passage connected to its source.',
    estimatedMinutes: 9,
    tags: ['chunking', 'indexing', 'preprocessing'],
    prerequisites: ['ch03l01'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l02-intro',
      content: '## Your goal\n\nBy the end, you can explain what a retrievable chunk should preserve, name a trade-off in chunk size, and design a simple evaluation before choosing chunk settings.\n\n## Make an article searchable in useful pieces\n\nThe refund article has a process, a timeline, and exceptions. If you embed the entire article as one large chunk, a question about the timeline may bring along unrelated details. If you split every sentence apart, the exception may lose the sentence that explains when it applies.\n\nA chunk should be small enough to retrieve precisely and large enough to keep the context needed to interpret it. There is no chunk size or overlap that is best for every corpus; test plausible choices with your own questions and source material.',
    },
    {
      type: 'step_through',
      id: 'ch03l02-chunk-example',
      title: 'Prepare one policy article',
      steps: [
        {
          label: 'Find structure',
          description: 'Inspect the article headings and sections. Use meaningful boundaries where possible instead of cutting through a definition, table, or exception.',
        },
        {
          label: 'Create chunks',
          description: 'Split the article into passages that can answer a focused question while retaining the nearby context needed to understand each passage.',
        },
        {
          label: 'Keep source details',
          description: 'Store a stable chunk ID, parent article ID, section, version, and any access metadata needed to fetch and filter the source later.',
        },
        {
          label: 'Compare settings',
          description: 'Try several chunking choices on the same labeled questions. Check whether the expected passage is retrieved and whether the returned context stays useful.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch03l02-check-boundaries',
      question: {
        id: 'ch03l02-inline-q1',
        type: 'multiple_choice',
        prompt: 'Why might you keep some context around a chunk boundary?',
        options: [
          'A fact may depend on nearby text that would otherwise be separated',
          'Overlap improves retrieval for every corpus regardless of query type',
          'Keeping neighboring text prevents duplicated content between chunks',
          'Preserving boundary context removes the need for stable source IDs',
        ],
        correctAnswer: 'A fact may depend on nearby text that would otherwise be separated',
        explanation: 'A small amount of surrounding context can preserve meaning across a split, but overlap also duplicates text and should be tested rather than assumed.',
      },
    },
    {
      type: 'text',
      id: 'ch03l02-metadata',
      content: '## Preserve the path back to the source\n\nStore chunk text with a stable parent-document ID, section metadata, version or update time, and access scope where required. These fields help trace a retrieved passage, filter for the right content, and refresh the index when the source changes.\n\nEvaluate chunk size, overlap, and boundaries on representative questions. Compare retrieval quality, context usefulness, index size, and request cost. Treat provider defaults as starting points, not course-wide constants.',
    },
    {
      type: 'inline_quiz',
      id: 'ch03l02-check-evaluation',
      question: {
        id: 'ch03l02-inline-q2',
        type: 'multiple_choice',
        prompt: 'A team wants one universal chunk size before seeing its documents or queries. What should it do instead?',
        options: [
          'Choose one documented default and assume it is optimal for the corpus',
          'Compare a few candidate settings on representative, labeled questions',
          'Remove section and source metadata before comparing retrieval results',
          'Split every article into one-sentence chunks regardless of its structure',
        ],
        correctAnswer: 'Compare a few candidate settings on representative, labeled questions',
        explanation: 'Useful chunking depends on the documents, model, and questions. A small, controlled comparison is more reliable than assuming a universal setting.',
      },
    },
    {
      type: 'hint',
      id: 'ch03l02-hint1',
      summary: 'Chunking is part of retrieval quality',
      content: 'When a relevant passage cannot be retrieved, check the source structure and chunk boundaries before tuning the generator. Keep IDs and metadata so you can trace results back to the original document.',
    },
  ],
  quiz: {
    id: 'ch03l02-quiz',
    lessonId: 'ch03l02',
    questions: [
      {
        id: 'ch03l02-q1',
        type: 'multiple_choice',
        prompt: 'What is the central chunk-size trade-off?',
        options: [
          'Focused retrieval versus enough surrounding context',
          'More source metadata versus fewer indexed documents',
          'Faster generation versus a larger language model',
          'Lower vector dimensions versus a larger training set',
        ],
        correctIndex: 0,
        explanation: 'Very large chunks can dilute a focused match; very small chunks can separate information that needs surrounding context.',
        points: 10,
      },
      {
        id: 'ch03l02-q2',
        type: 'multiple_choice',
        prompt: 'When should you add overlap between neighboring chunks?',
        options: [
          'When boundary context is useful and testing shows the trade-off is worthwhile',
          'Whenever possible, because repeated text has no indexing or cost impact',
          'Never, because a sentence’s meaning stays within one chunk',
          'Only when the embedding model needs vectors with more dimensions',
        ],
        correctIndex: 0,
        explanation: 'Overlap can retain context across a split but duplicates text. Test it on representative documents and queries.',
        points: 10,
      },
      {
        id: 'ch03l02-q3',
        type: 'multiple_choice',
        prompt: 'Why store a parent-document ID and section with each chunk?',
        options: [
          'To trace a result to its source and apply useful filtering',
          'To treat each chunk as an independent and authoritative source',
          'To avoid refreshing the index when the parent document changes',
          'To guarantee the generated answer follows the source passage',
        ],
        correctIndex: 0,
        explanation: 'Source and section metadata support traceability, filtering, and maintenance when the underlying document is updated.',
        points: 10,
      },
      {
        id: 'ch03l02-q4',
        type: 'multiple_choice',
        prompt: 'How should a team select chunk settings for a new knowledge base?',
        options: [
          'Compare settings on representative questions and inspect retrieval quality and cost',
          'Reuse the token count from another RAG system without testing this corpus',
          'Optimize vector storage size while ignoring relevance and request cost',
          'Choose the largest chunk because more text always improves matching',
        ],
        correctIndex: 0,
        explanation: 'A controlled evaluation on the team\'s own data and queries reveals whether chunk settings help retrieval without unnecessary context or cost.',
        points: 10,
      },
      createRecallQuestion('ch03l02', {
        type: 'fill_blank',
        prompt: 'Which field stored with each chunk tells you when the index must be refreshed because the source article changed?',
        acceptedAnswers: ['version or update time', 'version', 'update time', 'version number', 'timestamp'],
        explanation: 'The lesson stores a version or update time with chunk text so the index can be refreshed when the source changes, alongside the parent-document ID and access scope.',
      }),
    ],
    passingScore: 70,
  },
}
