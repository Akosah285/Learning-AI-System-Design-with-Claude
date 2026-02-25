import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l05',
    chapter: 1,
    lesson: 5,
    title: 'Requirements & Estimation',
    subtitle: 'Mastering the scoping phase — asking the right questions, defining constraints, and sizing GenAI systems.',
    estimatedMinutes: 30,
    tags: ['requirements', 'estimation', 'scoping'],
    prerequisites: ['ch01l04'],
  },
  blocks: [
    // ── BLOCK 1: INTRO ────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l05-intro',
      content: '## Requirements & Estimation\n\nThe scoping phase makes or breaks your interview. You have **5-8 minutes** to transform a vague prompt ("Design an AI-powered search engine") into a concrete set of requirements. This lesson teaches you how.\n\nCandidates who skip scoping and jump straight into drawing boxes on a whiteboard almost always fail. Why? Because they build the wrong system. They design a real-time system when batch was fine. They plan for 10M users when the interviewer had 1,000 in mind. They forget about cost constraints and propose a $500K/month architecture for a startup.\n\nGreat candidates treat the scoping phase as a **structured negotiation** with the interviewer. They ask precise questions, state explicit assumptions, and produce a one-paragraph "requirements doc" before drawing a single component.\n\nThis lesson covers three skills:\n1. **Clarifying requirements** — the art of asking the right questions\n2. **Functional vs non-functional requirements** — what the system does vs how well it performs\n3. **Back-of-envelope estimation** — sizing your system with quick math',
    },

    // ── BLOCK 2: ARCHITECTURE DIAGRAM — REQUIREMENTS FLOW ──
    {
      type: 'architecture_diagram',
      id: 'ch01l05-req-flow',
      title: 'The Requirements Gathering Flow',
      caption: 'A visual map of the scoping process — from the interviewer\'s initial prompt to the start of your system design.',
      nodes: [
        {
          id: 'prompt',
          label: 'Interviewer Prompt',
          type: 'client',
          x: 50,
          y: 200,
          description: 'The vague, open-ended problem statement (e.g., "Design an AI-powered search engine").',
          highlight: true,
        },
        {
          id: 'questions',
          label: 'Clarifying Questions',
          type: 'gateway',
          x: 250,
          y: 200,
          description: 'You ask 5-10 targeted questions to narrow scope, identify users, define scale, and surface constraints.',
        },
        {
          id: 'func-reqs',
          label: 'Functional Reqs',
          type: 'service',
          x: 500,
          y: 80,
          description: 'What the system does: features, inputs, outputs, user flows.',
        },
        {
          id: 'nonfunc-reqs',
          label: 'Non-Functional Reqs',
          type: 'service',
          x: 500,
          y: 200,
          description: 'How well the system performs: latency, throughput, availability, cost.',
        },
        {
          id: 'model-reqs',
          label: 'Model Reqs',
          type: 'service',
          x: 500,
          y: 320,
          description: 'GenAI-specific: accuracy, hallucination tolerance, modality, context window needs.',
        },
        {
          id: 'constraints-doc',
          label: 'Constraints Doc',
          type: 'storage',
          x: 750,
          y: 200,
          description: 'A concise summary of all requirements and assumptions — your "contract" with the interviewer.',
        },
        {
          id: 'estimation',
          label: 'Estimation',
          type: 'service',
          x: 950,
          y: 200,
          description: 'Back-of-envelope math: QPS, storage, cost, GPU needs. Validates your requirements are feasible.',
        },
        {
          id: 'design-phase',
          label: 'Design Phase',
          type: 'custom',
          x: 1150,
          y: 200,
          description: 'Now — and only now — you start drawing the architecture.',
          highlight: true,
        },
      ],
      edges: [
        { from: 'prompt', to: 'questions', label: 'Ask questions', animated: true },
        { from: 'questions', to: 'func-reqs', label: 'What it does' },
        { from: 'questions', to: 'nonfunc-reqs', label: 'How well' },
        { from: 'questions', to: 'model-reqs', label: 'AI-specific' },
        { from: 'func-reqs', to: 'constraints-doc' },
        { from: 'nonfunc-reqs', to: 'constraints-doc' },
        { from: 'model-reqs', to: 'constraints-doc' },
        { from: 'constraints-doc', to: 'estimation', label: 'Validate feasibility', animated: true },
        { from: 'estimation', to: 'design-phase', label: 'Start designing', animated: true },
      ],
    },

    // ── BLOCK 3: TEXT — FUNCTIONAL vs NON-FUNCTIONAL ────────
    {
      type: 'text',
      id: 'ch01l05-func-nonfunc',
      content: '## Functional vs Non-Functional Requirements\n\n**Functional requirements** define *what the system does*:\n- "The system answers user questions based on uploaded documents."\n- "Users can upload PDFs and the system extracts and indexes their content."\n- "The system supports multi-turn conversations with context memory."\n\n**Non-functional requirements** define *how well the system performs*:\n- "Response latency under 2 seconds for 95th percentile."\n- "99.9% availability (less than 8.7 hours downtime per year)."\n- "Monthly infrastructure cost under $50K."\n- "Handle 1,000 queries per second at peak."\n\n**Model requirements** are unique to GenAI system design:\n- "Hallucination rate below 5% on factual queries."\n- "Support 16K token context windows for long documents."\n- "Model must support both English and Spanish."\n- "Responses must cite source documents."\n\nIn interviews, candidates often list functional requirements well but forget non-functional and model requirements entirely. The best candidates surface all three categories in scoping.',
    },

    // ── BLOCK 4: STEP-THROUGH — REQUIREMENTS TEMPLATE ───────
    {
      type: 'step_through',
      id: 'ch01l05-req-template',
      title: 'The Requirements Gathering Template',
      steps: [
        {
          label: 'Step 1: Users & Scale',
          description: 'Start with WHO uses the system and HOW MANY. This immediately constrains your architecture.\n\nKey questions:\n- Who are the users? (consumers, enterprise, internal teams)\n- How many monthly active users (MAU)?\n- What is the expected queries per user per day?\n- What is the geographic distribution?\n\nExample: "Let me confirm — this is a B2B SaaS product serving ~10,000 enterprise users, each making roughly 50 queries per day, primarily in North America?"',
          diagram: '┌─────────────────────────────────────────────────┐\n│              USER FUNNEL                        │\n│                                                 │\n│   Total Users (MAU)     10,000,000              │\n│         │                                       │\n│         ▼                                       │\n│   Active Users (DAU)     1,000,000  (10%)       │\n│         │                                       │\n│         ▼                                       │\n│   Queries/User/Day            5                 │\n│         │                                       │\n│         ▼                                       │\n│   Total Queries/Day    5,000,000                │\n│         │                                       │\n│         ▼                                       │\n│   Average QPS               ~58                 │\n│         │                                       │\n│         ▼                                       │\n│   Peak QPS (3x)            ~174                 │\n└─────────────────────────────────────────────────┘',
        },
        {
          label: 'Step 2: Core Functionality',
          description: 'Identify the 3-5 most important things the system does. Don\'t try to list everything — focus on what drives the architecture.\n\nKey questions:\n- What is the primary user action? (ask a question, generate content, search, etc.)\n- What are the inputs? (text, images, documents, voice)\n- What are the outputs? (text, structured data, images, actions)\n- Are there any critical workflows? (upload, process, query, feedback)\n\nExample: "So the core flows are: (1) user uploads documents, (2) system chunks and embeds them, (3) user asks questions and gets answers grounded in those documents, (4) user gives thumbs up/down feedback. Is that right?"',
          diagram: '┌──────────┐     ┌──────────────┐     ┌──────────────┐\n│          │     │              │     │              │\n│  INPUT   │────▶│  PROCESSING  │────▶│   OUTPUT     │\n│          │     │              │     │              │\n├──────────┤     ├──────────────┤     ├──────────────┤\n│ - Text   │     │ - Embed      │     │ - Answer     │\n│ - PDFs   │     │ - Retrieve   │     │ - Citations  │\n│ - Images │     │ - Generate   │     │ - Confidence │\n│ - Voice  │     │ - Validate   │     │ - Actions    │\n└──────────┘     └──────────────┘     └──────────────┘\n                        │\n                        ▼\n               ┌──────────────┐\n               │   FEEDBACK   │\n               │  - Thumbs    │\n               │  - Flags     │\n               │  - Edits     │\n               └──────────────┘',
        },
        {
          label: 'Step 3: Latency & Performance',
          description: 'GenAI latency is one of the hardest constraints to meet. Clarify what "fast" means for this system.\n\nKey questions:\n- What is the acceptable time to first token (TTFT)?\n- Is streaming acceptable, or must the full response arrive at once?\n- What is the maximum acceptable end-to-end latency?\n- Are there batch/offline workflows where latency doesn\'t matter?\n\nExample: "For the chat interface, I\'ll target under 500ms TTFT with streaming, so total perceived latency is low even for long responses. For the document ingestion pipeline, batch processing with minutes of latency is fine."',
          diagram: '┌─────────────────────────────────────────────────────────┐\n│                  LATENCY TIMELINE                        │\n│                                                         │\n│  User sends query                                       │\n│  │                                                      │\n│  ├──── Retrieval ────┤  (50-200ms)                      │\n│  │                   │                                  │\n│  │                   ├── Model Load ──┤  (0-100ms)      │\n│  │                   │                │                 │\n│  │                   │                ├── TTFT          │\n│  │                   │                │  (200-800ms)    │\n│  │                   │                │                 │\n│  │                   │                ├─ Streaming ─────┤\n│  │                   │                │  tokens arrive  │\n│  │                   │                │  (2-10 sec)     │\n│  │                   │                │                 │\n│  ├────────────── Total E2E Latency ─────────────────────┤\n│  0ms              200ms           500ms            10sec │\n│                                                         │\n│  Target: TTFT < 500ms, Full response < 10s              │\n└─────────────────────────────────────────────────────────┘',
        },
        {
          label: 'Step 4: Accuracy & Quality',
          description: 'In GenAI design, accuracy is not just "does it work?" — it\'s a spectrum with measurable dimensions.\n\nKey questions:\n- What is the acceptable hallucination rate?\n- How do we evaluate quality? (human eval, LLM-as-judge, automated metrics)\n- Are there domains where errors are unacceptable? (medical, legal, financial)\n- Should the system cite sources? How do we verify citations?\n\nExample: "For a medical Q&A system, I\'d propose a hallucination target below 2%, mandatory source citations, and a human-review pipeline for any response with confidence below 0.8."',
          diagram: '┌─────────────────────────────────────────────┐\n│          QUALITY METRICS HIERARCHY           │\n│                                              │\n│              ┌──────────┐                    │\n│              │ Overall  │                    │\n│              │ Quality  │                    │\n│              └────┬─────┘                    │\n│         ┌─────────┼─────────┐                │\n│         ▼         ▼         ▼                │\n│    ┌─────────┐┌────────┐┌────────┐           │\n│    │Factual  ││Relevant││Complete│           │\n│    │Accuracy ││-ness   ││-ness   │           │\n│    └────┬────┘└───┬────┘└───┬────┘           │\n│         │         │         │                │\n│         ▼         ▼         ▼                │\n│    ┌─────────┐┌────────┐┌────────┐           │\n│    │Citation ││Context ││Answer  │           │\n│    │Fidelity ││Recall  ││Coverage│           │\n│    └─────────┘└────────┘└────────┘           │\n│                                              │\n│  Hallucination rate target: < 2-5%           │\n│  Citation accuracy target:  > 95%            │\n└──────────────────────────────────────────────┘',
        },
        {
          label: 'Step 5: Cost Constraints',
          description: 'GenAI is expensive. A single GPT-4 query can cost $0.03-0.10. At scale, costs explode. Always clarify budget.\n\nKey questions:\n- What is the acceptable cost per query?\n- What is the monthly infrastructure budget?\n- Is the trade-off between cost and quality discussed? (cheaper model for simple queries)\n- Who pays? (the end-user via subscription, the company absorbs it)\n\nExample: "At 5M queries/month with GPT-4, we\'re looking at ~$150K-500K/month in LLM API costs alone. Should I optimize for cost by routing simple queries to a smaller model?"',
          diagram: '┌─────────────────────────────────────────────┐\n│         COST BREAKDOWN PER QUERY             │\n│                                              │\n│  ┌───────────────────────────────────┐       │\n│  │     LLM Inference  (60-80%)       │       │\n│  │  $0.03 - $0.10 per query (GPT-4) │       │\n│  └───────────────────────────────────┘       │\n│  ┌─────────────────────────┐                 │\n│  │  Embedding/Retrieval    │                 │\n│  │  (5-15%)                │                 │\n│  │  $0.001 - $0.005       │                 │\n│  └─────────────────────────┘                 │\n│  ┌──────────────────┐                        │\n│  │  Infrastructure   │                       │\n│  │  (10-20%)        │                        │\n│  │  Compute, DB,    │                        │\n│  │  Storage, Network│                        │\n│  └──────────────────┘                        │\n│  ┌────────────┐                              │\n│  │  Storage   │                              │\n│  │  (2-5%)    │                              │\n│  └────────────┘                              │\n│                                              │\n│  Total: $0.03 - $0.12 per query              │\n│  At 5M queries/month: $150K - $600K          │\n└──────────────────────────────────────────────┘',
        },
        {
          label: 'Step 6: Data & Freshness',
          description: 'For RAG-based systems, the data pipeline is as important as the model. Clarify what data exists and how fresh it needs to be.\n\nKey questions:\n- How large is the document corpus? (thousands, millions, billions)\n- How often is the data updated? (real-time, daily, weekly, static)\n- What formats? (text, PDFs, HTML, databases, APIs)\n- Are there access control requirements? (user A can only see their docs)\n\nExample: "We have 500K documents, updated daily via a CMS feed. Each document averages 5 pages. I\'ll plan for a chunking + embedding pipeline that can process the daily delta in under 1 hour."',
          diagram: '┌─────────────────────────────────────────────────────┐\n│              DATA PIPELINE                           │\n│                                                     │\n│  ┌──────────┐    ┌───────────┐    ┌──────────────┐  │\n│  │  DATA    │    │           │    │              │  │\n│  │ SOURCES  │───▶│ INGESTION │───▶│  PROCESSING  │  │\n│  │          │    │           │    │              │  │\n│  ├──────────┤    ├───────────┤    ├──────────────┤  │\n│  │ - CMS    │    │ - Crawl   │    │ - Parse      │  │\n│  │ - APIs   │    │ - Stream  │    │ - Chunk      │  │\n│  │ - DBs    │    │ - Upload  │    │ - Clean      │  │\n│  │ - Files  │    │ - Webhook │    │ - Deduplicate│  │\n│  └──────────┘    └───────────┘    └──────┬───────┘  │\n│                                          │          │\n│                                          ▼          │\n│                                   ┌──────────────┐  │\n│                                   │   INDEXING    │  │\n│                                   │              │  │\n│                                   ├──────────────┤  │\n│                                   │ - Embed      │  │\n│                                   │ - Vector DB  │  │\n│                                   │ - Full-text  │  │\n│                                   │ - Metadata   │  │\n│                                   └──────────────┘  │\n│                                                     │\n│  Freshness:  Real-time │ Hourly │ Daily │ Static    │\n│  Corpus:     1K ──── 100K ──── 1M ──── 1B+ docs    │\n└─────────────────────────────────────────────────────┘',
        },
      ],
    },

    // ── BLOCK 5: COMPARISON TABLE — STRONG vs WEAK QUESTIONS ─
    {
      type: 'comparison_table',
      id: 'ch01l05-questions-compare',
      title: 'Strong vs Weak Clarifying Questions',
      dimension: 'Question Quality',
      options: [
        {
          name: 'Strong Clarifying Questions',
          description: 'Questions that drive architecture decisions, demonstrate domain knowledge, and are quantitative. They directly affect how you design the system.',
          pros: [
            'Immediately narrows the design space',
            'Shows the interviewer you think like a senior engineer',
            'Produces concrete numbers you can use in estimation',
            'Demonstrates domain expertise in GenAI',
            'Sets a clear scope that prevents wasted time',
          ],
          cons: [
            'Requires preparation and domain knowledge',
            'Can feel awkward if the interviewer hasn\'t thought about the answer',
          ],
          bestFor: 'Every interview — these should be your default approach.',
          metrics: {
            'Example 1': '"What is the expected QPS? Are we designing for 100 or 100K concurrent users?"',
            'Example 2': '"Should the system support streaming responses, or must the full answer arrive at once?"',
            'Example 3': '"What is the acceptable hallucination rate? Is this a high-stakes domain like medical or legal?"',
            'Example 4': '"Is the document corpus static or does it need real-time updates?"',
            'Example 5': '"Should we use a managed LLM API or self-host for data privacy?"',
          },
        },
        {
          name: 'Weak Clarifying Questions',
          description: 'Questions that are vague, irrelevant to architecture, or don\'t produce actionable constraints. They waste precious interview time.',
          pros: [
            'Easy to ask without preparation',
            'Sometimes buys time to think',
          ],
          cons: [
            'Does not constrain the design space',
            'Makes you appear junior or unprepared',
            'Wastes 5-8 minutes without producing usable requirements',
            'Interviewer may lose confidence in your abilities',
            'Leads to over-engineering or under-engineering',
          ],
          bestFor: 'Never — avoid these entirely.',
          metrics: {
            'Example 1': '"What technology stack should I use?" (too vague, that\'s YOUR job to decide)',
            'Example 2': '"Should it be scalable?" (obviously yes — this tells you nothing)',
            'Example 3': '"What programming language?" (irrelevant to system design)',
            'Example 4': '"Should the UI be nice?" (not a system design concern)',
            'Example 5': '"Can I use any database?" (vague, doesn\'t drive a decision)',
          },
        },
      ],
    },

    // ── BLOCK 6: STEP-THROUGH — GENAI-SPECIFIC REQUIREMENTS ──
    {
      type: 'step_through',
      id: 'ch01l05-genai-reqs',
      title: 'GenAI-Specific Requirements Candidates Often Miss',
      steps: [
        {
          label: 'Model Selection: API vs Self-Hosted',
          description: 'This is the single most impactful architectural decision in any GenAI system. It affects cost, latency, privacy, and operational complexity.\n\n**Managed API** (OpenAI, Anthropic, Google): Lower ops burden, best models, but data leaves your network, costs scale linearly with usage, and you have no control over model updates.\n\n**Self-hosted** (LLaMA, Mistral, Mixtral): Full data control, fixed costs, customizable, but requires GPU infrastructure, MLOps expertise, and the models are generally less capable.\n\nAlways ask: "Are there data privacy constraints that prevent us from using a third-party API?"',
          diagram: '┌───────────────────────────────────────────────────┐\n│         MODEL SELECTION DECISION FLOW              │\n│                                                   │\n│  "Can data leave our network?"                    │\n│         │                                         │\n│    ┌────┴────┐                                    │\n│    │  YES    │  NO                                │\n│    ▼         ▼                                    │\n│  ┌──────┐ ┌────────────┐                          │\n│  │ API  │ │ Self-Host  │                          │\n│  │      │ │            │                          │\n│  └──┬───┘ └─────┬──────┘                          │\n│     │           │                                 │\n│     ▼           ▼                                 │\n│  "Budget      "Team has                           │\n│   > $50K/mo?"  GPU ops?"                          │\n│     │           │                                 │\n│  ┌──┴──┐    ┌───┴───┐                             │\n│  │YES  │NO  │YES    │NO                           │\n│  ▼     ▼    ▼       ▼                             │\n│ GPT-4 GPT-  LLaMA   Managed                      │\n│ Claude 3.5   70B    GPU Cloud                     │\n│       Mini  Mixtral (Replicate,                   │\n│             8x22B   Anyscale)                     │\n└───────────────────────────────────────────────────┘',
        },
        {
          label: 'Context Window Requirements',
          description: 'The context window determines how much information the model can process in a single call. This directly affects your chunking strategy, retrieval design, and whether you need summarization pipelines.\n\nKey considerations:\n- Short context (4-8K tokens): Sufficient for simple Q&A, classification, or short-form generation.\n- Medium context (16-32K tokens): Handles multi-document retrieval, longer conversations.\n- Long context (128K-200K tokens): Full document analysis, long conversations, but costs and latency scale significantly.\n\nAlways ask: "How long are the documents the system needs to reason over?"',
          diagram: '┌─────────────────────────────────────────────────┐\n│         CONTEXT WINDOW REQUIREMENTS              │\n│                                                 │\n│  ┌─────────────────────────────────────────┐    │\n│  │  SHORT CONTEXT (4-8K tokens)            │    │\n│  │  Use cases:                             │    │\n│  │  - Simple Q&A                           │    │\n│  │  - Classification                       │    │\n│  │  - Short summaries                      │    │\n│  │  Strategy: Single-chunk retrieval       │    │\n│  └─────────────────────────────────────────┘    │\n│                                                 │\n│  ┌─────────────────────────────────────────┐    │\n│  │  MEDIUM CONTEXT (16-32K tokens)         │    │\n│  │  Use cases:                             │    │\n│  │  - Multi-document RAG                   │    │\n│  │  - Long conversations (10-20 turns)     │    │\n│  │  - Report generation                    │    │\n│  │  Strategy: Multi-chunk retrieval + rerank│   │\n│  └─────────────────────────────────────────┘    │\n│                                                 │\n│  ┌─────────────────────────────────────────┐    │\n│  │  LONG CONTEXT (128K-200K tokens)        │    │\n│  │  Use cases:                             │    │\n│  │  - Full document analysis               │    │\n│  │  - Entire codebase review               │    │\n│  │  - Very long conversations              │    │\n│  │  Strategy: Stuff whole doc, but costly   │    │\n│  │  WARNING: "Lost in the middle" problem   │    │\n│  └─────────────────────────────────────────┘    │\n└─────────────────────────────────────────────────┘',
        },
        {
          label: 'Retrieval Needs (RAG Pipeline)',
          description: 'Most GenAI systems need Retrieval-Augmented Generation (RAG). But the depth and complexity of the retrieval pipeline varies enormously.\n\nKey questions:\n- Does the system need to ground answers in specific documents? (Yes = RAG)\n- How large is the corpus? (determines vector DB scaling)\n- Is hybrid search needed? (semantic + keyword)\n- Do we need reranking? (improves precision at higher cost)\n\nAlways ask: "Does the model need access to external knowledge, or is its parametric knowledge sufficient?"',
          diagram: '┌─────────────────────────────────────────────────────┐\n│              RAG PIPELINE ARCHITECTURE                │\n│                                                     │\n│  User Query                                         │\n│      │                                              │\n│      ▼                                              │\n│  ┌──────────┐                                       │\n│  │  Embed   │  (query → vector)                     │\n│  │  Query   │                                       │\n│  └────┬─────┘                                       │\n│       │                                             │\n│       ├──────────────┬──────────────┐               │\n│       ▼              ▼              ▼               │\n│  ┌─────────┐   ┌──────────┐   ┌─────────┐          │\n│  │ Vector  │   │ Keyword  │   │Metadata │          │\n│  │ Search  │   │ Search   │   │ Filter  │          │\n│  │ (ANN)   │   │ (BM25)   │   │         │          │\n│  └────┬────┘   └────┬─────┘   └────┬────┘          │\n│       │             │              │                │\n│       └──────┬──────┘──────────────┘                │\n│              ▼                                      │\n│        ┌──────────┐                                 │\n│        │ Re-Rank  │  (cross-encoder scoring)        │\n│        └────┬─────┘                                 │\n│             ▼                                       │\n│       ┌───────────┐                                 │\n│       │  Top-K    │  (select best chunks)           │\n│       │  Chunks   │                                 │\n│       └─────┬─────┘                                 │\n│             ▼                                       │\n│       ┌───────────┐                                 │\n│       │  LLM      │  (generate grounded answer)     │\n│       │ Generate  │                                 │\n│       └───────────┘                                 │\n└─────────────────────────────────────────────────────┘',
        },
        {
          label: 'Evaluation Strategy',
          description: 'How do you measure if your GenAI system is working? This is the requirement candidates miss most often.\n\nWithout an evaluation strategy, you cannot:\n- Justify architecture decisions ("I chose model X because it scores 15% higher on our eval set")\n- Detect regressions when you update models or prompts\n- Compare different approaches objectively\n\nKey metrics:\n- Factual accuracy (% correct on known Q&A pairs)\n- Faithfulness (does the answer match the retrieved context?)\n- Relevance (did retrieval find the right documents?)\n- Hallucination rate (% of claims not supported by sources)\n- User satisfaction (thumbs up/down, NPS)',
          diagram: '┌─────────────────────────────────────────────────┐\n│           EVALUATION METRICS HIERARCHY            │\n│                                                 │\n│              ┌────────────────┐                  │\n│              │  System-Level  │                  │\n│              │   Metrics      │                  │\n│              └───────┬────────┘                  │\n│         ┌────────────┼────────────┐              │\n│         ▼            ▼            ▼              │\n│   ┌──────────┐ ┌──────────┐ ┌──────────┐        │\n│   │Retrieval │ │Generation│ │End-to-End│        │\n│   │ Quality  │ │ Quality  │ │ Quality  │        │\n│   └────┬─────┘ └────┬─────┘ └────┬─────┘        │\n│        │            │            │               │\n│        ▼            ▼            ▼               │\n│   - Recall@K   - Faithfulness  - User Satis.    │\n│   - Precision  - Fluency       - Task Success   │\n│   - MRR        - Halluc. Rate  - Latency P95    │\n│   - NDCG       - Citation Acc  - Cost/Query     │\n│                                                 │\n│   Offline Eval        Online Eval               │\n│   ────────────        ───────────               │\n│   - Golden sets       - A/B tests               │\n│   - LLM-as-judge      - User feedback           │\n│   - Human evals       - Regression monitors     │\n└─────────────────────────────────────────────────┘',
        },
        {
          label: 'Safety & Guardrails',
          description: 'Every production GenAI system needs input and output filtering. The depth of guardrails depends on the use case and risk profile.\n\nKey questions:\n- Is the system public-facing? (more guardrails needed)\n- What content must be blocked? (harmful, illegal, off-topic)\n- Do we need PII detection and redaction?\n- Should the system refuse certain types of requests?\n\nAlways ask: "What happens if the model generates harmful, offensive, or completely wrong output?"',
          diagram: '┌─────────────────────────────────────────────────┐\n│           SAFETY FILTER PIPELINE                 │\n│                                                 │\n│  User Input                                     │\n│      │                                          │\n│      ▼                                          │\n│  ┌──────────────┐                               │\n│  │ INPUT FILTER │                               │\n│  ├──────────────┤                               │\n│  │ - Prompt     │──── BLOCKED ───▶ [Reject]     │\n│  │   injection  │                               │\n│  │   detection  │                               │\n│  │ - PII redact │                               │\n│  │ - Toxicity   │                               │\n│  │   check      │                               │\n│  │ - Topic      │                               │\n│  │   filter     │                               │\n│  └──────┬───────┘                               │\n│         │ PASSED                                │\n│         ▼                                       │\n│  ┌──────────────┐                               │\n│  │   LLM CALL   │                               │\n│  └──────┬───────┘                               │\n│         │                                       │\n│         ▼                                       │\n│  ┌──────────────┐                               │\n│  │OUTPUT FILTER │                               │\n│  ├──────────────┤                               │\n│  │ - Halluc.    │──── FLAGGED ───▶ [Fallback]   │\n│  │   check      │                               │\n│  │ - Citation   │                               │\n│  │   verify     │                               │\n│  │ - Toxicity   │                               │\n│  │ - PII leak   │                               │\n│  │   detection  │                               │\n│  └──────┬───────┘                               │\n│         │ PASSED                                │\n│         ▼                                       │\n│  [Return to User]                               │\n└─────────────────────────────────────────────────┘',
        },
        {
          label: 'Multi-Turn Memory',
          description: 'If the system supports conversations (not just single-shot Q&A), you need a strategy for maintaining context across turns.\n\nKey questions:\n- How many turns of conversation should the system remember?\n- Should memory persist across sessions? (chat history)\n- Does the system need to handle coreference resolution? ("What about that one?" referring to a previous entity)\n- Is there a need for long-term user preferences?\n\nAlways ask: "Is this a single-turn system or does it need multi-turn conversation support?"',
          diagram: '┌─────────────────────────────────────────────────────┐\n│          MULTI-TURN CONVERSATION STATE               │\n│                                                     │\n│  Turn 1: "What is RAG?"                             │\n│    │                                                │\n│    ▼                                                │\n│  ┌─────────────────────────────────────┐            │\n│  │ Context Window:                     │            │\n│  │ [System Prompt]                     │            │\n│  │ [User: What is RAG?]               │            │\n│  │ [Assistant: RAG is...]             │            │\n│  └─────────────────────────────────────┘            │\n│    │                                                │\n│  Turn 2: "How does it reduce hallucinations?"       │\n│    │                                                │\n│    ▼                                                │\n│  ┌─────────────────────────────────────┐            │\n│  │ Context Window:                     │            │\n│  │ [System Prompt]                     │            │\n│  │ [Turn 1 Q&A]                       │            │\n│  │ [User: How does it reduce...]      │            │\n│  │ [Retrieved docs about RAG]         │            │\n│  │ [Assistant: RAG reduces...]        │            │\n│  └─────────────────────────────────────┘            │\n│    │                                                │\n│  Turn N: Context fills up...                        │\n│    │                                                │\n│    ▼                                                │\n│  ┌─────────────────────────────────────┐            │\n│  │ STRATEGIES:                         │            │\n│  │ 1. Sliding window (drop oldest)     │            │\n│  │ 2. Summarize + compress old turns   │            │\n│  │ 3. Store in external memory DB      │            │\n│  │ 4. Hybrid: recent turns full,       │            │\n│  │    older turns summarized           │            │\n│  └─────────────────────────────────────┘            │\n└─────────────────────────────────────────────────────┘',
        },
      ],
    },

    // ── BLOCK 7: HINT — 80/20 RULE ──────────────────────────
    {
      type: 'hint',
      id: 'ch01l05-hint-8020',
      summary: 'The 80/20 rule of scoping',
      content: 'You will never get perfect requirements in a 45-minute interview. Aim for the **top 5 requirements** that most heavily influence the architecture. For everything else, **state an explicit assumption** and move on.\n\nExample: "I\'ll assume the corpus is static for now — if it needs real-time updates, we\'d add a streaming ingestion pipeline, but I\'ll note that as a follow-up."\n\nThis shows the interviewer you are aware of the gap, have a plan if it matters, and are disciplined about time management. It is far better than spending 15 minutes trying to nail down every detail.',
    },

    // ── BLOCK 8: TEXT — BACK-OF-ENVELOPE ESTIMATION ──────────
    {
      type: 'text',
      id: 'ch01l05-estimation-intro',
      content: '## Back-of-Envelope Estimation\n\nWhy does estimation matter? Because **numbers keep you honest**. Without estimation:\n- You might propose 10 GPU nodes when 2 would suffice (wasting money)\n- You might plan for a single database when the data volume requires sharding\n- You might overlook that your LLM API bill would exceed $1M/month\n\nIn GenAI system design, the key numbers to estimate are:\n\n| Metric | Formula | Why It Matters |\n|--------|---------|----------------|\n| **QPS** | MAU x queries_per_user / seconds_in_month | Determines server count, load balancing |\n| **Tokens per query** | input_tokens + output_tokens | Drives LLM cost and latency |\n| **Cost per query** | (input_tokens x input_price + output_tokens x output_price) / 1M | Monthly budget planning |\n| **Embedding storage** | num_chunks x embedding_dim x bytes_per_float | Vector DB sizing |\n| **GPU memory** | model_params x bytes_per_param + KV cache | Self-hosting hardware planning |\n\n**Pro tip**: Always round to powers of 10 and use simple multiplication. The goal is order-of-magnitude accuracy, not precision. Is the answer closer to $10K/month or $1M/month? That is what matters.',
    },

    // ── BLOCK 9: ESTIMATION CALC — CHATBOT SIZING ────────────
    {
      type: 'estimation_calc',
      id: 'ch01l05-est-chatbot',
      title: 'Sizing a ChatBot Service',
      caption: 'Adjust the input fields to see how different assumptions change your infrastructure requirements and costs.',
      scenario: 'Estimate infrastructure requirements for a customer support chatbot handling 10M monthly users.',
      fields: [
        {
          id: 'mau',
          label: 'Monthly Active Users',
          unit: 'users',
          defaultValue: 10000000,
          placeholder: '10000000',
          hint: 'Total unique users per month',
        },
        {
          id: 'queries_per_user',
          label: 'Queries per User per Month',
          unit: 'queries',
          defaultValue: 20,
          placeholder: '20',
          hint: 'Average number of queries each user sends per month',
        },
        {
          id: 'input_tokens',
          label: 'Avg Input Tokens per Query',
          unit: 'tokens',
          defaultValue: 500,
          placeholder: '500',
          hint: 'Includes system prompt + user message + retrieved context',
        },
        {
          id: 'output_tokens',
          label: 'Avg Output Tokens per Query',
          unit: 'tokens',
          defaultValue: 300,
          placeholder: '300',
          hint: 'Average length of the generated response',
        },
        {
          id: 'input_cost_per_1M',
          label: 'Input Cost per 1M Tokens',
          unit: 'USD',
          defaultValue: 3,
          placeholder: '3',
          hint: 'e.g., $3/1M for GPT-4o, $15/1M for GPT-4',
        },
        {
          id: 'output_cost_per_1M',
          label: 'Output Cost per 1M Tokens',
          unit: 'USD',
          defaultValue: 15,
          placeholder: '15',
          hint: 'e.g., $15/1M for GPT-4o, $60/1M for GPT-4',
        },
      ],
      formulas: [
        {
          id: 'total_queries',
          label: 'Total Queries per Month',
          expression: 'mau * queries_per_user',
          unit: 'queries',
          expectedRange: { min: 100000000, max: 400000000 },
        },
        {
          id: 'qps',
          label: 'Average QPS',
          expression: 'mau * queries_per_user / 2592000',
          unit: 'queries/sec',
          expectedRange: { min: 30, max: 200 },
        },
        {
          id: 'peak_qps',
          label: 'Peak QPS (3x average)',
          expression: '3 * mau * queries_per_user / 2592000',
          unit: 'queries/sec',
          expectedRange: { min: 90, max: 600 },
        },
        {
          id: 'monthly_input_tokens',
          label: 'Total Input Tokens per Month',
          expression: 'mau * queries_per_user * input_tokens',
          unit: 'tokens',
          expectedRange: { min: 50000000000, max: 200000000000 },
        },
        {
          id: 'monthly_output_tokens',
          label: 'Total Output Tokens per Month',
          expression: 'mau * queries_per_user * output_tokens',
          unit: 'tokens',
          expectedRange: { min: 30000000000, max: 120000000000 },
        },
        {
          id: 'monthly_cost',
          label: 'Monthly LLM API Cost',
          expression: '(mau * queries_per_user * input_tokens * input_cost_per_1M / 1000000) + (mau * queries_per_user * output_tokens * output_cost_per_1M / 1000000)',
          unit: 'USD',
          expectedRange: { min: 100000, max: 2000000 },
        },
      ],
      explanation: 'With the default values (10M MAU, 20 queries/user), we get 200M queries/month, roughly 77 QPS average and 231 QPS at peak. The monthly LLM API cost is approximately $1.2M — this is why cost optimization (model routing, caching, smaller models for simple queries) is critical at scale. Even halving the output tokens or using a cheaper model can save hundreds of thousands of dollars per month.',
    },

    // ── BLOCK 10: ESTIMATION CALC — EMBEDDING STORAGE ────────
    {
      type: 'estimation_calc',
      id: 'ch01l05-est-embeddings',
      title: 'Embedding Storage Estimation',
      caption: 'Calculate how much storage your vector database needs for a RAG system.',
      scenario: 'Estimate vector database storage for a RAG system over a document corpus.',
      fields: [
        {
          id: 'num_docs',
          label: 'Number of Documents',
          unit: 'docs',
          defaultValue: 500000,
          placeholder: '500000',
          hint: 'Total documents in the corpus',
        },
        {
          id: 'chunks_per_doc',
          label: 'Chunks per Document',
          unit: 'chunks',
          defaultValue: 10,
          placeholder: '10',
          hint: 'Average number of chunks after splitting (depends on chunk size)',
        },
        {
          id: 'embedding_dim',
          label: 'Embedding Dimensions',
          unit: 'dimensions',
          defaultValue: 1536,
          placeholder: '1536',
          hint: 'OpenAI text-embedding-3-small = 1536, ada-002 = 1536, Cohere = 1024',
        },
        {
          id: 'bytes_per_float',
          label: 'Bytes per Float',
          unit: 'bytes',
          defaultValue: 4,
          placeholder: '4',
          hint: 'float32 = 4 bytes, float16 = 2 bytes',
        },
      ],
      formulas: [
        {
          id: 'total_chunks',
          label: 'Total Chunks',
          expression: 'num_docs * chunks_per_doc',
          unit: 'chunks',
          expectedRange: { min: 1000000, max: 10000000 },
        },
        {
          id: 'raw_storage_bytes',
          label: 'Raw Vector Storage',
          expression: 'num_docs * chunks_per_doc * embedding_dim * bytes_per_float',
          unit: 'bytes',
          expectedRange: { min: 5000000000, max: 100000000000 },
        },
        {
          id: 'raw_storage_gb',
          label: 'Raw Storage (GB)',
          expression: 'num_docs * chunks_per_doc * embedding_dim * bytes_per_float / 1073741824',
          unit: 'GB',
          expectedRange: { min: 5, max: 100 },
        },
        {
          id: 'with_index_overhead_gb',
          label: 'With Index Overhead (1.5x)',
          expression: '1.5 * num_docs * chunks_per_doc * embedding_dim * bytes_per_float / 1073741824',
          unit: 'GB',
          expectedRange: { min: 7, max: 150 },
        },
      ],
      explanation: 'With 500K documents, 10 chunks each, and 1536-dimensional embeddings in float32, raw vector storage is about 28.6 GB. With HNSW index overhead (~1.5x), plan for ~43 GB. This fits on a single machine. But if your corpus grows to 50M documents, you would need ~2.9 TB — requiring sharded vector databases like Pinecone, Weaviate, or Qdrant across multiple nodes. Also remember to account for metadata storage (document IDs, text chunks, timestamps) which can be 2-5x the vector storage.',
    },

    // ── BLOCK 11: INLINE QUIZ ────────────────────────────────
    {
      type: 'inline_quiz',
      id: 'ch01l05-quiz-inline',
      question: {
        id: 'ch01l05-iq1',
        prompt: 'Which of the following is a NON-functional requirement?',
        type: 'multiple_choice',
        options: [
          'The system generates answers from documents',
          'Response latency under 2 seconds',
          'Users can ask follow-up questions',
          'The system cites its sources',
        ],
        correctAnswer: 'Response latency under 2 seconds',
        explanation: 'Latency is a non-functional requirement — it describes HOW WELL the system performs, not WHAT it does. The other three options describe features (what the system does), making them functional requirements.',
      },
    },

    // ── BLOCK 12: TEXT — SUMMARY ─────────────────────────────
    {
      type: 'text',
      id: 'ch01l05-summary',
      content: '## Key Takeaways\n\n1. **Spend 5-8 minutes on scoping** before designing anything. This is not wasted time — it is the foundation of your entire design.\n\n2. **Three categories of requirements**: Functional (what it does), Non-functional (how well), and Model requirements (GenAI-specific like hallucination rate, context window, evaluation).\n\n3. **Ask questions that drive architecture decisions**: "What is the QPS?" directly affects whether you need 1 server or 100. "Should I use React?" does not affect the system design at all.\n\n4. **GenAI-specific requirements** that candidates miss: model selection (API vs self-hosted), context window sizing, retrieval needs, evaluation strategy, safety guardrails, and multi-turn memory.\n\n5. **State explicit assumptions** for anything you cannot clarify. "I\'ll assume 10M MAU with 20 queries per user per month" is far better than designing without any scale in mind.\n\n6. **Back-of-envelope estimation** grounds your design in reality. Key numbers: QPS, tokens per query, cost per query, embedding storage, GPU memory.\n\n7. **Order of magnitude matters more than precision**. Is the monthly cost $10K or $1M? Is the QPS 10 or 10,000? That determines whether you need a single machine or a distributed fleet.\n\n8. **The estimation reveals the design**: If your monthly LLM cost is $1.2M, that tells you model routing and caching are architectural priorities. If your vector storage is 3 TB, that tells you sharding is required. Let the numbers guide the architecture.',
    },
  ],
  quiz: {
    id: 'ch01l05-quiz',
    lessonId: 'ch01l05',
    questions: [
      {
        id: 'ch01l05-q1',
        type: 'multiple_choice',
        prompt: 'Which of the following is a functional requirement?',
        options: [
          '99.9% uptime',
          'Sub-2-second latency',
          'System generates answers grounded in documents',
          'Handle 1000 QPS',
        ],
        correctIndex: 2,
        explanation: '"System generates answers grounded in documents" describes WHAT the system does — a feature. The other options (uptime, latency, throughput) describe HOW WELL it performs, making them non-functional requirements.',
        points: 10,
      },
      {
        id: 'ch01l05-q2',
        type: 'multiple_choice',
        prompt: 'How long should the scoping/requirements phase last in a typical 45-minute system design interview?',
        options: [
          '1-2 minutes',
          '5-8 minutes',
          '15-20 minutes',
          '30 minutes',
        ],
        correctIndex: 1,
        explanation: '5-8 minutes is the sweet spot. Less than that and you risk building the wrong system. More than that and you will not have enough time for the actual design. This phase should produce a clear set of requirements and assumptions that guide the rest of the interview.',
        points: 10,
      },
      {
        id: 'ch01l05-q3',
        type: 'fill_blank',
        prompt: 'Back-of-envelope estimation helps ground your design in _____.',
        acceptedAnswers: ['reality', 'Reality', 'numbers', 'Numbers'],
        caseSensitive: false,
        explanation: 'Estimation grounds your design in reality (or numbers). Without estimation, you might propose an architecture that is wildly over-provisioned, under-provisioned, or financially impossible. Quick math on QPS, storage, and cost ensures your design is feasible.',
        points: 10,
      },
      {
        id: 'ch01l05-q4',
        type: 'multiple_choice',
        prompt: 'Which GenAI-specific requirement do candidates most often miss during the scoping phase?',
        options: [
          'Database choice',
          'Evaluation strategy and hallucination measurement',
          'Frontend framework',
          'Color scheme',
        ],
        correctIndex: 1,
        explanation: 'Evaluation strategy is the most commonly missed GenAI requirement. Candidates often design elaborate systems without ever defining how they will measure if the system is working correctly. Without an evaluation strategy, you cannot detect regressions, compare approaches, or justify your design decisions.',
        points: 10,
      },
      {
        id: 'ch01l05-q5',
        type: 'fill_blank',
        prompt: 'For 10M MAU and 20 queries/user/month, average QPS is approximately _____.',
        acceptedAnswers: ['77', '~77', 'about 77', '78'],
        caseSensitive: false,
        explanation: '10M users x 20 queries = 200M queries/month. There are ~2,592,000 seconds in a 30-day month (30 x 24 x 3600). 200,000,000 / 2,592,000 = ~77.16 QPS. In an interview, rounding to ~77 or ~78 is perfectly acceptable.',
        points: 10,
      },
      {
        id: 'ch01l05-q6',
        type: 'multiple_choice',
        prompt: 'When you cannot get an exact requirement from the interviewer, what should you do?',
        options: [
          'Skip it and hope it doesn\'t matter',
          'State an explicit assumption and move on',
          'Argue with the interviewer until they give you a number',
          'Spend 10 more minutes trying to figure it out',
        ],
        correctIndex: 1,
        explanation: 'Stating an explicit assumption ("I\'ll assume 10M MAU unless you\'d like a different scale") shows maturity, time management, and awareness. The interviewer will correct you if your assumption is wildly off. This is far better than wasting time or designing without any scale target.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
