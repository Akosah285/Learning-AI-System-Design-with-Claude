import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch02l01',
    chapter: 2,
    lesson: 1,
    title: 'Embedding Models',
    subtitle: 'Turn a search question and support articles into vectors you can compare.',
    estimatedMinutes: 8,
    tags: ['embeddings', 'vectors', 'models'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch02l01-intro',
      content: '## Your goal\n\nBy the end, you can explain what an embedding represents, trace a query through embedding search, and name one reason a close match can still be wrong.\n\n## Start with a search problem\n\nA customer asks, \"Where is my refund?\" Your help center has an article titled \"Refunds arrive 5-10 business days after we receive your return.\" The words differ, but the article may answer the question. An embedding model maps each piece of text to a list of numbers called a vector. Search compares the query vector with article vectors to rank likely matches.\n\nThe model learns a useful representation from data; the vector is not a tiny summary a person can read, and similarity is not proof that an article is correct.',
    },
    {
      type: 'step_through',
      id: 'ch02l01-search-flow',
      title: 'Follow one search',
      figure: 'embedding-space',
      steps: [
        {
          label: 'Prepare articles',
          description: 'Encode each article with the chosen embedding model. Store its vector with an article ID and a link to the original text.',
        },
        {
          label: 'Encode the question',
          description: 'When the customer searches, encode the question with a compatible query method from the same model family.',
        },
        {
          label: 'Rank candidates',
          description: 'Compare the query vector with article vectors and return promising candidates. A person or a later system step still needs to check whether the article answers the question.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch02l01-check-flow',
      question: {
        id: 'ch02l01-inline-q1',
        type: 'multiple_choice',
        prompt: 'Why might the refund article rank well for \"Where is my refund?\"',
        options: [
          'A close match requires the question and article to use identical wording',
          'The model can place related meanings near each other in vector space',
          'The embedding stores a readable copy of the final refund answer',
          'The vector database contains the company’s policy knowledge by itself',
        ],
        correctAnswer: 'The model can place related meanings near each other in vector space',
        explanation: 'An embedding model can represent related phrases similarly even when they use different words. The result is a candidate to inspect, not a guarantee that it is the right policy.',
      },
    },
    {
      type: 'text',
      id: 'ch02l01-interpretation',
      content: '## Two things embeddings do not tell you\n\nA similarity score is a ranking signal, not a probability that the article is correct. Its meaning depends on the model, the metric, and your data. Test rankings against questions with known relevant articles before trusting them.\n\nAlso, two models can output vectors with the same number of dimensions and still place text in incompatible spaces. Use compatible query and document encoders; matching vector length alone is not enough.',
    },
    {
      type: 'inline_quiz',
      id: 'ch02l01-check-compatibility',
      question: {
        id: 'ch02l01-inline-q2',
        type: 'multiple_choice',
        prompt: 'You changed embedding models, but the new vectors have the same dimension. What should you do?',
        options: [
          'Assume equal dimensions make vectors from different models interchangeable',
          'Re-embed the indexed articles with the compatible model and evaluate retrieval again',
          'Combine old and new vector coordinates to preserve the original index',
          'Treat the similarity score as calibrated confidence in policy correctness',
        ],
        correctAnswer: 'Re-embed the indexed articles with the compatible model and evaluate retrieval again',
        explanation: 'Equal dimensions do not make different embedding spaces compatible. Re-embed the corpus with the model used for queries, then validate the resulting rankings.',
      },
    },
    {
      type: 'hint',
      id: 'ch02l01-hint1',
      summary: 'Keep a path back to the source',
      content: 'Store each vector with a stable article ID and a way to fetch the original text. The vector helps find candidates; the source text is what you inspect or pass to a later answer-generation step.',
    },
  ],
  quiz: {
    id: 'ch02l01-quiz',
    lessonId: 'ch02l01',
    questions: [
      {
        id: 'ch02l01-q1',
        type: 'multiple_choice',
        prompt: 'What does an embedding model produce for an article?',
        options: [
          'A dense numeric vector',
          'A database schema that defines the source article fields',
          'A guaranteed answer to the user’s search question',
          'A ranked list of matching article titles from the index',
        ],
        correctIndex: 0,
        explanation: 'An embedding model maps input to a numeric vector that a search system can compare with other vectors.',
        points: 10,
      },
      {
        id: 'ch02l01-q2',
        type: 'multiple_choice',
        prompt: 'What is the safest interpretation of a high similarity score?',
        options: [
          'A high score proves the retrieved answer is factually correct',
          'The candidate ranks as similar under this model and metric',
          'The score estimates how likely the user is to be satisfied',
          'The article is newer than the other candidates in the index',
        ],
        correctIndex: 1,
        explanation: 'Similarity scores help rank candidates. They are not automatically calibrated probabilities or evidence that a result is factually correct.',
        points: 10,
      },
      {
        id: 'ch02l01-q3',
        type: 'multiple_choice',
        prompt: 'Your query and document vectors have equal dimensions but come from unrelated models. What is the right next step?',
        options: [
          'Compare them directly because equal dimensions imply compatible vector spaces',
          'Use compatible encoders for queries and documents, then rebuild and evaluate the index',
          'Normalize the query vector without changing the existing document vectors',
          'Sort by article title and assume the model mismatch no longer matters',
        ],
        correctIndex: 1,
        explanation: 'Vectors from different models may inhabit different spaces even when their lengths match. Use a compatible model setup for both sides.',
        points: 10,
      },
      {
        id: 'ch02l01-q4',
        type: 'multiple_choice',
        prompt: 'A search result looks similar to the question but cites an unrelated policy. What should the system do?',
        options: [
          'Treat the similarity score as proof that the unrelated policy answers the question',
          'Check relevance against labeled examples and keep the original article available',
          'Increase vector dimensions and assume relevance improves without evaluation',
          'Delete the original text because the embedding preserves the complete article',
        ],
        correctIndex: 1,
        explanation: 'Retrieval quality must be checked on the actual task, and the original source is needed to verify or use a candidate.',
        points: 10,
      },
      createRecallQuestion('ch02l01', {
        type: 'drag_match',
        prompt: 'Match each step of one embedding search to what happens in it.',
        pairs: [
          { left: 'Prepare articles', right: 'Store each vector with an ID and a link to the text' },
          { left: 'Encode the question', right: 'Runs at search time on what the customer typed' },
          { left: 'Rank candidates', right: 'Compares vectors to return likely matches' },
        ],
        explanation: 'Articles are encoded and stored ahead of time with an ID and a link to the original text. At search time the question is encoded with a compatible method, and its vector is compared with article vectors to return candidates that still need checking.',
      }),
    ],
    passingScore: 70,
  },
}
