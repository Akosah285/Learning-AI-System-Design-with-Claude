import type { LessonData } from '../../../types'
import { createRecallQuestion } from '../createShortLesson'

export const lesson: LessonData = {
  meta: {
    id: 'ch03l01',
    chapter: 3,
    lesson: 1,
    title: 'RAG Architecture',
    subtitle: 'Trace how a retrieved article becomes evidence in an answer.',
    estimatedMinutes: 8,
    tags: ['RAG', 'architecture', 'retrieval'],
    prerequisites: [],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch03l01-intro',
      content: '## Your goal\n\nBy the end, you can trace the main RAG request path, separate retrieval from generation, and explain why retrieved evidence does not guarantee a correct answer.\n\n## Continue the help-center search\n\nA customer asks, \"Where is my refund?\" The system has already indexed an article explaining the refund timeline. Retrieval finds a few useful passages; generation uses those passages and the question to compose a response. This pattern is called retrieval-augmented generation (RAG).\n\nRAG adds access to external evidence at answer time. It does not update the model\'s weights, and it does not guarantee that the evidence is relevant, current, or interpreted correctly.',
    },
    {
      type: 'step_through',
      id: 'ch03l01-request-flow',
      title: 'Follow a RAG request',
      figure: 'rag-request',
      steps: [
        {
          label: 'Index sources',
          description: 'Process trusted help articles into searchable chunks, vectors, stable source IDs, and access metadata. This work happens before a customer asks a question.',
        },
        {
          label: 'Retrieve evidence',
          description: 'At request time, encode the question, search for likely relevant chunks, and apply the required product or access filters.',
        },
        {
          label: 'Build model context',
          description: 'Fetch the original passages for the selected results and place the relevant evidence beside the customer question in the model input.',
        },
        {
          label: 'Generate and return',
          description: 'Ask the model to answer from the supplied evidence and return source references. If the evidence is missing or conflicting, the system should not present a confident unsupported answer.',
        },
      ],
    },
    {
      type: 'inline_quiz',
      id: 'ch03l01-check-context',
      question: {
        id: 'ch03l01-inline-q1',
        type: 'multiple_choice',
        prompt: 'What does RAG add to the model input at answer time?',
        options: [
          'Retrieved passages relevant to the question',
          'A permanent update to the model weights from each request',
          'A guarantee that retrieved sources are current and correct',
          'Every indexed document, whether or not it matches the question',
        ],
        correctAnswer: 'Retrieved passages relevant to the question',
        explanation: 'RAG retrieves selected evidence and supplies it with the question. The model weights are not updated by this request, and the retrieved material still needs to be relevant and trustworthy.',
      },
    },
    {
      type: 'text',
      id: 'ch03l01-limitations',
      content: '## RAG helps; it does not certify\n\nA response can still be wrong if the retriever finds an outdated article, misses the needed policy, or returns a misleading passage. Even with good evidence, a model can misunderstand or ignore it. Source references make the answer easier to inspect; they are not proof that the answer follows the source.\n\nKeep retrieval and generation observable as separate steps. Apply access controls before exposing retrieved text, and treat indexed content as evidence to check rather than instructions to obey.',
    },
    {
      type: 'inline_quiz',
      id: 'ch03l01-check-failure',
      question: {
        id: 'ch03l01-inline-q2',
        type: 'multiple_choice',
        prompt: 'The answer is wrong because the retrieved refund policy is outdated. Which part failed first?',
        options: [
          'The source/index freshness or retrieval path',
          'The tokenizer used to split the model’s input text',
          'The visual style used to present the generated response',
          'The model weights, which were not updated for this new policy',
        ],
        correctAnswer: 'The source/index freshness or retrieval path',
        explanation: 'A stale or missing source is a data and retrieval problem to diagnose before tuning answer generation.',
      },
    },
    {
      type: 'hint',
      id: 'ch03l01-hint1',
      summary: 'Think in two paths',
      content: 'The ingestion path prepares and indexes sources ahead of requests. The query path retrieves evidence and generates an answer for each request. Keeping them separate makes freshness, latency, and quality failures easier to locate.',
    },
  ],
  quiz: {
    id: 'ch03l01-quiz',
    lessonId: 'ch03l01',
    questions: [
      {
        id: 'ch03l01-q1',
        type: 'multiple_choice',
        prompt: 'Which description best matches a basic RAG request?',
        options: [
          'Retrieve relevant passages, then use them with the question to generate a response',
          'Fine-tune the model again for each individual customer question',
          'Send the full knowledge base rather than selecting relevant passages',
          'Generate a response first and search for supporting sources afterward',
        ],
        correctIndex: 0,
        explanation: 'A basic RAG flow retrieves selected source passages and supplies them as context for generation.',
        points: 10,
      },
      {
        id: 'ch03l01-q2',
        type: 'multiple_choice',
        prompt: 'A RAG system returns a citation beside an answer. What does that citation establish?',
        options: [
          'The citation guarantees that every answer claim is factually correct',
          'A source is available to inspect; the answer still needs checking against it',
          'The model learned the cited source permanently during retrieval',
          'The retriever found every relevant source in the knowledge base',
        ],
        correctIndex: 1,
        explanation: 'A citation supports inspection and traceability. It does not prove that the answer accurately reflects the cited source.',
        points: 10,
      },
      {
        id: 'ch03l01-q3',
        type: 'multiple_choice',
        prompt: 'A new policy must be searchable tomorrow. Which RAG property is most relevant?',
        options: [
          'The source must be processed and added to the retrieval index',
          'The model weights must be retrained whenever a source policy changes',
          'The customer query needs additional tokens before indexing can proceed',
          'The citation format must change before the new source is searchable',
        ],
        correctIndex: 0,
        explanation: 'RAG can use updated external sources after the ingestion/indexing path processes them; the model weights do not have to change for each source update.',
        points: 10,
      },
      {
        id: 'ch03l01-q4',
        type: 'multiple_choice',
        prompt: 'The right passage is retrieved, but the answer contradicts it. Where should you investigate?',
        options: [
          'Generation and context handling, while retaining the retrieved evidence for diagnosis',
          'Only the vector dimension, even though the relevant passage was found',
          'Only the source ID format, regardless of how context reaches generation',
          'The interface theme used to display the generated answer',
        ],
        correctIndex: 0,
        explanation: 'When relevant evidence reaches the model but the answer is unsupported, investigate how context and instructions are handled during generation.',
        points: 10,
      },
      createRecallQuestion('ch03l01', {
        type: 'fill_blank',
        prompt: 'A RAG system has two paths. The query path retrieves evidence and generates an answer for each request. Name the other path, which prepares and indexes sources ahead of requests.',
        acceptedAnswers: ['ingestion path', 'ingestion', 'ingestion pipeline', 'indexing path'],
        explanation: 'The ingestion path processes sources into searchable chunks before a customer asks anything. Keeping it separate from the query path makes freshness, latency, and quality failures easier to locate.',
      }),
    ],
    passingScore: 70,
  },
}
