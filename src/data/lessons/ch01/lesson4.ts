import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l04',
    chapter: 1,
    lesson: 4,
    title: 'The Interview Framework',
    subtitle: 'The structured 4-step approach to acing GenAI system design interviews \u2014 from scoping to delivery.',
    estimatedMinutes: 25,
    tags: ['interview', 'framework', 'methodology'],
    prerequisites: ['ch01l03'],
  },
  blocks: [
    // ── INTRO ──────────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l04-intro',
      content: '## Why You Need a Framework\n\nMost candidates fail GenAI system design interviews not because they lack knowledge, but because they lack **structure**. They jump straight to drawing boxes, ramble about technologies they know, or freeze when the problem feels open-ended.\n\nA framework gives you a **roadmap under pressure**. It tells you what to do at minute 5, minute 15, and minute 35. It ensures you hit all the signals interviewers are looking for.\n\nSystem design interviews test three things:\n1. **How you think** \u2014 Can you decompose ambiguous problems?\n2. **How you communicate** \u2014 Can you narrate your reasoning clearly?\n3. **How you make trade-offs** \u2014 Can you justify your decisions?\n\nThis lesson teaches you the 4-step framework that covers all three. Master this process and you will never feel lost in a system design interview again.',
    },

    // ── GENAI vs TRADITIONAL ──────────────────────────────
    {
      type: 'text',
      id: 'ch01l04-genai-vs-trad',
      content: '## How GenAI System Design Interviews Differ\n\nTraditional system design interviews ask you to design well-understood systems: a URL shortener, a Twitter feed, a chat application. The core challenges are **data modeling**, **caching**, **load balancing**, and **sharding**.\n\nGenAI system design interviews ask you to design a **chatbot platform**, an **AI-powered search engine**, a **code assistant**, or a **content moderation pipeline**. These problems share the classic distributed systems concerns but add entirely new dimensions:\n\n- **Model selection** \u2014 Which foundation model? What size? Self-hosted or API?\n- **Inference cost** \u2014 GPU cost per query, batching strategies, cost caps\n- **Latency budgets** \u2014 Time to first token, tokens per second, streaming\n- **Prompt engineering** \u2014 System prompts, few-shot examples, chain-of-thought\n- **Fine-tuning decisions** \u2014 When to fine-tune vs. prompt vs. RAG\n- **Hallucination mitigation** \u2014 Retrieval grounding, citation verification, confidence scoring\n- **Evaluation metrics** \u2014 BLEU, ROUGE, human evaluation, LLM-as-judge\n\nYour framework must account for all of these GenAI-specific concerns while still covering the classic system design fundamentals.',
    },

    // ── COMPARISON TABLE ──────────────────────────────────
    {
      type: 'comparison_table',
      id: 'ch01l04-compare-trad-genai',
      title: 'Traditional vs GenAI System Design Interviews',
      dimension: 'Interview focus and concerns',
      options: [
        {
          name: 'Traditional System Design',
          description: 'Focuses on data modeling, caching, load balancing, and sharding. Problems are well-understood with established patterns.',
          pros: [
            'Well-documented solutions and patterns exist',
            'Clear scaling metrics (QPS, storage, bandwidth)',
            'Deterministic behavior makes testing straightforward',
            'Mature tooling and infrastructure',
          ],
          cons: [
            'Can feel formulaic if you have memorized templates',
            'Less room to demonstrate ML/AI knowledge',
            'May not reflect modern engineering work',
          ],
          bestFor: 'Backend/infrastructure roles at companies without AI products',
          metrics: {
            'Core concerns': 'Throughput, availability, consistency',
            'Example problem': 'Design a URL shortener',
            'Key components': 'Load balancer, cache, database, CDN',
            'Evaluation': 'Can the system handle 10K QPS?',
          },
        },
        {
          name: 'GenAI System Design',
          description: 'Focuses on model serving, retrieval pipelines, prompt management, and evaluation. Problems involve ML inference at scale with novel trade-offs.',
          pros: [
            'Tests modern, relevant engineering skills',
            'Rich trade-off space (cost vs latency vs quality)',
            'Demonstrates breadth across ML and systems',
            'Reflects real-world engineering challenges at AI companies',
          ],
          cons: [
            'Fewer established patterns \u2014 the field is evolving fast',
            'Requires knowledge of ML concepts beyond classic systems',
            'Harder to practice with standardized problems',
          ],
          bestFor: 'ML platform, AI product, and applied ML engineering roles',
          metrics: {
            'Core concerns': 'Latency per token, cost per query, hallucination rate, model freshness',
            'Example problem': 'Design an AI-powered search engine',
            'Key components': 'Model server, vector DB, embedding pipeline, guardrails',
            'Evaluation': 'Can the system serve accurate responses at <2s latency under $0.01/query?',
          },
        },
      ],
    },

    // ── ARCHITECTURE DIAGRAM: INTERVIEW FLOW ─────────────
    {
      type: 'architecture_diagram',
      id: 'ch01l04-interview-flow',
      title: 'The Interview Flow \u2014 Visual Map',
      caption: 'The 4-step interview process as an end-to-end flow. Each step builds on the previous one, producing artifacts that feed into the next phase.',
      nodes: [
        {
          id: 'start',
          label: 'Interview Starts',
          type: 'client',
          x: 50,
          y: 200,
          description: 'The interviewer presents the problem statement. Clock starts.',
          icon: 'play',
        },
        {
          id: 'scope',
          label: 'Step 1: Scope',
          type: 'gateway',
          x: 250,
          y: 200,
          description: 'Ask clarifying questions. Define functional and non-functional requirements. 5-8 minutes.',
          highlight: true,
        },
        {
          id: 'clarify',
          label: 'Clarifying Questions',
          type: 'custom',
          x: 250,
          y: 50,
          description: 'Who are the users? What scale? What modality? Latency requirements? Accuracy bar?',
        },
        {
          id: 'requirements',
          label: 'Requirements Doc',
          type: 'storage',
          x: 250,
          y: 350,
          description: 'Functional requirements, non-functional requirements, and constraints written down.',
        },
        {
          id: 'design',
          label: 'Step 2: Design',
          type: 'service',
          x: 500,
          y: 200,
          description: 'Draw the high-level architecture diagram. Identify major components and data flow. 10-15 minutes.',
          highlight: true,
        },
        {
          id: 'arch-diagram',
          label: 'Architecture Diagram',
          type: 'custom',
          x: 500,
          y: 350,
          description: 'Boxes and arrows showing client, gateway, app server, retrieval, model serving, storage.',
        },
        {
          id: 'deep-dive',
          label: 'Step 3: Deep Dive',
          type: 'service',
          x: 750,
          y: 200,
          description: 'Pick 2-3 components and go deep. Show technical depth and trade-off reasoning. 15-20 minutes.',
          highlight: true,
        },
        {
          id: 'components',
          label: 'Component Details',
          type: 'custom',
          x: 750,
          y: 50,
          description: 'Model serving: batching, KV-cache, quantization. Retrieval: chunking, embedding, reranking.',
        },
        {
          id: 'wrapup',
          label: 'Step 4: Wrap-Up',
          type: 'service',
          x: 1000,
          y: 200,
          description: 'Summarize trade-offs, discuss extensions and improvements. 5 minutes.',
          highlight: true,
        },
        {
          id: 'tradeoffs',
          label: 'Trade-offs Summary',
          type: 'storage',
          x: 1000,
          y: 350,
          description: 'Key decisions justified. Future improvements identified. Scaling plan outlined.',
        },
      ],
      edges: [
        { from: 'start', to: 'scope', label: 'Problem stated', style: 'solid', animated: true },
        { from: 'scope', to: 'clarify', label: 'Ask questions', style: 'dashed' },
        { from: 'scope', to: 'requirements', label: 'Document reqs', style: 'dashed' },
        { from: 'scope', to: 'design', label: 'Reqs defined', style: 'solid', animated: true },
        { from: 'design', to: 'arch-diagram', label: 'Draw diagram', style: 'dashed' },
        { from: 'design', to: 'deep-dive', label: 'Architecture set', style: 'solid', animated: true },
        { from: 'deep-dive', to: 'components', label: 'Explore details', style: 'dashed' },
        { from: 'deep-dive', to: 'wrapup', label: 'Depth shown', style: 'solid', animated: true },
        { from: 'wrapup', to: 'tradeoffs', label: 'Summarize', style: 'dashed' },
      ],
    },

    // ── STEP-THROUGH: THE 4 STEPS ────────────────────────
    {
      type: 'step_through',
      id: 'ch01l04-four-steps',
      title: 'The 4-Step Framework',
      steps: [
        {
          label: 'Step 1: Scope & Requirements (5-8 min)',
          description: 'This is the most underrated step. Before drawing a single box, you must **understand what you are building**.\n\nStart by asking clarifying questions:\n- **Users**: Who uses this system? End-users? Internal teams? Developers via API?\n- **Scale**: How many users? How many requests per day? What growth rate?\n- **Modality**: Text-only? Text + images? Voice? Video?\n- **Latency**: Real-time (< 500ms)? Near real-time (< 2s)? Async (minutes)?\n- **Accuracy**: How critical is correctness? Medical/legal vs. creative/casual?\n- **Cost**: What budget constraints exist? Cost per query target?\n\nThen organize requirements into two categories:\n\n**Functional Requirements** (what the system does):\n- Users can submit queries and receive AI-generated responses\n- System retrieves relevant context from a knowledge base\n- Responses include citations to source documents\n\n**Non-Functional Requirements** (how well it does it):\n- P99 latency < 2 seconds for first token\n- 99.9% availability\n- Cost < $0.02 per query\n- Hallucination rate < 5%\n\nWrite these down explicitly. This becomes your **contract** with the interviewer \u2014 everything you design from here serves these requirements.',
          diagram: '  +----------------------------------------------------------+\n  |              REQUIREMENTS TEMPLATE                       |\n  +----------------------------------------------------------+\n  |                                                          |\n  |  FUNCTIONAL REQUIREMENTS          NON-FUNCTIONAL REQS    |\n  |  ========================         ====================   |\n  |  [ ] Core user actions            [ ] Latency target     |\n  |  [ ] Input/output modality        [ ] Throughput (QPS)   |\n  |  [ ] Key features                 [ ] Availability (%)   |\n  |  [ ] Data sources                 [ ] Cost per query     |\n  |                                   [ ] Accuracy bar       |\n  |  GENAI-SPECIFIC                                          |\n  |  ========================                                |\n  |  [ ] Model type (LLM/diffusion)   CONSTRAINTS            |\n  |  [ ] Retrieval needed? (RAG)      ====================   |\n  |  [ ] Fine-tuning required?        [ ] Budget             |\n  |  [ ] Evaluation approach          [ ] Team size          |\n  |  [ ] Guardrails needed?           [ ] Timeline           |\n  |                                   [ ] Compliance         |\n  +----------------------------------------------------------+',
        },
        {
          label: 'Step 2: High-Level Design (10-15 min)',
          description: 'Now draw the **architecture diagram**. This is the skeleton of your system. For a GenAI system, the typical flow is:\n\n1. **Client** sends a request (web UI, mobile app, API)\n2. **API Gateway** handles auth, rate limiting, routing\n3. **Application Server** orchestrates the pipeline\n4. **Retrieval Layer** fetches relevant context (for RAG systems)\n5. **Model Serving Layer** runs inference on the LLM\n6. **Post-processing** applies guardrails, formatting, citations\n7. **Response** streams back to the client\n8. **Monitoring & Logging** captures everything for evaluation\n\nKey principles:\n- **Start simple**: Draw the happy path first, then add complexity\n- **Label everything**: Every box needs a name and purpose\n- **Show data flow**: Arrows show what data moves where\n- **Call out GenAI components**: Vector database, embedding service, model server, prompt manager\n\nDo NOT try to draw the perfect diagram. Draw a good-enough diagram and iterate. The interviewer wants to see your thought process, not a polished Visio diagram.',
          diagram: '  Client         API Gateway      App Server        Retrieval         Model Server\n  +------+       +---------+      +----------+      +-----------+     +------------+\n  |      | ----> |  Auth   | ---> | Orchestr.| ---> | Embedding | --> | LLM        |\n  | User |       |  Rate   |      | Pipeline |      | Vector DB |     | Inference  |\n  | (Web)|       |  Limit  |      | Manager  | <--- | Reranker  |     | (GPU)      |\n  +------+       +---------+      +----------+      +-----------+     +------------+\n                                       |                                    |\n                                       v                                    v\n                                  +-----------+                       +------------+\n                                  | Guardrails|                       | KV Cache   |\n                                  | & Filters | <--------------------| Streaming  |\n                                  +-----------+                       +------------+\n                                       |\n                                       v\n                                  +-----------+\n                                  | Monitoring|\n                                  | & Logging |\n                                  +-----------+',
        },
        {
          label: 'Step 3: Deep Dive (15-20 min)',
          description: 'This is where you demonstrate **technical depth**. Pick 2-3 components from your architecture and explain them in detail.\n\nCommon deep dive topics for GenAI systems:\n\n**Model Serving:**\n- Batching: group requests to maximize GPU utilization\n- KV-cache: avoid recomputing attention for previous tokens\n- Quantization: INT8/INT4 to reduce memory and increase throughput\n- Speculative decoding: use a small model to draft, large model to verify\n\n**Retrieval (RAG):**\n- Chunking strategy: how to split documents (fixed-size, semantic, recursive)\n- Embedding model: which model, dimension size, update frequency\n- Vector database: approximate nearest neighbor search (HNSW, IVF)\n- Reranking: cross-encoder reranking to improve precision\n\n**Evaluation:**\n- Offline metrics: BLEU, ROUGE, BERTScore, human evaluation\n- Online metrics: click-through rate, user satisfaction, hallucination rate\n- LLM-as-judge: using a stronger model to evaluate a weaker one\n- A/B testing framework for model changes\n\nThe key is to go **deep, not wide**. The interviewer would rather see you explain KV-cache in detail than mention 10 topics at surface level.',
          diagram: '  DEEP DIVE: Model Serving Layer (zoomed in)\n  =============================================\n\n  Incoming Requests\n        |\n        v\n  +-------------------+\n  | Request Queue     |  Collect requests into batches\n  | (Dynamic Batching)|  for GPU efficiency\n  +-------------------+\n        |\n        v\n  +-------------------+     +------------------+\n  | Tokenizer         | --> | KV Cache Manager |\n  | (Encode input)    |     | (Reuse previous  |\n  +-------------------+     |  attention keys) |\n        |                   +------------------+\n        v                          |\n  +-------------------+            v\n  | GPU Inference     |<-----------+\n  | (FP16 or INT8     |\n  |  quantized model) |\n  +-------------------+\n        |\n        v\n  +-------------------+\n  | Token Streaming   |  Send tokens as they\n  | (SSE / WebSocket) |  are generated\n  +-------------------+\n        |\n        v\n     Response',
        },
        {
          label: 'Step 4: Wrap-Up (5 min)',
          description: 'End with a crisp summary. This is your chance to show **maturity and big-picture thinking**.\n\nCover three things:\n\n1. **Trade-off Summary**: What were the key decisions you made and why?\n   - "I chose RAG over fine-tuning because the knowledge base changes frequently"\n   - "I used a smaller model with speculative decoding to hit the latency target"\n\n2. **Known Limitations**: What would break at 10x scale? What did you not address?\n   - "The vector DB is a single point of failure \u2014 we would add replication"\n   - "We have no offline evaluation pipeline yet"\n\n3. **Extensions**: If you had more time, what would you add?\n   - Multi-modal support (images + text)\n   - Fine-tuning pipeline for domain adaptation\n   - A/B testing framework for prompt variations\n   - Cost optimization with model routing\n\nThis step shows the interviewer that you understand the boundaries of your design and can think ahead.',
          diagram: '  WRAP-UP CHECKLIST\n  ================================================\n\n  [x] Trade-offs Justified\n      +-- Model choice: why this model?\n      +-- RAG vs fine-tuning: why this approach?\n      +-- Latency vs cost: where did we compromise?\n\n  [x] Limitations Acknowledged\n      +-- Single points of failure identified\n      +-- Scaling bottlenecks called out\n      +-- Missing components noted\n\n  [x] Extensions Proposed\n      +-- Multi-modal support\n      +-- Evaluation pipeline\n      +-- A/B testing framework\n      +-- Cost optimization\n\n  [x] Requirements Met?\n      +-- Functional reqs: all covered?\n      +-- Non-functional reqs: latency, cost, accuracy?\n  ================================================',
        },
      ],
    },

    // ── TIME ALLOCATION ──────────────────────────────────
    {
      type: 'text',
      id: 'ch01l04-time-allocation',
      content: '## Time Allocation\n\nIn a typical 45-minute system design interview, allocate your time as follows:\n\n```\n|--- Scope ---|------- Design --------|----------- Deep Dive ------------|-- Wrap --|  \n    5-8 min          10-15 min                  15-20 min                  5 min     \n```\n\nThe **Deep Dive** gets the most time because that is where you demonstrate the technical depth that separates strong candidates from average ones. But every step matters:\n\n- **Skip Scope** and you design the wrong system\n- **Rush Design** and your deep dive has no foundation\n- **Skip Wrap-Up** and you miss the chance to show maturity\n\nUse a watch or timer. At the 8-minute mark, you should be done scoping. At the 20-minute mark, you should be starting your deep dive. If you are still scoping at minute 15, something has gone wrong.',
    },

    // ── HINT ─────────────────────────────────────────────
    {
      type: 'hint',
      id: 'ch01l04-hint-scope',
      summary: "Don't skip Step 1",
      content: 'Many candidates rush to draw boxes because they feel pressure to "show progress." This is a trap. An interviewer would much rather see you spend 5 minutes asking smart clarifying questions than 5 minutes drawing a diagram that solves the wrong problem.\n\nGood scoping questions for GenAI problems:\n- "Should the system support streaming responses or return complete responses?"\n- "What is the expected latency budget \u2014 real-time (<500ms) or near real-time (<2s)?"\n- "Is the knowledge base static or does it update in real-time?"\n- "Do we need to support multi-turn conversations or single-shot queries?"\n- "What is the cost budget per query?"\n\nThese questions show the interviewer that you understand the problem space deeply before you start designing.',
    },

    // ── STEP-THROUGH: EVALUATION SIGNALS ─────────────────
    {
      type: 'step_through',
      id: 'ch01l04-eval-signals',
      title: 'What Interviewers Evaluate \u2014 5 Signal Dimensions',
      steps: [
        {
          label: '1. Problem Exploration',
          description: 'Can you break down an ambiguous problem into concrete requirements? Do you ask the right questions?\n\n**Strong signal**: Asks targeted questions that reveal hidden constraints. Identifies edge cases. Explicitly states assumptions.\n\n**Weak signal**: Immediately starts designing. Makes assumptions without stating them. Asks vague or irrelevant questions.\n\nThis is evaluated during Step 1 (Scope & Requirements).',
          diagram: '  PROBLEM EXPLORATION\n  =====================================================\n\n  STRONG CANDIDATE                WEAK CANDIDATE\n  +-----------------------+       +------------------------+\n  | "What modality are    |       | "OK so I\'ll design     |\n  |  we supporting?"      |       |  a chatbot..."         |\n  |                       |       |                        |\n  | "What\'s the latency   |       | [Starts drawing        |\n  |  budget per query?"   |       |  boxes immediately]    |\n  |                       |       |                        |\n  | "Is the knowledge     |       | "I assume we need      |\n  |  base updated in      |       |  a database"           |\n  |  real-time or batch?" |       |  (no stated reason)    |\n  |                       |       |                        |\n  | "Do we need multi-    |       | [No questions asked]   |\n  |  turn conversation?"  |       |                        |\n  +-----------------------+       +------------------------+\n         HIRE                          CONCERN',
        },
        {
          label: '2. Technical Depth',
          description: 'Can you go deep on the components you designed? Do you understand the "why" behind your choices, not just the "what"?\n\n**Strong signal**: Explains KV-cache mechanics, discusses embedding dimension trade-offs, knows chunking strategies. Can reason about numerical constraints.\n\n**Weak signal**: Names technologies without explaining them. Cannot answer follow-up questions. Stays at surface level on all topics.',
          diagram: '  TECHNICAL DEPTH\n  =====================================================\n\n  SURFACE LEVEL (Weak)            DEEP LEVEL (Strong)\n  +-----------------------+       +------------------------+\n  | "We use a vector      |       | "We use HNSW indexing  |\n  |  database"            |       |  in the vector DB with |\n  |                       |       |  768-dim embeddings.   |\n  | "We cache responses"  |       |  At 10M docs, search   |\n  |                       |       |  is ~5ms with 95%      |\n  | "We use an LLM"       |       |  recall@10.            |\n  |                       |       |                        |\n  |  [Cannot explain      |       |  We batch inference    |\n  |   HOW or WHY]         |       |  requests and use      |\n  |                       |       |  KV-cache to avoid     |\n  |                       |       |  recomputing attention  |\n  |                       |       |  for the prompt prefix."|\n  +-----------------------+       +------------------------+\n       CONCERN                          HIRE',
        },
        {
          label: '3. System Architecture',
          description: 'Is your design coherent? Do the components connect logically? Does data flow make sense?\n\n**Strong signal**: Clean separation of concerns. Clear data flow. Components serve specific purposes. The architecture directly maps to the requirements.\n\n**Weak signal**: Disconnected components. Missing data flow. Boxes that don\'t connect. Architecture doesn\'t address stated requirements.',
          diagram: '  SYSTEM ARCHITECTURE\n  =====================================================\n\n  DISCONNECTED (Weak)             CONNECTED (Strong)\n\n  +-----+   +-----+              +------+    +--------+\n  | LLM |   | DB  |              |Client| -> |Gateway |\n  +-----+   +-----+              +------+    +--------+\n                                                  |\n  +-----+   +-----+                               v\n  |Cache|   |User |              +--------+   +---------+\n  +-----+   +-----+              |  App   |-->|Retrieval|\n                                 | Server |   |  (RAG)  |\n  [No arrows, no flow,           +--------+   +---------+\n   unclear how pieces                 |            |\n   work together]                     v            v\n                                 +---------+  +--------+\n                                 | Model   |  | Vector |\n                                 | Server  |  |   DB   |\n                                 +---------+  +--------+\n                                      |\n                                      v\n                                 +---------+\n                                 |Streaming|\n                                 |Response |\n                                 +---------+',
        },
        {
          label: '4. Communication',
          description: 'Can you explain your thinking clearly? Do you narrate as you draw? Do you check in with the interviewer?\n\n**Strong signal**: Thinks out loud. Explains decisions as they are made. Checks alignment with the interviewer. Uses clear, structured language.\n\n**Weak signal**: Draws silently for long stretches. Gives disorganized explanations. Does not respond to interviewer cues. Jumps between topics without transitions.',
          diagram: '  COMMUNICATION FLOW\n  =====================================================\n\n  STRONG NARRATION                WEAK NARRATION\n\n  "Let me start with the          [Draws silently for\n   requirements..."                3 minutes]\n        |\n        v                         "So...um...we have\n  "Based on the latency            this thing here..."\n   constraint, I\'ll use                 |\n   streaming..."                        v\n        |                         [Jumps to a different\n        v                          topic without\n  "Now let me zoom into            transition]\n   the retrieval layer.                 |\n   Here\'s why I chose                   v\n   this approach..."              "Wait, let me go back\n        |                          to what I said\n        v                          earlier..."\n  "Does this direction                  |\n   make sense before I                  v\n   go deeper?"                    [Never checks with\n        |                          interviewer]\n        v\n  [COLLABORATIVE DIALOGUE]        [MONOLOGUE / CONFUSION]',
        },
        {
          label: '5. Trade-off Analysis',
          description: 'Can you identify trade-offs and justify your choices? Do you consider alternatives?\n\n**Strong signal**: Explicitly names trade-offs. Compares at least two options before choosing. Justifies decisions based on requirements. Acknowledges downsides of chosen approach.\n\n**Weak signal**: Picks the first approach that comes to mind. Cannot articulate why an alternative would be worse. Treats every design choice as obvious.',
          diagram: '  TRADE-OFF DECISION MATRIX\n  =====================================================\n\n                  |  Latency  |   Cost   | Accuracy | Complexity\n  ================|===========|==========|==========|===========\n  RAG + Large LLM |  Medium   |   High   |   High   |   High\n  ----------------+-----------+----------+----------+-----------\n  RAG + Small LLM |   Low     |   Low    |  Medium  |   Medium\n  ----------------+-----------+----------+----------+-----------\n  Fine-tuned LLM  |   Low     |  Medium  |   High   |   High\n  (no retrieval)  |           |  (train) |  (domain)|  (pipeline)\n  ----------------+-----------+----------+----------+-----------\n  Prompt-only     |   Low     |   Low    |   Low    |   Low\n  (no RAG/FT)     |           |          |          |\n  ================|===========|==========|==========|===========\n\n  STRONG: "Given our latency budget of <2s and accuracy\n           requirement, I choose RAG + Small LLM and\n           compensate for accuracy with reranking."\n\n  WEAK:   "Let\'s just use GPT-4." (no reasoning)',
        },
      ],
    },

    // ── DECISION TREE: COMMON MISTAKES ───────────────────
    {
      type: 'decision_tree',
      id: 'ch01l04-mistakes-tree',
      title: 'Common Mistakes and How to Avoid Them',
      caption: 'Diagnose which phase you struggle with and find practical fixes.',
      rootNodeId: 'root',
      nodes: [
        {
          id: 'root',
          question: 'Which phase are you struggling with?',
          options: [
            {
              label: 'Scoping \u2014 I don\'t know what questions to ask',
              description: 'You freeze at the beginning or ask irrelevant questions',
              nextNodeId: 'scoping',
              implication: 'Scoping problems usually mean you need a checklist of standard questions to fall back on.',
              pros: ['Fixing scoping prevents cascading errors in later phases'],
              cons: ['Requires practice to make questions feel natural, not robotic'],
            },
            {
              label: 'Design \u2014 My architecture is messy or incomplete',
              description: 'You draw disconnected boxes or miss major components',
              nextNodeId: 'design',
              implication: 'Design problems usually mean you need to internalize common GenAI architecture patterns.',
              pros: ['A solid architecture makes the deep dive much easier'],
              cons: ['Memorizing patterns without understanding leads to fragile designs'],
            },
            {
              label: 'Deep Dive \u2014 I stay at surface level',
              description: 'You cannot go deep when the interviewer pushes on a component',
              nextNodeId: 'deep-dive',
              implication: 'Depth problems mean you need to study specific components at the implementation level.',
              pros: ['Deep technical knowledge is the #1 signal for senior roles'],
              cons: ['Takes significant study time to build real depth'],
            },
          ],
        },
        {
          id: 'scoping',
          question: 'What specifically about scoping is hard?',
          options: [
            {
              label: 'I don\'t know what to ask for GenAI problems',
              description: 'Traditional scoping questions feel insufficient',
              nextNodeId: null,
              implication: 'Memorize this GenAI scoping checklist: (1) Modality \u2014 text/image/audio? (2) Latency \u2014 real-time or async? (3) Scale \u2014 QPS and data size? (4) Accuracy bar \u2014 high-stakes or casual? (5) Knowledge source \u2014 static or live? (6) Cost budget \u2014 per-query limit? (7) Multi-turn or single-shot? Practice asking these on 5 different GenAI problems until it becomes automatic.',
              pros: ['Covers the most common GenAI-specific requirements'],
              cons: ['May need additional questions for niche domains'],
            },
            {
              label: 'I spend too long scoping and run out of time',
              description: 'Scoping bleeds into 15+ minutes',
              nextNodeId: null,
              implication: 'Set a hard 7-minute timer for scoping. After asking 4-5 clarifying questions, explicitly say: "Let me state my assumptions and move to the design." Write requirements in bullet points, not prose. If unsure about a requirement, state an assumption and move on \u2014 you can revisit later.',
              pros: ['Preserves time for design and deep dive'],
              cons: ['Risk of missing a requirement \u2014 mitigated by stating assumptions explicitly'],
            },
          ],
        },
        {
          id: 'design',
          question: 'What is the main issue with your architecture?',
          options: [
            {
              label: 'I miss important GenAI components',
              description: 'I forget retrieval, model serving, or evaluation',
              nextNodeId: null,
              implication: 'Memorize the standard GenAI architecture template: Client -> Gateway -> App Server -> Retrieval (Embedding + Vector DB + Reranker) -> Model Server (Batching + KV-Cache + GPU) -> Post-processing (Guardrails + Citations) -> Monitoring. Draw this skeleton first, then customize for the specific problem. Having a template prevents you from forgetting components.',
              pros: ['Consistent, complete architectures every time'],
              cons: ['Must adapt the template to the specific problem \u2014 do not apply it blindly'],
            },
            {
              label: 'My diagram has no clear data flow',
              description: 'Boxes exist but arrows are missing or unclear',
              nextNodeId: null,
              implication: 'Practice the "follow the request" technique: trace a single user request from start to finish, drawing each arrow as you narrate. Say: "The user sends a query. It hits the gateway, which authenticates and rate-limits. Then it goes to the app server, which calls the embedding service..." Every box must be reached by at least one arrow. If a box has no incoming arrow, either add one or remove the box.',
              pros: ['Clear data flow is the single most important property of a good diagram'],
              cons: ['Requires practice to narrate and draw simultaneously'],
            },
          ],
        },
        {
          id: 'deep-dive',
          question: 'Where does your depth fall short?',
          options: [
            {
              label: 'Model serving \u2014 I don\'t understand GPU inference',
              description: 'Batching, KV-cache, and quantization are opaque',
              nextNodeId: null,
              implication: 'Study these three concepts until you can explain each in 2 minutes: (1) Dynamic batching \u2014 group requests to fill GPU memory, amortize fixed overhead. (2) KV-cache \u2014 store key/value tensors from previous tokens so attention is not recomputed; memory grows with sequence length. (3) Quantization \u2014 reduce precision from FP16 to INT8/INT4, cutting memory by 2-4x with <1% quality loss. Practice drawing the model serving pipeline from request queue to token streaming.',
              pros: ['Model serving is the most frequently tested deep dive topic'],
              cons: ['Requires understanding of GPU memory and attention mechanics'],
            },
            {
              label: 'Retrieval (RAG) \u2014 I can\'t explain the pipeline',
              description: 'Chunking, embedding, and reranking are unclear',
              nextNodeId: null,
              implication: 'Study the RAG pipeline end-to-end: (1) Chunking \u2014 split documents into 256-512 token chunks with overlap. (2) Embedding \u2014 encode chunks into dense vectors (768 or 1536 dimensions). (3) Indexing \u2014 store in a vector DB with HNSW or IVF index. (4) Retrieval \u2014 embed the query, find top-K nearest neighbors. (5) Reranking \u2014 use a cross-encoder to rescore and reorder results. Practice explaining why each step exists and what happens if you skip it.',
              pros: ['RAG is the most common GenAI architecture pattern'],
              cons: ['Many subtle trade-offs in chunking strategy and embedding model choice'],
            },
            {
              label: 'Evaluation \u2014 I don\'t know how to measure GenAI quality',
              description: 'Unsure what metrics to use or how to evaluate',
              nextNodeId: null,
              implication: 'Learn the evaluation hierarchy: (1) Offline automated metrics \u2014 BLEU, ROUGE, BERTScore for text similarity. (2) LLM-as-judge \u2014 use a strong model (GPT-4) to rate outputs on a rubric. (3) Human evaluation \u2014 gold standard but expensive and slow. (4) Online metrics \u2014 CTR, user satisfaction scores, hallucination rate in production. Know when to use each: automated for development iteration, LLM-as-judge for pre-deployment, human eval for high-stakes, online metrics for production.',
              pros: ['Evaluation knowledge signals senior-level thinking'],
              cons: ['GenAI evaluation is an evolving field with no universal standard'],
            },
          ],
        },
      ],
      summary: 'The most common meta-mistake is spending too long on scoping and rushing the deep dive \u2014 which means the interviewer never sees your technical depth. Use a timer, stick to the time allocation, and always leave 15+ minutes for the deep dive.',
    },

    // ── INLINE QUIZ ──────────────────────────────────────
    {
      type: 'inline_quiz',
      id: 'ch01l04-quiz-inline',
      question: {
        id: 'ch01l04-iq1',
        prompt: 'In the 4-step framework, which step typically receives the most time?',
        type: 'multiple_choice',
        options: [
          'Scope & Requirements',
          'High-Level Design',
          'Deep Dive',
          'Wrap-Up',
        ],
        correctAnswer: 'Deep Dive',
        explanation: 'The Deep Dive phase receives 15-20 minutes out of a 45-minute interview \u2014 the most of any step. This is where you demonstrate the technical depth that separates strong candidates from average ones. Interviewers want to see that you can go beyond drawing boxes and truly understand how the components work.',
      },
    },

    // ── SUMMARY ──────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l04-summary',
      content: '## Key Takeaways\n\n- **Use a framework** \u2014 Structure beats brilliance under pressure. The 4-step framework (Scope, Design, Deep Dive, Wrap-Up) ensures you cover all the signals interviewers evaluate.\n\n- **GenAI interviews add new dimensions** \u2014 Beyond classic system design, you must address model selection, inference cost, latency budgets, prompt engineering, hallucination mitigation, and evaluation metrics.\n\n- **Time allocation matters** \u2014 5-8 minutes for Scope, 10-15 for Design, 15-20 for Deep Dive, 5 for Wrap-Up. The Deep Dive gets the most time because it shows technical depth.\n\n- **Scoping is underrated** \u2014 Asking smart clarifying questions before you draw a single box prevents you from designing the wrong system.\n\n- **Five evaluation signals** \u2014 Interviewers assess Problem Exploration, Technical Depth, System Architecture, Communication, and Trade-off Analysis. A strong candidate demonstrates all five.\n\n- **Go deep, not wide** \u2014 In the Deep Dive, it is better to explain 2 components in detail than to mention 10 at surface level.\n\n- **End with trade-offs** \u2014 Summarizing your decisions, acknowledging limitations, and proposing extensions shows maturity and senior-level thinking.\n\n- **Practice with a timer** \u2014 The framework only works if you respect the time allocation. Practice until transitions between steps feel natural.',
    },
  ],
  quiz: {
    id: 'ch01l04-quiz',
    lessonId: 'ch01l04',
    questions: [
      {
        id: 'ch01l04-q1',
        type: 'multiple_choice',
        prompt: 'Which of the following is NOT one of the 4 steps in the interview framework?',
        options: [
          'Scope & Requirements',
          'Code Implementation',
          'Deep Dive',
          'Wrap-Up',
        ],
        correctIndex: 1,
        explanation: 'The 4 steps are: Scope & Requirements, High-Level Design, Deep Dive, and Wrap-Up. Code Implementation is not part of the framework \u2014 system design interviews focus on architecture and trade-offs, not writing code.',
        points: 10,
      },
      {
        id: 'ch01l04-q2',
        type: 'multiple_choice',
        prompt: 'How much time should you allocate for scoping in a typical 45-minute system design interview?',
        options: [
          '1-2 minutes',
          '5-8 minutes',
          '15-20 minutes',
          '25-30 minutes',
        ],
        correctIndex: 1,
        explanation: 'Scoping should take 5-8 minutes. This is enough time to ask clarifying questions, define functional and non-functional requirements, and state assumptions \u2014 without eating into the time needed for design and deep dive.',
        points: 10,
      },
      {
        id: 'ch01l04-q3',
        type: 'fill_blank',
        prompt: 'The deep dive phase demonstrates your _____ expertise.',
        acceptedAnswers: ['technical', 'Technical'],
        caseSensitive: false,
        explanation: 'The deep dive phase is specifically designed to demonstrate your technical expertise. This is where you go beyond high-level architecture and show that you understand how individual components work at the implementation level.',
        points: 10,
      },
      {
        id: 'ch01l04-q4',
        type: 'multiple_choice',
        prompt: 'What is a key difference between GenAI system design interviews and traditional system design interviews?',
        options: [
          'GenAI interviews are shorter',
          'GenAI adds model serving and retrieval concerns',
          'Traditional interviews never discuss caching',
          'GenAI doesn\'t require diagrams',
        ],
        correctIndex: 1,
        explanation: 'GenAI system design interviews add new dimensions beyond traditional system design: model serving (batching, KV-cache, GPU inference), retrieval pipelines (RAG, vector databases, embeddings), prompt engineering, evaluation metrics, and hallucination mitigation. Traditional concerns like caching and load balancing still apply.',
        points: 10,
      },
      {
        id: 'ch01l04-q5',
        type: 'fill_blank',
        prompt: 'The five evaluation signals are: problem exploration, technical depth, system architecture, communication, and _____ analysis.',
        acceptedAnswers: ['trade-off', 'Trade-off', 'tradeoff', 'Tradeoff'],
        caseSensitive: false,
        explanation: 'The five evaluation signals interviewers look for are: Problem Exploration, Technical Depth, System Architecture, Communication, and Trade-off Analysis. Trade-off analysis is where you demonstrate your ability to compare alternatives and justify decisions based on requirements.',
        points: 10,
      },
      {
        id: 'ch01l04-q6',
        type: 'multiple_choice',
        prompt: 'What is the most common meta-mistake candidates make in system design interviews?',
        options: [
          'Asking too many questions',
          'Spending too long on scoping and rushing the deep dive',
          'Drawing too many boxes',
          'Using incorrect notation',
        ],
        correctIndex: 1,
        explanation: 'The most common meta-mistake is spending too long on scoping (or design) and then rushing the deep dive. Since the deep dive is where you demonstrate technical depth \u2014 the strongest hiring signal \u2014 running out of time here means the interviewer never sees your best work.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
