import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l02',
    chapter: 1,
    lesson: 2,
    title: 'Why GenAI Is So Powerful',
    subtitle: 'The perfect storm of data, compute, parameters, and scaling laws that made generative AI explode.',
    estimatedMinutes: 25,
    tags: ['fundamentals', 'scaling', 'compute'],
    prerequisites: ['ch01l01'],
  },
  blocks: [
    // ── INTRO ──────────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-intro',
      content: '## What is Generative AI — and Why Now?\n\nGenerative AI is not new. Naive Bayes dates to the 1960s. GANs appeared in 2014. So why did the world only start paying attention in 2022?\n\nBecause three ingredients finally came together at the same time: **massive datasets**, **enormous compute budgets**, and **architectures that know how to use both**. The result was a phase transition — models crossed a threshold where they went from "interesting research" to "genuinely useful product."\n\nThis lesson breaks down each ingredient and explains the scaling laws that tie them together.',
    },

    // ── WHY GENAI IS GAINING POPULARITY ───────────────────
    {
      type: 'text',
      id: 'ch01l02-popularity',
      content: '## Why Is GenAI Gaining Popularity?\n\nSeveral converging forces made GenAI suddenly useful to everyone:\n\n- **Capability jump**: GPT-3 (2020) showed that a single model could write essays, translate languages, and answer questions — things that previously required separate, specialized systems.\n- **Accessibility**: ChatGPT (Nov 2022) put that capability behind a simple chat interface. It reached 100 million users in 2 months — the fastest adoption of any product in history.\n- **API-first delivery**: OpenAI, Anthropic, Google, and others made it trivial to integrate GenAI via API calls. You no longer need an ML team to use a world-class model.\n- **Creative breadth**: GenAI doesn\'t just classify — it *creates*. Text, images, code, music, video. This opened up use cases that traditional ML could never touch.\n- **Economic incentive**: Companies saw immediate ROI in customer support automation, code generation, content creation, and knowledge retrieval.',
    },

    {
      type: 'hint',
      id: 'ch01l02-hint-chatgpt',
      summary: 'The ChatGPT inflection point',
      content: 'ChatGPT didn\'t introduce new technology — GPT-3.5 was already available via API. What changed was the interface. A simple chat UI made the capability tangible to non-technical users, creating a viral adoption loop. This is a lesson in product design as much as AI.',
    },

    // ── THE FIVE PILLARS OF POWER ─────────────────────────
    {
      type: 'text',
      id: 'ch01l02-pillars-intro',
      content: '## The Five Pillars: Why GenAI Became So Powerful\n\nGenAI\'s power rests on five pillars. Remove any one and the models would not work nearly as well. Understanding each pillar is essential for system design because they directly determine your **cost**, **latency**, **quality**, and **infrastructure requirements**.',
    },

    {
      type: 'step_through',
      id: 'ch01l02-pillars',
      title: 'The Five Pillars of GenAI Power',
      steps: [
        {
          label: '1. Data',
          description: 'Modern LLMs train on trillions of tokens scraped from the internet — books, websites, code repositories, Wikipedia, academic papers, forums, and more.\n\nGPT-3 trained on ~300 billion tokens. LLaMA 2 trained on 2 trillion tokens. Each generation uses roughly 5-10x more data than the last.\n\nThe data is the "knowledge" the model absorbs. More diverse, higher-quality data = more capable model. This is why data curation (filtering toxic content, deduplicating, balancing domains) has become an entire discipline.\n\nFor system design, data means:\n- Massive storage and preprocessing pipelines\n- Data governance and compliance considerations\n- The rise of synthetic data when real data is insufficient',
          diagram: 'Data scale over generations:\n\n  GPT-2  (2019):     ~40 GB  text     (~10B tokens)\n  GPT-3  (2020):    ~570 GB  text    (~300B tokens)\n  LLaMA  (2023):     ~4.8 TB text   (~1.4T tokens)\n  LLaMA2 (2023):              text     (~2T tokens)\n\n  Each generation: ~5-10x more data',
        },
        {
          label: '2. Model Capacity (Parameters)',
          description: 'Parameters are the learnable weights in a neural network. More parameters = more capacity to store patterns and relationships from the training data.\n\nThink of parameters like the "memory" of the model. A model with 100M parameters can memorize simple patterns. A model with 175B parameters can learn nuanced reasoning, world knowledge, and complex language.\n\nKey models and their sizes:\n- GPT-2: 1.5 billion parameters\n- GPT-3: 175 billion parameters\n- PaLM: 540 billion parameters\n- GPT-4: estimated ~1.8 trillion (MoE architecture)\n\nFor system design, parameters determine:\n- Model file size (roughly 2 bytes per parameter in FP16 = 350 GB for GPT-3)\n- GPU memory needed for inference\n- Whether you need model parallelism across multiple GPUs',
          diagram: 'Parameter growth (log scale):\n\n  2018 │ GPT-1          110M   ▊\n  2019 │ GPT-2         1.5B   ▊▊\n  2020 │ GPT-3         175B   ▊▊▊▊▊▊▊▊▊▊▊▊▊▊\n  2022 │ PaLM          540B   ▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊\n  2023 │ GPT-4       ~1.8T   ▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊\n\n  Each jump: ~10-100x more parameters',
        },
        {
          label: '3. Compute (FLOPs)',
          description: 'FLOPs = Floating Point Operations. This measures the total amount of computation used during training.\n\nTraining a large model means doing an astronomical number of matrix multiplications across the entire dataset, often for multiple passes (epochs).\n\nGPT-3 training required ~3.14 × 10²³ FLOPs. That\'s 314 followed by 21 zeros. On a single modern GPU, this would take thousands of years. In practice, it was trained on thousands of GPUs running in parallel for weeks.\n\nCompute is the single largest cost in AI. Training GPT-4 is estimated to have cost $50-100 million in compute alone.\n\nFor system design, compute means:\n- Training clusters with thousands of GPUs (A100, H100)\n- Distributed training frameworks (FSDP, DeepSpeed, Megatron)\n- The trade-off between training cost and model quality',
          diagram: 'Compute costs (approximate):\n\n  Model          FLOPs (training)     Est. Cost\n  ─────────────  ──────────────────   ─────────\n  GPT-3          3.14 × 10²³         $4.6M\n  PaLM           2.5  × 10²⁴         $8-12M\n  Gemini Ultra   ~5   × 10²⁵         $30-50M\n  GPT-4          ~2   × 10²⁵         $50-100M\n\n  Training compute doubles every 6-10 months',
        },
        {
          label: '4. Hardware & Infrastructure',
          description: 'None of this works without specialized hardware. Modern AI training runs on GPUs (NVIDIA A100, H100) and TPUs (Google), connected by high-speed networks (NVLink, InfiniBand).\n\nKey hardware facts:\n- NVIDIA H100 GPU: 80 GB HBM3 memory, ~1000 TFLOPS FP16\n- A training cluster might have 4,000-25,000 GPUs\n- Inter-GPU bandwidth matters hugely — a slow network bottleneck wastes expensive GPU time\n- Inference requires fewer GPUs but must optimize for latency\n\nThe GPU shortage of 2023-2024 made hardware the bottleneck. Companies like NVIDIA became the most valuable in the world.\n\nFor system design:\n- GPU memory limits how large a model you can serve on one machine\n- Inference optimization (quantization, KV-cache) reduces hardware needs\n- Cloud vs on-premise GPU trade-offs affect cost and control',
          diagram: 'GPU memory requirements for inference (FP16):\n\n  Model Size     Weights Only     + KV Cache (2K ctx)\n  ─────────────  ──────────────   ─────────────────\n  7B params      14 GB            ~16 GB  (1× A100)\n  13B params     26 GB            ~30 GB  (1× A100)\n  70B params     140 GB           ~160 GB (2× A100)\n  175B params    350 GB           ~400 GB (5× A100)\n\n  Rule of thumb: ~2 bytes per parameter in FP16',
        },
        {
          label: '5. Scaling Laws',
          description: 'The most important discovery in modern AI: performance improves *predictably* as you increase data, parameters, and compute. This is not hope — it\'s a mathematical relationship.\n\nThe Kaplan et al. (2020) scaling laws showed:\n\nLoss ∝ 1/N^α × 1/D^β × 1/C^γ\n\nWhere N = parameters, D = data, C = compute, and α, β, γ are constants.\n\nKey insight: you can *predict* how good a model will be before you finish training it, just from the scaling curves. This is why companies confidently invest $100M+ in training — they can estimate the outcome.\n\nThe Chinchilla paper (2022, Hoffmann et al.) refined this: for a fixed compute budget, there\'s an optimal ratio of parameters to training tokens. Chinchilla showed that most models were undertrained — you should use more data and fewer parameters than people assumed.\n\nFor system design, scaling laws mean:\n- Bigger is reliably better (within the scaling regime)\n- You can trade off model size vs data quantity\n- Diminishing returns eventually set in, but we haven\'t hit the wall yet for most tasks',
          diagram: 'Scaling Law (simplified):\n\n  Loss (lower = better)\n   │\n   │╲\n   │  ╲\n   │    ╲\n   │      ╲╲\n   │         ╲╲╲\n   │             ╲╲╲╲╲╲╲╲╲───────\n   │\n   └─────────────────────────────── Compute / Data / Parameters\n\n  Smooth, predictable improvement\n  (power law relationship)',
        },
      ],
    },

    // ── ESTIMATION: TRAINING COMPUTE ──────────────────────
    {
      type: 'estimation_calc',
      id: 'ch01l02-training-calc',
      title: 'Back-of-Envelope: Training Compute',
      scenario: 'Estimate the training compute (in FLOPs) and cost for a language model. The standard approximation is: Training FLOPs ≈ 6 × N × D, where N = number of parameters and D = number of training tokens. GPU cost is approximately $2 per A100-hour, and an A100 achieves about 312 TFLOPS effective throughput.',
      fields: [
        { id: 'params', label: 'Parameters (billions)', unit: 'B', defaultValue: 70, placeholder: 'e.g. 70', hint: 'GPT-3 = 175B, LLaMA 2 = 70B' },
        { id: 'tokens', label: 'Training tokens (trillions)', unit: 'T', defaultValue: 2, placeholder: 'e.g. 2', hint: 'LLaMA 2 used ~2T tokens' },
        { id: 'gpu_tflops', label: 'GPU throughput', unit: 'TFLOPS', defaultValue: 312, placeholder: '312' },
        { id: 'cost_per_hour', label: 'Cost per GPU-hour', unit: '$/hr', defaultValue: 2, placeholder: '2' },
      ],
      formulas: [
        { id: 'total_flops', label: 'Total training FLOPs', expression: '6 * params * 1000000000 * tokens * 1000000000000', unit: 'FLOPs', expectedRange: { min: 1e22, max: 1e25 } },
        { id: 'gpu_seconds', label: 'GPU-seconds needed', expression: 'total_flops / (gpu_tflops * 1000000000000)', unit: 'seconds', expectedRange: { min: 1e5, max: 1e9 } },
        { id: 'gpu_hours', label: 'GPU-hours needed', expression: 'gpu_seconds / 3600', unit: 'hours', expectedRange: { min: 100, max: 1e6 } },
        { id: 'total_cost', label: 'Estimated cost', expression: 'gpu_hours * cost_per_hour', unit: '$', expectedRange: { min: 200, max: 2000000 } },
      ],
      explanation: 'The "6ND" rule is a widely-used approximation: ~6 FLOPs per parameter per training token (accounting for forward + backward pass). For a 70B model on 2T tokens, that\'s ~8.4 × 10²³ FLOPs, which translates to roughly $1.5M in GPU cost at A100 prices. Real costs are higher due to communication overhead, failed runs, and hyperparameter tuning.',
      caption: 'Try changing the parameters to see how cost scales. Notice that doubling parameters doubles cost, and doubling data also doubles cost.',
    },

    // ── CHINCHILLA OPTIMAL ────────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-chinchilla',
      content: '## The Chinchilla Insight\n\nBefore 2022, the prevailing wisdom was "make the model as big as possible." GPT-3 used 175B parameters but only 300B tokens — about 1.7 tokens per parameter.\n\nThe Chinchilla paper showed the **optimal ratio is roughly 20 tokens per parameter**. A 70B model should be trained on ~1.4 trillion tokens. This means:\n\n- GPT-3 was **massively undertrained** for its size\n- A smaller model trained on more data can outperform a larger model trained on less data\n- **Data is as important as model size**\n\nThis insight reshaped the industry. LLaMA (65B, 1.4T tokens) matched GPT-3 (175B, 300B tokens) at a fraction of the cost.',
    },

    {
      type: 'comparison_table',
      id: 'ch01l02-chinchilla-compare',
      title: 'Chinchilla-Optimal vs Over-Parameterized',
      dimension: 'Training efficiency',
      options: [
        {
          name: 'GPT-3 (2020)',
          description: 'Large model, relatively little data. 175B parameters trained on 300B tokens.',
          pros: [
            'Massive model capacity',
            'Strong few-shot performance',
          ],
          cons: [
            'Undertrained — only 1.7 tokens per parameter',
            'Expensive to serve (175B params needs 5+ A100s)',
            'Much of the capacity is wasted',
          ],
          bestFor: 'Breakthrough demonstration, but not compute-efficient',
          metrics: {
            'Parameters': '175B',
            'Tokens': '300B',
            'Tokens/param ratio': '1.7',
            'Training cost': '~$4.6M',
          },
        },
        {
          name: 'LLaMA 65B (2023)',
          description: 'Smaller model, much more data. Chinchilla-optimal training.',
          pros: [
            'Matches GPT-3 quality with 60% fewer parameters',
            'Cheaper to serve (65B fits on 2 A100s)',
            'Better tokens-per-parameter ratio',
          ],
          cons: [
            'Requires more training data (harder to curate)',
            'Longer training time per run',
          ],
          bestFor: 'Production deployment — same quality, lower serving cost',
          metrics: {
            'Parameters': '65B',
            'Tokens': '1.4T',
            'Tokens/param ratio': '21.5',
            'Training cost': '~$2.4M',
          },
        },
      ],
    },

    // ── SCALING LAWS DEEP DIVE ────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-scaling-deep',
      content: '## Scaling Laws in Practice\n\nScaling laws tell us that model performance (measured by loss) follows a **power law** relationship with three variables:\n\n- **N** — number of parameters\n- **D** — dataset size (tokens)\n- **C** — compute budget (FLOPs)\n\nThe key relationships:\n\n- Loss decreases as a power law of N: **L(N) ∝ N^(-0.076)**\n- Loss decreases as a power law of D: **L(D) ∝ D^(-0.095)**\n- Loss decreases as a power law of C: **L(C) ∝ C^(-0.050)**\n\nNotice the exponents are small and negative. This means improvement is real but gradual — you need a **10x increase** in compute to get a meaningful quality jump. This is why training costs are escalating so rapidly.\n\nThe practical implication: if you plot loss vs. compute on a log-log graph, you get a straight line. You can extend this line to predict the loss of a model you haven\'t trained yet. This is how labs justify spending $100M+ before seeing results.',
    },

    {
      type: 'inline_quiz',
      id: 'ch01l02-quiz-scaling',
      question: {
        id: 'ch01l02-iq1',
        prompt: 'According to the Chinchilla paper, what is the approximately optimal ratio of training tokens to parameters?',
        type: 'multiple_choice',
        options: ['1 token per parameter', '5 tokens per parameter', '20 tokens per parameter', '100 tokens per parameter'],
        correctAnswer: '20 tokens per parameter',
        explanation: 'The Chinchilla paper showed the optimal ratio is roughly 20 tokens per parameter. This means a 70B parameter model should be trained on approximately 1.4 trillion tokens for compute-optimal training.',
      },
    },

    // ── EMERGENT ABILITIES ────────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-emergence',
      content: '## Emergent Abilities\n\nOne of the most surprising findings from scaling: abilities that appear *suddenly* once a model crosses a size threshold.\n\nSmall models cannot do chain-of-thought reasoning, arithmetic, or code generation at all. Then at some critical scale, these abilities appear almost overnight. This phenomenon is called **emergence**.\n\nExamples of emergent abilities:\n- **Chain-of-thought reasoning**: Absent in models below ~100B, then suddenly effective\n- **In-context learning**: Small models ignore examples in the prompt; large models learn from them\n- **Code generation**: Requires sufficient model capacity to learn programming syntax and semantics\n- **Multilingual transfer**: Large models trained primarily on English can suddenly translate between languages they saw little of\n\nThere is active debate about whether emergence is "real" (a phase transition) or an artifact of how we measure it. Regardless, the practical effect is clear: there are capability thresholds that smaller models simply cannot reach.',
    },

    {
      type: 'hint',
      id: 'ch01l02-hint-emergence',
      summary: 'Why emergence matters for system design',
      content: 'Emergence means you cannot always use a smaller, cheaper model and expect it to "sort of work." Some tasks have hard capability cliffs — either the model can do it or it cannot. This is why model selection in system design is so consequential: saving money with a smaller model may not just reduce quality, it may eliminate the capability entirely.',
    },

    // ── THE FLYWHEEL ──────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-flywheel',
      content: '## The GenAI Flywheel\n\nAll five pillars reinforce each other in a virtuous cycle:\n\n1. **Better hardware** (H100 → B200) enables more compute per dollar\n2. **More compute** enables training larger models on more data\n3. **Larger models** produce better results, attracting more users\n4. **More users** generate revenue and feedback data\n5. **More revenue** funds the next generation of hardware and data\n\nThis flywheel is why progress feels exponential. It is also why the field is dominated by well-funded organizations — the barrier to entry is the capital required to spin the flywheel.',
    },

    {
      type: 'step_through',
      id: 'ch01l02-flywheel-viz',
      title: 'The GenAI Flywheel',
      steps: [
        {
          label: 'Hardware',
          description: 'NVIDIA, Google, and others build faster, more efficient AI chips. The H100 is ~3x faster than A100 for LLM workloads. The B200 promises another ~2.5x jump.',
          diagram: '  A100 (2020) → H100 (2022) → B200 (2024) → ...\n    312 TFLOPS   989 TFLOPS    ~2500 TFLOPS\n\n  GPU cost/performance improves ~2-3x every 2 years',
        },
        {
          label: 'Compute',
          description: 'With better hardware, organizations can afford more total compute. Training runs that cost $100M become feasible. The total compute used for the largest training runs doubles roughly every 6-10 months.',
          diagram: '  Training compute (petaFLOP-days, log scale):\n\n  2018:    GPT-1        ~60\n  2020:    GPT-3     ~3,640\n  2023:    GPT-4   ~100,000+\n\n  10x every ~2 years',
        },
        {
          label: 'Model Quality',
          description: 'Scaling laws guarantee: more compute → lower loss → better performance. Each new model generation is meaningfully more capable than the last, crossing new emergence thresholds.',
        },
        {
          label: 'Users & Revenue',
          description: 'Better models attract users. OpenAI went from $0 to ~$2B annual revenue in under 2 years. This revenue funds the next round of investment in data, compute, and research.',
        },
        {
          label: 'Data & Feedback',
          description: 'Users generate interaction data. RLHF (Reinforcement Learning from Human Feedback) uses this to fine-tune models. The models improve, attracting more users. The flywheel accelerates.',
          diagram: '  Users interact → Feedback collected → RLHF training\n       ↑                                      ↓\n       └──── Better model ←── Improved quality ─┘',
        },
      ],
    },

    // ── SUMMARY ───────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l02-summary',
      content: '## Key Takeaways\n\n- GenAI gained popularity because it crossed a **capability threshold** — models became useful enough for real products, and chat interfaces made them accessible to everyone.\n- Five pillars drive GenAI\'s power: **data** (trillions of tokens), **parameters** (billions to trillions), **compute** (10²³–10²⁵ FLOPs), **hardware** (specialized GPUs/TPUs), and **scaling laws** (predictable improvement).\n- The **Chinchilla insight**: optimal training uses ~20 tokens per parameter. Data matters as much as model size.\n- **Emergent abilities** appear at scale thresholds — smaller models may completely lack capabilities that large models have.\n- The **GenAI flywheel** (hardware → compute → quality → users → revenue → hardware) is why progress feels exponential.\n- For system design: understanding these pillars helps you estimate costs, choose model sizes, and plan infrastructure.',
    },
  ],
  quiz: {
    id: 'ch01l02-quiz',
    lessonId: 'ch01l02',
    questions: [
      {
        id: 'ch01l02-q1',
        type: 'multiple_choice',
        prompt: 'Which of the following best explains why GenAI became mainstream in late 2022?',
        options: [
          'A fundamentally new algorithm was invented',
          'GPU prices dropped by 90%',
          'Models crossed a capability threshold and a chat interface made them accessible',
          'Governments mandated AI adoption',
        ],
        correctIndex: 2,
        explanation: 'GenAI went mainstream because models like GPT-3.5 became genuinely useful, and ChatGPT\'s simple chat interface made the capability accessible to non-technical users — driving viral adoption.',
        points: 10,
      },
      {
        id: 'ch01l02-q2',
        type: 'multiple_choice',
        prompt: 'The standard approximation for training FLOPs is:',
        options: [
          'FLOPs ≈ 2 × N × D',
          'FLOPs ≈ 6 × N × D',
          'FLOPs ≈ N² × D',
          'FLOPs ≈ N × D²',
        ],
        correctIndex: 1,
        explanation: 'The widely-used "6ND" rule approximates training compute as ~6 FLOPs per parameter per training token, accounting for both the forward and backward pass.',
        points: 10,
      },
      {
        id: 'ch01l02-q3',
        type: 'multiple_choice',
        prompt: 'A 70B parameter model stored in FP16 (2 bytes per parameter) requires approximately how much GPU memory for weights alone?',
        options: [
          '14 GB',
          '70 GB',
          '140 GB',
          '350 GB',
        ],
        correctIndex: 2,
        explanation: '70 billion parameters × 2 bytes per parameter = 140 billion bytes = 140 GB. This is why 70B models typically need at least 2 A100 GPUs (80 GB each) just for the model weights.',
        points: 10,
      },
      {
        id: 'ch01l02-q4',
        type: 'fill_blank',
        prompt: 'The Chinchilla paper showed that the compute-optimal training ratio is approximately ___ tokens per parameter.',
        acceptedAnswers: ['20', 'twenty'],
        caseSensitive: false,
        explanation: 'Chinchilla (Hoffmann et al., 2022) demonstrated that for a fixed compute budget, the optimal allocation is roughly 20 training tokens per model parameter.',
        points: 10,
      },
      {
        id: 'ch01l02-q5',
        type: 'multiple_choice',
        prompt: 'What are "emergent abilities" in large language models?',
        options: [
          'Abilities that are programmed explicitly by engineers',
          'Abilities that appear suddenly once models cross a scale threshold',
          'Abilities that all models have regardless of size',
          'Abilities that decrease as models get larger',
        ],
        correctIndex: 1,
        explanation: 'Emergent abilities are capabilities (like chain-of-thought reasoning and in-context learning) that are absent in smaller models but appear abruptly once the model crosses a critical size threshold.',
        points: 10,
      },
      {
        id: 'ch01l02-q6',
        type: 'multiple_choice',
        prompt: 'Scaling laws describe model performance as a function of data, parameters, and compute. The relationship is:',
        options: [
          'Linear — doubling compute doubles performance',
          'Exponential — small increases in compute give huge gains',
          'Power law — predictable improvement, but requires ~10x compute for each quality jump',
          'Logarithmic — rapid improvement at first, then zero change',
        ],
        correctIndex: 2,
        explanation: 'Scaling laws follow a power law: loss decreases as a predictable power of compute, data, and parameters. The exponents are small (around -0.05 to -0.10), meaning you need roughly 10x more resources for each meaningful quality improvement.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
