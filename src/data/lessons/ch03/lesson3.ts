import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l03',
    chapter: 3,
    lesson: 3,
    title: 'RAG Evaluation & Tuning',
    subtitle: 'Find whether a weak answer came from retrieval, generation, or stale data.',
    estimatedMinutes: 10,
    tags: ['evaluation', 'metrics', 'tuning'],
    prerequisites: ['ch03l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l03-intro',
      content: '## Your goal\n\nBy the end, you can separate retrieval checks from answer checks, interpret a simple recall@k result, and choose the next component to investigate when a response fails.\n\n## Use questions with known evidence\n\nBuild a small set of realistic customer questions and mark the help-center passages that should answer each one. Keep this set stable while comparing changes so you can tell whether a new chunk size, index, or prompt actually helped.\n\nFor retrieval, ask whether relevant passages appear near the top. For generation, ask whether the answer is relevant, complete, and supported by the retrieved evidence. A response can be well-grounded in an outdated source and still be wrong.',
    },
    {
      type: 'step_through',
      id: 'ch03l03-diagnose',
      title: 'Diagnose one failed answer',
      steps: [
        {
          label: 'Check the source',
          description: 'Was the correct refund policy present, current, and accessible in the indexed corpus?',
        },
        {
          label: 'Check retrieval',
          description: 'Did the expected passage appear in the top results for the question? If not, inspect chunking, query handling, filters, and index settings.',
        },
        {
          label: 'Check generation',
          description: 'If useful evidence was retrieved, did the model answer from it, cite it accurately, and avoid unsupported details?',
        },
        {
          label: 'Change one thing',
          description: 'Fix the failing stage, rerun the same evaluation set, and compare quality with latency and cost before keeping the change.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch03l03-check-retrieval',
      question: {
        id: 'ch03l03-inline-q1',
        type: 'multiple_choice',
        prompt: 'For a query, two passages are labeled relevant. The top four results contain one of them. What is recall@4?',
        options: [
          '25%',
          '50%',
          '75%',
          '100%',
        ],
        correctAnswer: '50%',
        explanation: 'Recall@4 is the fraction of all labeled relevant passages found in the first four results: one retrieved relevant passage out of two.',
      },
    },
    {
      type: 'text',
      id: 'ch03l03-metrics',
      content: '## Pair retrieval and answer measures\n\nFor retrieval, recall@k asks how many labeled relevant passages appear in the first k results. Precision@k asks how many of those k results are relevant. For generation, evaluate answer correctness and relevance, and whether its claims are supported by the supplied evidence. Groundedness and factual correctness are related but not identical: a source can be wrong or stale.\n\nUse automated evaluators to help compare runs, then inspect representative failures. A single judge score is an estimate, not ground truth. Track latency and cost too, so quality improvements remain useful in production.',
    },
    {
      type: 'inline_quiz',
      id: 'ch03l03-check-failure',
      question: {
        id: 'ch03l03-inline-q2',
        type: 'multiple_choice',
        prompt: 'The expected article is in the top results, but the answer contradicts it. Which stage should you inspect next?',
        options: [
          'Generation and how retrieved context is used',
          'Corpus ingestion, despite the expected passage appearing in results',
          'Vector dimensionality without examining generated context or answer checks',
          'The navigation layout used to display the retrieved passages',
        ],
        correctAnswer: 'Generation and how retrieved context is used',
        explanation: 'Once relevant evidence is present in the retrieved context, investigate how the model uses it and how the response is checked.',
      },
    },
    {
      type: 'hint',
      id: 'ch03l03-hint1',
      summary: 'Find the failing stage before tuning',
      content: 'If the expected source is absent, focus on data, chunking, query handling, or retrieval. If the source is present but the answer is unsupported, focus on generation, context construction, and answer evaluation.',
    },
  ],
  quiz: {
    id: 'ch03l03-quiz',
    lessonId: 'ch03l03',
    questions: [
      {
        id: 'ch03l03-q1',
        type: 'multiple_choice',
        prompt: 'What does recall@k measure for a query?',
        options: [
          'The fraction of labeled relevant passages found among the first k results',
          'The average answer length among responses to the query set',
          'The fraction of users who open a citation after reading an answer',
          'The number of source documents stored in the retrieval index',
        ],
        correctIndex: 0,
        explanation: 'Recall@k measures how many of the known relevant passages appear within the first k retrieved results.',
        points: 10,
      },
      {
        id: 'ch03l03-q2',
        type: 'multiple_choice',
        prompt: 'The needed passage is absent from the top results. Which area should you investigate first?',
        options: [
          'Retrieval, chunking, query handling, or filters',
          'Answer wording and style, even though the needed passage was not retrieved',
          'The response color selected by the model interface',
          'The citation font size used to render the missing passage',
        ],
        correctIndex: 0,
        explanation: 'When evidence is missing from retrieved results, diagnose the source and retrieval path before tuning generation.',
        points: 10,
      },
      {
        id: 'ch03l03-q3',
        type: 'multiple_choice',
        prompt: 'The right passage is retrieved, but the answer includes unsupported claims. What should you evaluate next?',
        options: [
          'How generation uses context and whether answer checks catch unsupported details',
          'Only vector normalization, without checking how generation uses the passage',
          'Whether relevance labels should be removed from the evaluation set',
          'The database product name rather than answer support behavior',
        ],
        correctIndex: 0,
        explanation: 'With evidence retrieved, assess context construction, generation behavior, and whether the answer is supported by the evidence.',
        points: 10,
      },
      {
        id: 'ch03l03-q4',
        type: 'multiple_choice',
        prompt: 'An answer matches its cited passage, but the policy was outdated. Which evaluation gap does this reveal?',
        options: [
          'Grounding alone does not establish that the source is current or factually correct',
          'Recall@k must be perfect even when the answer uses an outdated source',
          'Chunk overlap is always excessive whenever a source becomes stale',
          'A citation guarantees the answer and source meet production requirements',
        ],
        correctIndex: 0,
        explanation: 'A model can faithfully use a stale source. Source freshness and correctness are separate from whether an answer is grounded in the retrieved text.',
        points: 10,
      },
      createRecallQuestion('ch03l03', {
        type: 'fill_blank',
        prompt: 'Which retrieval metric asks how many of the first k results are relevant, as opposed to how many labeled relevant passages were found?',
        acceptedAnswers: ['precision@k', 'precision at k', 'precision @ k', 'precision'],
        explanation: 'Precision@k looks at the k returned results and asks how many are relevant, while recall@k asks how many labeled relevant passages appear in those first k results.',
      }),
    ],
    passingScore: 70,
  },
}
