import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l06',
    chapter: 1,
    lesson: 6,
    title: 'Framing as an ML Task',
    subtitle: 'How to decompose business problems into ML components — the bridge between requirements and architecture.',
    estimatedMinutes: 30,
    tags: ['ml-framing', 'decomposition', 'architecture'],
    prerequisites: ['ch01l05'],
  },
  blocks: [
    // ── 1. INTRO TEXT ──────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l06-intro',
      content: '## Framing the Problem as an ML Task\n\nAfter gathering requirements, the next critical skill is **framing the problem correctly**. A vague product ask like "build a chatbot" hides multiple ML tasks: intent classification, document retrieval, answer generation, safety filtering, quality evaluation. The way you decompose the problem determines your entire architecture.\n\nGetting this right is what separates senior engineers from junior ones in interviews. A junior engineer hears "build a chatbot" and immediately jumps to "we need GPT-4." A senior engineer decomposes the ask into 5-6 distinct ML tasks, defines the inputs and outputs for each, selects appropriate evaluation metrics, and then maps these tasks onto system components.\n\nThis lesson teaches you that decomposition skill systematically.',
    },

    // ── 2. ARCHITECTURE DIAGRAM: Product Ask to ML Tasks ──
    {
      type: 'architecture_diagram',
      id: 'ch01l06-decomposition-flow',
      title: 'From Product Ask to ML Tasks',
      caption: 'Every GenAI product decomposes into a combination of these core ML task types.',
      nodes: [
        { id: 'product-ask', label: 'Product Ask', type: 'client', x: 400, y: 0, description: 'The vague business requirement: "Build a chatbot", "Add AI search", etc.' },
        { id: 'task-decomp', label: 'Task Decomposition', type: 'gateway', x: 400, y: 100, description: 'Break the product ask into discrete ML sub-tasks.', highlight: true },
        { id: 'classification', label: 'Classification', type: 'service', x: 100, y: 220, description: 'Map inputs to discrete categories (intent, routing, moderation).' },
        { id: 'retrieval', label: 'Retrieval', type: 'service', x: 250, y: 220, description: 'Find relevant information from a corpus (RAG, search).' },
        { id: 'generation', label: 'Generation', type: 'model_server', x: 400, y: 220, description: 'Produce new content from context (LLM inference).' },
        { id: 'ranking', label: 'Ranking', type: 'service', x: 550, y: 220, description: 'Order or score items by relevance or quality.' },
        { id: 'evaluation', label: 'Evaluation', type: 'service', x: 400, y: 340, description: 'Assess quality, faithfulness, safety of outputs.' },
        { id: 'architecture', label: 'System Architecture', type: 'storage', x: 400, y: 440, description: 'The resulting component-level design driven by task choices.' },
      ],
      edges: [
        { from: 'product-ask', to: 'task-decomp', label: 'Decompose' },
        { from: 'task-decomp', to: 'classification', label: 'Task 1' },
        { from: 'task-decomp', to: 'retrieval', label: 'Task 2' },
        { from: 'task-decomp', to: 'generation', label: 'Task 3' },
        { from: 'task-decomp', to: 'ranking', label: 'Task 4' },
        { from: 'classification', to: 'evaluation', style: 'dashed' },
        { from: 'retrieval', to: 'evaluation', style: 'dashed' },
        { from: 'generation', to: 'evaluation', style: 'dashed' },
        { from: 'ranking', to: 'evaluation', style: 'dashed' },
        { from: 'evaluation', to: 'architecture', label: 'Drives design' },
      ],
    },

    // ── 3. TEXT: ML Task Taxonomy ──────────────────────────
    {
      type: 'text',
      id: 'ch01l06-taxonomy-intro',
      content: '## The ML Task Taxonomy\n\nIn GenAI systems, almost every problem can be broken down into combinations of **5 core task types**:\n\n1. **Classification** -- Mapping inputs to discrete categories\n2. **Retrieval** -- Finding relevant information from a corpus\n3. **Generation** -- Producing new content from context\n4. **Ranking / Scoring** -- Ordering or scoring items by relevance\n5. **Transformation** -- Converting data from one structured form to another\n\nEvery product you are asked to design in an interview -- chatbots, search engines, recommendation systems, content moderation pipelines -- is some combination of these five. Master them, and you can decompose any product ask on the spot.',
    },

    // ── 4. STEP-THROUGH: The 5 Core ML Task Types ─────────
    {
      type: 'step_through',
      id: 'ch01l06-five-tasks',
      title: 'The 5 Core ML Task Types',
      steps: [
        {
          label: 'Classification',
          description: 'Classification maps inputs to **discrete categories**. It is the workhorse of routing, filtering, and labeling in GenAI systems.\n\nCommon examples:\n- **Intent detection**: Is the user asking about billing, returns, or technical support?\n- **Content moderation**: Is this text safe, toxic, or borderline?\n- **Query routing**: Should this go to the simple FAQ bot or the complex RAG pipeline?\n- **Language detection**: Is this query in English, Spanish, or Mandarin?\n\nClassification models are typically fast, cheap, and interpretable -- making them ideal first-stage components.',
          diagram: 'Input: "I want to return my order"\n    |\n    v\n+------------------+\n|   Classifier     |\n| (fine-tuned BERT |\n|  or LLM prompt)  |\n+------------------+\n    |\n    v\nIntent: RETURN_ORDER (0.94)\n        TRACK_ORDER  (0.03)\n        GENERAL_HELP (0.03)',
        },
        {
          label: 'Retrieval',
          description: 'Retrieval finds **relevant information from a corpus**. It is the foundation of RAG (Retrieval-Augmented Generation) and all search-based systems.\n\nCommon examples:\n- **Document search for RAG**: Find the most relevant knowledge base articles for a user query\n- **Similar question lookup**: Has this question been answered before?\n- **Knowledge base search**: Surface relevant policies, procedures, or documentation\n- **Code search**: Find similar code snippets or function implementations\n\nRetrieval grounds generation in real data, reducing hallucination significantly.',
          diagram: 'Query: "How do I reset my password?"\n    |\n    v\n+-------------------+\n| Embedding Model   |  -->  query vector [0.12, -0.34, ...]\n+-------------------+\n    |\n    v\n+-------------------+\n| Vector DB:        |\n| ANN Search        |\n| (HNSW / IVF)      |\n+-------------------+\n    |\n    v\nTop-K documents:\n  1. "Password Reset Guide"      (0.92)\n  2. "Account Security FAQ"      (0.87)\n  3. "Login Troubleshooting"     (0.81)',
        },
        {
          label: 'Generation',
          description: 'Generation produces **new content from context**. This is the core LLM capability -- autoregressive text generation.\n\nCommon examples:\n- **Answer generation**: Synthesize a response from retrieved documents\n- **Code completion**: Continue or generate code from a prompt\n- **Summarization**: Condense long documents into key points\n- **Translation**: Convert text between languages\n- **Creative writing**: Draft emails, marketing copy, stories\n\nGeneration is the most powerful but also the most expensive and hardest-to-evaluate task type.',
          diagram: 'System prompt + Retrieved docs + User query\n    |\n    v\n+----------------------------------+\n|  LLM: Autoregressive Generation  |\n|  (GPT-4 / Claude / LLaMA)       |\n+----------------------------------+\n    |\n    v\nToken -> Token -> Token -> ... -> [EOS]\n    |\n    v\n"To reset your password, go to\n Settings > Security > Reset Password.\n Click the link in your email..."',
        },
        {
          label: 'Ranking / Scoring',
          description: 'Ranking **orders or scores items by relevance** or quality. It is the quality amplifier that sits between retrieval and generation.\n\nCommon examples:\n- **Reranking search results**: Use a cross-encoder to rescore the top-K from retrieval\n- **Response quality scoring**: Rate generated answers on helpfulness, safety, accuracy\n- **Relevance filtering**: Drop candidates below a quality threshold\n- **Best-of-N sampling**: Generate N responses, score them, return the best\n\nRanking often provides the highest ROI for quality improvement with minimal added complexity.',
          diagram: 'Candidate answers: [A, B, C, D]\n    |\n    v\n+---------------------------+\n|  Cross-Encoder Reranker   |\n|  (query, candidate) pairs |\n+---------------------------+\n    |\n    v\nScored: B (0.95) > A (0.82) > D (0.61) > C (0.34)\n    |\n    v\nReturn top-1: B',
        },
        {
          label: 'Transformation',
          description: 'Transformation converts **data from one structured form to another**. Unlike generation (which is open-ended), transformation has a well-defined target format.\n\nCommon examples:\n- **Text-to-SQL**: Convert natural language questions into SQL queries\n- **Text-to-image**: Generate images from text descriptions (Stable Diffusion, DALL-E)\n- **Speech-to-text**: Transcribe audio to text (Whisper)\n- **Structured extraction**: Pull entities, dates, amounts from unstructured text into JSON\n- **Format conversion**: Markdown to HTML, JSON to YAML, etc.\n\nTransformation tasks benefit from constrained decoding and output validation.',
          diagram: 'Input: "Show me sales for Q3 2024"\n    |\n    v\n+---------------------+\n|  Text-to-SQL Model  |\n|  (fine-tuned LLM    |\n|   or specialized)   |\n+---------------------+\n    |\n    v\nSELECT SUM(amount)\nFROM sales\nWHERE quarter = \'Q3\'\n  AND year = 2024;',
        },
      ],
    },

    // ── 5. TEXT: The Decomposition Framework ───────────────
    {
      type: 'text',
      id: 'ch01l06-framework',
      content: '## The Decomposition Framework\n\nWhen you hear a product ask in an interview, follow this **3-step process**:\n\n### Step 1: Identify the End-to-End User Flow\nWalk through what the user actually does. "The user types a query... the system shows results... the user clicks one..."\n\n### Step 2: Map Each Step to an ML Task Type\nFor each step in the user flow, ask: "What ML task is happening here?" Is the system classifying? Retrieving? Generating? Ranking? Transforming?\n\n### Step 3: Define Inputs, Outputs, and Evaluation Metrics\nFor each ML task, specify:\n- **Input**: What data does this task receive?\n- **Output**: What does it produce?\n- **Evaluation metric**: How do we know if it is working well?\n\nThis 3-step framework turns a vague product ask into a concrete, implementable architecture. It is the single most important skill in a GenAI system design interview.',
    },

    // ── 6. ARCHITECTURE DIAGRAM: Chatbot Decomposition ────
    {
      type: 'architecture_diagram',
      id: 'ch01l06-chatbot-decomp',
      title: 'Example: Decomposing a Customer Support Chatbot',
      caption: 'A customer support chatbot involves at least 6 distinct ML tasks working in sequence.',
      nodes: [
        { id: 'user-query', label: 'User Query', type: 'client', x: 400, y: 0, description: 'The raw user input: "I want to return my order #12345"' },
        { id: 'intent-clf', label: 'Intent Classifier', type: 'service', x: 400, y: 80, description: 'Classify intent: returns, billing, tech support, general.' },
        { id: 'query-router', label: 'Query Router', type: 'gateway', x: 400, y: 160, description: 'Route to the appropriate handling pipeline based on intent and complexity.', highlight: true },
        { id: 'faq-retrieval', label: 'FAQ Retrieval', type: 'service', x: 150, y: 260, description: 'Simple lookups: vector search over FAQ database.' },
        { id: 'knowledge-rag', label: 'Knowledge RAG', type: 'service', x: 400, y: 260, description: 'Complex queries: retrieve docs + generate answer with LLM.' },
        { id: 'human-escalation', label: 'Human Escalation', type: 'custom', x: 650, y: 260, description: 'Edge cases beyond AI capability: route to human agent.' },
        { id: 'answer-gen', label: 'Answer Generator', type: 'model_server', x: 275, y: 360, description: 'LLM generates response from retrieved context.' },
        { id: 'safety-filter', label: 'Safety Filter', type: 'service', x: 275, y: 440, description: 'Check for toxic, harmful, or policy-violating content.' },
        { id: 'quality-scorer', label: 'Quality Scorer', type: 'service', x: 275, y: 520, description: 'Score response quality: relevance, helpfulness, accuracy.' },
        { id: 'response', label: 'Response', type: 'client', x: 400, y: 610, description: 'The final answer delivered to the user.' },
      ],
      edges: [
        { from: 'user-query', to: 'intent-clf', label: 'Raw text' },
        { from: 'intent-clf', to: 'query-router', label: 'Intent + confidence' },
        { from: 'query-router', to: 'faq-retrieval', label: 'Simple' },
        { from: 'query-router', to: 'knowledge-rag', label: 'Complex' },
        { from: 'query-router', to: 'human-escalation', label: 'Escalate' },
        { from: 'faq-retrieval', to: 'answer-gen', label: 'FAQ docs' },
        { from: 'knowledge-rag', to: 'answer-gen', label: 'Retrieved context' },
        { from: 'answer-gen', to: 'safety-filter', label: 'Draft response' },
        { from: 'safety-filter', to: 'quality-scorer', label: 'Filtered response' },
        { from: 'quality-scorer', to: 'response', label: 'Scored response' },
        { from: 'human-escalation', to: 'response', label: 'Human reply', style: 'dashed' },
      ],
    },

    // ── 7. STEP-THROUGH: Decomposing an AI Search Engine ──
    {
      type: 'step_through',
      id: 'ch01l06-search-decomp',
      title: 'Worked Example: Decomposing an AI Search Engine',
      steps: [
        {
          label: 'Step 1: User Flow',
          description: 'First, walk through what the user actually does:\n\n1. User types a query ("best noise-cancelling headphones under $200")\n2. System shows a list of results with AI-generated summaries\n3. User scans summaries, clicks one for full details\n4. System shows detailed page with highlighted relevant sections\n\nEach of these steps implies one or more ML tasks working behind the scenes.',
          diagram: '+--------+     +-----------+     +----------+     +----------+\n|  User  | --> |  Search   | --> |  Results | --> |  Detail  |\n| types  |     |  results  |     |  with AI |     |  page    |\n| query  |     |  appear   |     | summaries|     |  view    |\n+--------+     +-----------+     +----------+     +----------+\n    |               |                 |                 |\n    v               v                 v                 v\n  [Query         [Retrieval       [Generation      [Highlight\n  Understanding]  + Ranking]       + Ranking]       = Retrieval]',
        },
        {
          label: 'Step 2: Query Understanding (Classification)',
          description: 'The first ML task is understanding what the user wants.\n\n- **Intent detection**: Is this a product search, informational query, or navigational query?\n- **Query expansion**: Add synonyms and related terms to improve recall\n- **Language detection**: Route to language-specific indexes\n- **Entity extraction**: Pull out key entities (product type, price range, brand)\n\nThis is primarily a **Classification + Transformation** task.',
          diagram: 'User query: "best noise-cancelling headphones under $200"\n    |\n    v\n+---------------------------+\n|   Query Understanding     |\n|   Pipeline                |\n+---------------------------+\n    |          |          |\n    v          v          v\n[Intent]   [Entities]  [Expansion]\n product    headphones   + "ANC"\n search     < $200       + "over-ear"\n                         + "wireless"',
        },
        {
          label: 'Step 3: Document Retrieval',
          description: 'Next, find relevant documents using a **hybrid search** approach that combines dense (semantic) and sparse (keyword) retrieval.\n\n- **Dense retrieval**: Embed the query, search a vector index (HNSW) for semantically similar documents\n- **Sparse retrieval**: BM25 keyword matching for exact term matches\n- **Hybrid fusion**: Combine scores (Reciprocal Rank Fusion) for best of both\n- **Filtering**: Apply metadata filters (price < $200, in-stock, etc.)\n\nThis is the **Retrieval** task type.',
          diagram: 'Expanded query\n    |\n    +------------------+------------------+\n    |                                     |\n    v                                     v\n+----------------+               +----------------+\n| Dense Search   |               | Sparse Search  |\n| (Embeddings +  |               | (BM25 keyword  |\n|  HNSW index)   |               |  matching)     |\n+----------------+               +----------------+\n    |                                     |\n    v                                     v\n  Top 100 by                        Top 100 by\n  semantic sim.                     keyword match\n    |                                     |\n    +------------------+------------------+\n                       |\n                       v\n              +------------------+\n              | Reciprocal Rank  |\n              | Fusion (RRF)     |\n              +------------------+\n                       |\n                       v\n              Top 50 candidates',
        },
        {
          label: 'Step 4: Reranking (Ranking)',
          description: 'The retrieval stage optimizes for recall (find everything relevant). The reranker optimizes for **precision** (put the best results at the top).\n\nA cross-encoder model takes each (query, document) pair and scores their relevance. This is more accurate than embedding similarity but too slow to run on the full corpus -- hence the two-stage approach.\n\nThis is the **Ranking** task type.',
          diagram: 'Top 50 from retrieval\n    |\n    v\n+----------------------------+\n| Cross-Encoder Reranker     |\n| Score each (query, doc)    |\n| pair independently         |\n+----------------------------+\n    |\n    v\nReranked results:\n  #1  Sony WH-1000XM5 review    (0.97)\n  #2  Bose QC45 comparison      (0.94)\n  #3  Budget ANC guide 2024     (0.91)\n  #4  Headphone buying guide    (0.85)\n  ...\n  #50 Bluetooth speaker review  (0.12)  <-- filtered out\n    |\n    v\nTop 10 sent to generation',
        },
        {
          label: 'Step 5: Answer Generation',
          description: 'Now we generate an AI summary from the top-ranked results. The LLM receives:\n- The original query\n- The top-K reranked documents as context\n- A system prompt specifying the output format\n\nThe model synthesizes a coherent summary with citations back to sources.\n\nThis is the **Generation** task type (specifically, RAG-based generation).',
          diagram: '+------------------------------------------+\n| System: You are a search assistant.      |\n| Summarize the top results for the user.  |\n| Cite sources with [1], [2], etc.         |\n+------------------------------------------+\n    +\n+------------------------------------------+\n| Context: [Doc 1] Sony WH-1000XM5...     |\n|          [Doc 2] Bose QC45...            |\n|          [Doc 3] Budget ANC guide...     |\n+------------------------------------------+\n    +\n+------------------------------------------+\n| Query: "best noise-cancelling headphones |\n|         under $200"                      |\n+------------------------------------------+\n    |\n    v\n+------------------------------------------+\n|             LLM Generation               |\n+------------------------------------------+\n    |\n    v\n"The top picks for noise-cancelling\n headphones under $200 are the Sony\n WH-1000XM4 [1] and Bose QC45 [2]..."',
        },
        {
          label: 'Step 6: Evaluation Pipeline',
          description: 'Finally, we need to evaluate the system end-to-end. Each ML task gets its own metrics:\n\n- **Query understanding**: Classification accuracy, entity extraction F1\n- **Retrieval**: Recall@K, MRR (Mean Reciprocal Rank)\n- **Reranking**: NDCG@10, MAP (Mean Average Precision)\n- **Generation**: Faithfulness (does it match sources?), relevance, fluency\n- **End-to-end**: User satisfaction (clicks, dwell time, explicit feedback)\n\nThis is the **Evaluation** layer -- not an ML task type itself, but a critical system component.',
          diagram: '+----------------+  +----------------+  +----------------+\n| Query          |  | Retrieval      |  | Reranking      |\n| Understanding  |  | Metrics        |  | Metrics        |\n|                |  |                |  |                |\n| Accuracy: 94%  |  | Recall@50: 87% |  | NDCG@10: 0.82  |\n| Entity F1: 91% |  | MRR: 0.76      |  | MAP: 0.79       |\n+----------------+  +----------------+  +----------------+\n        \\                  |                   /\n         v                 v                  v\n       +-------------------------------------+\n       |        End-to-End Metrics            |\n       |                                     |\n       |  Faithfulness:    0.93               |\n       |  Relevance:       0.88               |\n       |  User Satisfaction (CSAT): 4.2/5     |\n       |  Click-through Rate: 34%             |\n       +-------------------------------------+',
        },
      ],
    },

    // ── 8. COMPARISON TABLE: When to Use Each ML Task Type ─
    {
      type: 'comparison_table',
      id: 'ch01l06-task-comparison',
      title: 'When to Use Each ML Task Type',
      dimension: 'ML Task Type',
      options: [
        {
          name: 'Classification',
          description: 'Map inputs to discrete categories. The first stage of most pipelines -- fast, cheap, and interpretable.',
          pros: [
            'Fast inference (milliseconds)',
            'Highly interpretable -- confidence scores per class',
            'Cheap to serve (small models, CPUs often sufficient)',
            'Well-understood evaluation (accuracy, F1, precision, recall)',
          ],
          cons: [
            'Limited to predefined categories -- cannot handle novel classes without retraining',
            'Requires labeled training data for each category',
            'Binary or multi-class only -- does not produce rich outputs',
          ],
          bestFor: 'Routing, filtering, labeling, content moderation, intent detection',
          metrics: {
            'Typical latency': '<10ms',
            'Typical model': 'Fine-tuned BERT, logistic regression, or LLM prompt',
            'Key metric': 'F1 score',
          },
        },
        {
          name: 'Retrieval',
          description: 'Find relevant information from a corpus. The foundation of RAG and all search-based systems.',
          pros: [
            'Grounds output in real data -- reduces hallucination',
            'Scales to billions of documents with ANN indexes',
            'Results are traceable -- you can cite sources',
            'Works with any domain if you have the documents',
          ],
          cons: [
            'Requires maintained index -- stale data = bad results',
            'Embedding quality is critical -- bad embeddings = irrelevant results',
            'Top-K cutoff means some relevant docs may be missed',
            'Index building and updates add operational complexity',
          ],
          bestFor: 'RAG pipelines, search engines, FAQ systems, knowledge bases',
          metrics: {
            'Typical latency': '20-100ms',
            'Typical model': 'Bi-encoder (e5, BGE) + HNSW index',
            'Key metric': 'Recall@K, MRR',
          },
        },
        {
          name: 'Generation',
          description: 'Produce new content from context. The core LLM capability -- powerful but expensive.',
          pros: [
            'Extremely flexible -- handles open-ended tasks',
            'Can synthesize information from multiple sources',
            'Produces natural, fluent output',
            'Adapts to diverse formats (prose, code, JSON, etc.)',
          ],
          cons: [
            'Expensive -- $1-30 per 1M tokens for frontier models',
            'May hallucinate -- generates plausible but incorrect content',
            'Hard to evaluate automatically -- subjective quality',
            'High latency -- seconds per response for long outputs',
          ],
          bestFor: 'Answer synthesis, content creation, summarization, translation',
          metrics: {
            'Typical latency': '1-10 seconds',
            'Typical model': 'GPT-4, Claude, LLaMA 3',
            'Key metric': 'Faithfulness, human eval',
          },
        },
        {
          name: 'Ranking / Scoring',
          description: 'Order or score items by relevance or quality. The quality amplifier that sits between retrieval and generation.',
          pros: [
            'Significantly improves result quality with minimal added complexity',
            'Cross-encoders are more accurate than bi-encoder similarity',
            'Can be used for best-of-N response selection',
            'Reusable across different retrieval sources',
          ],
          cons: [
            'Adds latency (50-200ms for reranking top-K)',
            'Requires training data (query-document relevance pairs)',
            'Cannot run on full corpus -- needs a retrieval stage first',
            'Cross-encoder models are heavier than bi-encoders',
          ],
          bestFor: 'Reranking search results, response quality scoring, relevance filtering',
          metrics: {
            'Typical latency': '50-200ms',
            'Typical model': 'Cross-encoder (ms-marco, Cohere Rerank)',
            'Key metric': 'NDCG, MAP',
          },
        },
      ],
    },

    // ── 9. DECISION TREE: How to Frame the Problem ────────
    {
      type: 'decision_tree',
      id: 'ch01l06-framing-tree',
      title: 'How Should You Frame This Problem?',
      caption: 'Use this decision tree to determine which ML task types to combine for a given product ask.',
      rootNodeId: 'root',
      nodes: [
        {
          id: 'root',
          question: 'What does the user need from the system?',
          options: [
            {
              label: 'A specific answer to a question',
              description: 'User asks a question and expects a factual, grounded response.',
              nextNodeId: 'answer-path',
              implication: 'This requires grounding the answer in real data to avoid hallucination.',
              pros: ['Clear success criteria', 'Measurable accuracy'],
              cons: ['Requires curated knowledge base', 'Hallucination risk is high'],
            },
            {
              label: 'Content creation (text, images, code)',
              description: 'User wants the system to generate new creative or functional content.',
              nextNodeId: 'creation-path',
              implication: 'Generation is core, but quality control is essential.',
              pros: ['High user value', 'Demonstrates AI capability'],
              cons: ['Hard to evaluate', 'Quality varies'],
            },
            {
              label: 'Categorization or routing',
              description: 'User input needs to be classified, triaged, or routed to the right handler.',
              nextNodeId: null,
              implication: 'Build a Classification pipeline. Use a fine-tuned small model or LLM-based classifier. May add retrieval for few-shot examples to improve accuracy on edge cases. Define clear category taxonomies and confidence thresholds for fallback routing.',
              pros: ['Fast and cheap to serve', 'Highly interpretable'],
              cons: ['Requires labeled data', 'Limited to predefined categories'],
            },
          ],
        },
        {
          id: 'answer-path',
          question: 'Do you have a knowledge base or document corpus?',
          options: [
            {
              label: 'Yes -- documents, FAQs, or structured data are available',
              description: 'You can ground the model in real, retrievable information.',
              nextNodeId: null,
              implication: 'Use RAG (Retrieval + Generation). Build a retrieval pipeline to fetch relevant documents, then generate answers grounded in retrieved context. Add a reranker for quality. This is the most common and effective pattern for factual Q&A systems.',
              pros: ['Reduces hallucination dramatically', 'Answers are traceable to sources'],
              cons: ['Index maintenance required', 'Retrieval quality bottlenecks overall quality'],
            },
            {
              label: 'No -- no existing knowledge base',
              description: 'The model must rely on its parametric knowledge.',
              nextNodeId: null,
              implication: 'Use Pure Generation with guardrails. Set conservative temperature, add confidence scoring, and implement abstention ("I don\'t have enough information to answer"). Add human-in-the-loop for high-stakes domains. Consider building a knowledge base as a priority.',
              pros: ['Simple architecture', 'No index to maintain'],
              cons: ['High hallucination risk', 'No source attribution possible'],
            },
          ],
        },
        {
          id: 'creation-path',
          question: 'How constrained is the output format?',
          options: [
            {
              label: 'Highly constrained (SQL, JSON, code, structured)',
              description: 'The output must conform to a specific syntax or schema.',
              nextNodeId: null,
              implication: 'Use Classification + Template-based Generation or Transformation. Constrained decoding (grammar-guided generation) ensures valid output. Validate the output programmatically (parse SQL, validate JSON). Consider fine-tuning on domain-specific examples for higher accuracy.',
              pros: ['Output is verifiable', 'Can validate programmatically'],
              cons: ['Requires output parsers', 'Fine-tuning may be needed'],
            },
            {
              label: 'Open-ended (creative text, images, conversation)',
              description: 'The output is free-form and subjective.',
              nextNodeId: null,
              implication: 'Use Generation with quality scoring (Ranking). Generate multiple candidates (best-of-N), score them with a quality model, and return the best. Add safety filtering and human evaluation for high-stakes content. Build feedback loops for continuous improvement.',
              pros: ['Maximum flexibility', 'Handles diverse requests'],
              cons: ['Hard to evaluate automatically', 'Quality is subjective'],
            },
          ],
        },
      ],
      summary: 'Most production GenAI systems combine 2-4 task types. The art is knowing which to combine and in what order.',
    },

    // ── 10. STEP-THROUGH: Inputs, Outputs, and Metrics ────
    {
      type: 'step_through',
      id: 'ch01l06-io-metrics',
      title: 'Defining Inputs, Outputs, and Metrics for Each Task Type',
      steps: [
        {
          label: 'Classification I/O/M',
          description: 'For every Classification task in your pipeline, define these three things clearly:\n\n**Input**: Raw text, features, or embeddings. Example: the user\'s query string.\n**Output**: A category label + confidence score. Example: intent = "RETURN_ORDER", confidence = 0.94.\n**Metrics**: Accuracy, Precision, Recall, F1 score. For multi-class, use macro-averaged or per-class metrics.\n\nIn an interview, stating these explicitly shows you understand the task formally, not just intuitively.',
          diagram: '+---------------------------------------------+\n|          CLASSIFICATION                     |\n+---------------------------------------------+\n| INPUT    | Raw text / features / embeddings  |\n|          | "I want to return my order"       |\n+----------+-----------------------------------+\n| OUTPUT   | Category + Confidence             |\n|          | RETURN_ORDER (0.94)               |\n+----------+-----------------------------------+\n| METRICS  | Accuracy, Precision, Recall, F1   |\n|          | Target: F1 > 0.90                 |\n+----------+-----------------------------------+',
        },
        {
          label: 'Retrieval I/O/M',
          description: 'Retrieval tasks need particularly careful metric definition because "relevant" is subjective.\n\n**Input**: Query embedding (dense vector) or query text (for sparse search).\n**Output**: Ranked list of documents with relevance scores.\n**Metrics**: Recall@K (did we find all relevant docs in top K?), MRR (Mean Reciprocal Rank -- how high is the first relevant result?), NDCG (Normalized Discounted Cumulative Gain -- are results in the right order?).\n\nFor RAG systems, Recall@K is often the most important -- if the right document is not retrieved, the LLM cannot generate a correct answer.',
          diagram: '+---------------------------------------------+\n|          RETRIEVAL                          |\n+---------------------------------------------+\n| INPUT    | Query embedding / query text      |\n|          | [0.12, -0.34, 0.78, ...]         |\n+----------+-----------------------------------+\n| OUTPUT   | Ranked documents + scores         |\n|          | [doc1 (0.92), doc2 (0.87), ...]   |\n+----------+-----------------------------------+\n| METRICS  | Recall@K, MRR, NDCG              |\n|          | Target: Recall@10 > 0.85          |\n+----------+-----------------------------------+',
        },
        {
          label: 'Generation I/O/M',
          description: 'Generation is the hardest task to evaluate because outputs are subjective and open-ended.\n\n**Input**: Prompt (system prompt + context + user query).\n**Output**: Generated text (the model\'s response).\n**Metrics**: Automated metrics (BLEU, ROUGE for overlap with references; BERTScore for semantic similarity). But the gold standard is **human evaluation** or **LLM-as-judge** for faithfulness, relevance, helpfulness, and safety.\n\nFor RAG, **faithfulness** (does the answer only use information from retrieved docs?) is often the most critical metric.',
          diagram: '+---------------------------------------------+\n|          GENERATION                         |\n+---------------------------------------------+\n| INPUT    | System prompt + Context + Query   |\n|          | "You are a helpful assistant..."  |\n+----------+-----------------------------------+\n| OUTPUT   | Generated text                    |\n|          | "To reset your password..."       |\n+----------+-----------------------------------+\n| METRICS  | BLEU, ROUGE, BERTScore            |\n|          | Faithfulness (LLM-as-judge)       |\n|          | Human eval: relevance, safety     |\n|          | Target: Faithfulness > 0.90       |\n+----------+-----------------------------------+',
        },
        {
          label: 'Ranking I/O/M',
          description: 'Ranking tasks are evaluated by how well they order items -- not just whether the right answer is present, but whether it is at the top.\n\n**Input**: A set of candidates + the query (for relevance scoring).\n**Output**: A scored and ordered list.\n**Metrics**: NDCG (measures ranking quality with position-aware discounting), MAP (Mean Average Precision -- precision at each relevant rank position), Pairwise accuracy (how often does the ranker correctly order a pair of items?).\n\nRanking is particularly valuable because it directly improves the user experience -- users only look at the top few results.',
          diagram: '+---------------------------------------------+\n|          RANKING                            |\n+---------------------------------------------+\n| INPUT    | Candidates + Query                |\n|          | [docA, docB, docC] + user query   |\n+----------+-----------------------------------+\n| OUTPUT   | Scored & ordered list             |\n|          | B(0.95) > A(0.82) > C(0.34)       |\n+----------+-----------------------------------+\n| METRICS  | NDCG, MAP, Pairwise accuracy      |\n|          | Target: NDCG@10 > 0.80            |\n+----------+-----------------------------------+',
        },
      ],
    },

    // ── 11. HINT: Interview Tip ───────────────────────────
    {
      type: 'hint',
      id: 'ch01l06-hint-user-flow',
      summary: 'Interview tip: Start with the user flow',
      content: 'Always decompose starting from what the user does, not from what technology you want to use.\n\nSay: "The user types a query, then the system needs to understand the intent, retrieve relevant documents, generate an answer, and score the quality."\n\nThis immediately reveals the ML tasks needed: Classification, Retrieval, Generation, Ranking.\n\nDO NOT say: "I would use GPT-4 with a vector database." That describes tools, not the problem. First frame the problem, then select tools.\n\nInterviewers reward candidates who show structured thinking over those who jump to implementation.',
    },

    // ── 12. INLINE QUIZ ───────────────────────────────────
    {
      type: 'inline_quiz',
      id: 'ch01l06-quiz-inline',
      question: {
        id: 'ch01l06-iq1',
        prompt: 'A customer support chatbot that routes users to the right department before generating answers involves which two primary ML task types?',
        type: 'multiple_choice',
        options: [
          'Classification and Generation',
          'Retrieval and Ranking',
          'Transformation and Classification',
          'Generation and Transformation',
        ],
        correctAnswer: 'Classification and Generation',
        explanation: 'The chatbot first classifies the user\'s intent to route them to the correct department (Classification), then generates an appropriate response (Generation). If using RAG, Retrieval would also be involved, but the two primary tasks described -- routing and generating answers -- map to Classification and Generation.',
      },
    },

    // ── 13. TEXT: Summary / Key Takeaways ─────────────────
    {
      type: 'text',
      id: 'ch01l06-summary',
      content: '## Key Takeaways\n\n- **Every GenAI product decomposes into combinations of 5 core ML task types**: Classification, Retrieval, Generation, Ranking, and Transformation. There is no GenAI product ask that cannot be broken down this way.\n\n- **Use the 3-step decomposition framework**: (1) Identify the end-to-end user flow, (2) Map each step to an ML task type, (3) Define inputs, outputs, and evaluation metrics for each task.\n\n- **Most production systems combine 2-4 task types in sequence.** A RAG chatbot uses Classification + Retrieval + Generation + Ranking. An AI search engine uses Classification + Retrieval + Ranking + Generation.\n\n- **Start from the user flow, not from technology.** "The user types a query..." immediately reveals the ML tasks. "I would use GPT-4..." reveals nothing about the problem structure.\n\n- **Define inputs, outputs, and evaluation metrics for every task.** This is what drives your architecture. Without clear I/O/M definitions, you are guessing at the design.\n\n- **This is the bridge between requirements and architecture.** Requirements tell you what to build. Framing tells you what ML tasks are needed. Architecture tells you how to implement those tasks. Framing is the critical middle step that most candidates skip.',
    },
  ],

  // ── END-OF-LESSON QUIZ ────────────────────────────────
  quiz: {
    id: 'ch01l06-quiz',
    lessonId: 'ch01l06',
    questions: [
      {
        id: 'ch01l06-q1',
        type: 'multiple_choice',
        prompt: 'Which ML task type is used for routing queries to different handlers?',
        options: [
          'Generation',
          'Retrieval',
          'Classification',
          'Transformation',
        ],
        correctIndex: 2,
        explanation: 'Classification maps inputs to discrete categories, making it ideal for routing queries to the appropriate handler based on intent, complexity, or topic.',
        points: 10,
      },
      {
        id: 'ch01l06-q2',
        type: 'multiple_choice',
        prompt: 'In a RAG system, which two task types are combined?',
        options: [
          'Classification + Ranking',
          'Retrieval + Generation',
          'Transformation + Classification',
          'Generation + Ranking',
        ],
        correctIndex: 1,
        explanation: 'RAG (Retrieval-Augmented Generation) combines Retrieval (finding relevant documents from a corpus) with Generation (synthesizing an answer from the retrieved context using an LLM).',
        points: 10,
      },
      {
        id: 'ch01l06-q3',
        type: 'fill_blank',
        prompt: 'The first step in decomposing a product ask is identifying the end-to-end _____ flow.',
        acceptedAnswers: ['user', 'User'],
        caseSensitive: false,
        explanation: 'Starting from the user flow ("The user types a query, then sees results, then...") naturally reveals the ML tasks needed at each step. This is more effective than starting from technology choices.',
        points: 10,
      },
      {
        id: 'ch01l06-q4',
        type: 'multiple_choice',
        prompt: 'Which metric measures retrieval quality at a specific cutoff?',
        options: [
          'BLEU score',
          'Accuracy',
          'Recall@K',
          'Perplexity',
        ],
        correctIndex: 2,
        explanation: 'Recall@K measures the fraction of relevant documents that appear in the top K results. It is the primary metric for retrieval systems, especially in RAG pipelines where missing a relevant document means the LLM cannot generate the correct answer.',
        points: 10,
      },
      {
        id: 'ch01l06-q5',
        type: 'fill_blank',
        prompt: 'A reranker uses a cross-_____ model to score candidate documents against the query.',
        acceptedAnswers: ['encoder', 'Encoder'],
        caseSensitive: false,
        explanation: 'Cross-encoder models take a (query, document) pair as joint input and produce a relevance score. Unlike bi-encoders (which encode query and document separately), cross-encoders can capture fine-grained interactions between the query and document tokens, making them more accurate for reranking.',
        points: 10,
      },
      {
        id: 'ch01l06-q6',
        type: 'multiple_choice',
        prompt: 'When the output needs to be highly constrained (e.g., SQL), which approach works best?',
        options: [
          'Pure generation with high temperature',
          'Classification + template-based generation',
          'Retrieval only',
          'Random sampling',
        ],
        correctIndex: 1,
        explanation: 'For highly constrained outputs like SQL, combining Classification (to understand the query type) with template-based or constrained generation ensures the output conforms to the required syntax. Constrained decoding and output validation further guarantee correctness.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
