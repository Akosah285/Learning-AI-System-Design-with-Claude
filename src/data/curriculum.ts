export interface LessonMeta {
  lessonId: string
  lessonNum: number
  shortTitle: string
}

export interface ChapterMeta {
  chapterNum: number
  title: string
  theme: string
  icon: string
  description: string
  lessons: LessonMeta[]
}

export const CURRICULUM: ChapterMeta[] = [
  {
    chapterNum: 1,
    title: 'Introduction to GenAI Systems',
    theme: 'blue',
    icon: '🧠',
    description: 'The GenAI landscape — what it is, why it exploded, the forces driving it, and the risks you must understand.',
    lessons: [
      { lessonId: 'ch01l01', lessonNum: 1, shortTitle: 'GenAI Overview' },
      { lessonId: 'ch01l02', lessonNum: 2, shortTitle: 'Why GenAI Is So Powerful' },
      { lessonId: 'ch01l03', lessonNum: 3, shortTitle: 'Risks & Limitations' },
      { lessonId: 'ch01l04', lessonNum: 4, shortTitle: 'The Interview Framework' },
      { lessonId: 'ch01l05', lessonNum: 5, shortTitle: 'Requirements & Estimation' },
      { lessonId: 'ch01l06', lessonNum: 6, shortTitle: 'Framing as an ML Task' },
    ],
  },
  {
    chapterNum: 2,
    title: 'Embeddings & Vector Search',
    theme: 'purple',
    icon: '🔍',
    description: 'Vector embeddings, similarity search, and building retrieval pipelines.',
    lessons: [
      { lessonId: 'ch02l01', lessonNum: 1, shortTitle: 'Embedding Models' },
      { lessonId: 'ch02l02', lessonNum: 2, shortTitle: 'Vector Databases' },
      { lessonId: 'ch02l03', lessonNum: 3, shortTitle: 'Similarity Search at Scale' },
    ],
  },
  {
    chapterNum: 3,
    title: 'RAG Systems',
    theme: 'cyan',
    icon: '📚',
    description: 'Retrieval-Augmented Generation — grounding LLM outputs in real data.',
    lessons: [
      { lessonId: 'ch03l01', lessonNum: 1, shortTitle: 'RAG Architecture' },
      { lessonId: 'ch03l02', lessonNum: 2, shortTitle: 'Chunking & Indexing' },
      { lessonId: 'ch03l03', lessonNum: 3, shortTitle: 'RAG Evaluation & Tuning' },
    ],
  },
  {
    chapterNum: 4,
    title: 'LLM Serving Infrastructure',
    theme: 'green',
    icon: '⚡',
    description: 'Model serving, inference optimization, batching, and GPU orchestration.',
    lessons: [
      { lessonId: 'ch04l01', lessonNum: 1, shortTitle: 'Model Serving Basics' },
      { lessonId: 'ch04l02', lessonNum: 2, shortTitle: 'Inference Optimization' },
      { lessonId: 'ch04l03', lessonNum: 3, shortTitle: 'GPU Scheduling & Batching' },
    ],
  },
  {
    chapterNum: 5,
    title: 'Prompt Engineering Systems',
    theme: 'amber',
    icon: '✍️',
    description: 'Prompt management, templating, versioning, and guardrails at production scale.',
    lessons: [
      { lessonId: 'ch05l01', lessonNum: 1, shortTitle: 'Prompt Design Patterns' },
      { lessonId: 'ch05l02', lessonNum: 2, shortTitle: 'Prompt Versioning & Testing' },
      { lessonId: 'ch05l03', lessonNum: 3, shortTitle: 'Guardrails & Safety Filters' },
    ],
  },
  {
    chapterNum: 6,
    title: 'Fine-Tuning & Training Pipelines',
    theme: 'rose',
    icon: '🔧',
    description: 'When and how to fine-tune, training data pipelines, and evaluation loops.',
    lessons: [
      { lessonId: 'ch06l01', lessonNum: 1, shortTitle: 'Fine-Tuning vs Prompting' },
      { lessonId: 'ch06l02', lessonNum: 2, shortTitle: 'Training Data Pipelines' },
      { lessonId: 'ch06l03', lessonNum: 3, shortTitle: 'Evaluation & Benchmarking' },
    ],
  },
  {
    chapterNum: 7,
    title: 'AI Agent Architectures',
    theme: 'teal',
    icon: '🤖',
    description: 'Multi-step agents, tool use, planning, and orchestration patterns.',
    lessons: [
      { lessonId: 'ch07l01', lessonNum: 1, shortTitle: 'Agent Design Patterns' },
      { lessonId: 'ch07l02', lessonNum: 2, shortTitle: 'Tool Use & Function Calling' },
      { lessonId: 'ch07l03', lessonNum: 3, shortTitle: 'Multi-Agent Systems' },
    ],
  },
  {
    chapterNum: 8,
    title: 'Multimodal Systems',
    theme: 'gold',
    icon: '🖼️',
    description: 'Image, audio, and video generation and understanding systems.',
    lessons: [
      { lessonId: 'ch08l01', lessonNum: 1, shortTitle: 'Image Generation Pipelines' },
      { lessonId: 'ch08l02', lessonNum: 2, shortTitle: 'Vision-Language Models' },
      { lessonId: 'ch08l03', lessonNum: 3, shortTitle: 'Audio & Video Systems' },
    ],
  },
  {
    chapterNum: 9,
    title: 'Scaling & Reliability',
    theme: 'red',
    icon: '📈',
    description: 'Rate limiting, caching, failover, cost control, and observability for AI systems.',
    lessons: [
      { lessonId: 'ch09l01', lessonNum: 1, shortTitle: 'Caching & Rate Limiting' },
      { lessonId: 'ch09l02', lessonNum: 2, shortTitle: 'Cost Optimization' },
      { lessonId: 'ch09l03', lessonNum: 3, shortTitle: 'Monitoring & Observability' },
    ],
  },
  {
    chapterNum: 10,
    title: 'Back-of-Envelope Estimation',
    theme: 'indigo',
    icon: '🧮',
    description: 'Estimating QPS, storage, bandwidth, latency, and cost for GenAI workloads.',
    lessons: [
      { lessonId: 'ch10l01', lessonNum: 1, shortTitle: 'Estimation Fundamentals' },
      { lessonId: 'ch10l02', lessonNum: 2, shortTitle: 'LLM Cost & Latency Math' },
      { lessonId: 'ch10l03', lessonNum: 3, shortTitle: 'Storage & Bandwidth Calc' },
    ],
  },
  {
    chapterNum: 11,
    title: 'Mock System Design Interviews',
    theme: 'violet',
    icon: '🎯',
    description: 'Full end-to-end practice interviews with model answers and rubrics.',
    lessons: [
      { lessonId: 'ch11l01', lessonNum: 1, shortTitle: 'Design a ChatBot Platform' },
      { lessonId: 'ch11l02', lessonNum: 2, shortTitle: 'Design an AI Search Engine' },
      { lessonId: 'ch11l03', lessonNum: 3, shortTitle: 'Design an AI Code Assistant' },
    ],
  },
]
