import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch01l01',
    chapter: 1,
    lesson: 1,
    title: 'GenAI Overview',
    subtitle: 'Discriminative vs generative models — understanding the full landscape before we design systems around them.',
    estimatedMinutes: 25,
    tags: ['fundamentals', 'overview', 'models'],
    prerequisites: [],
  },
  blocks: [
    // ── INTRO ──────────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l01-intro',
      content: '## GenAI Overview\n\nBefore we design systems that serve generative AI, we need to understand what generative AI actually *is* — and how it differs from the models you may already know.\n\nMachine learning models fall into two broad families: **discriminative models** that learn boundaries between classes, and **generative models** that learn to produce entirely new data. This lesson walks through both families so you have the vocabulary and intuition needed for every chapter that follows.',
    },

    // ── DISCRIMINATIVE vs GENERATIVE ──────────────────────
    {
      type: 'text',
      id: 'ch01l01-two-families',
      content: '## Two Families of Models\n\nThe simplest way to tell them apart:\n\n- **Discriminative models** learn the decision boundary between classes. Given an input *x*, they output a label *y*. Formally they model **P(y | x)**.\n- **Generative models** learn the underlying data distribution itself. They can produce brand-new samples that look like the training data. Formally they model **P(x)** or **P(x, y)**.\n\nA discriminative model can tell you whether a photo contains a cat. A generative model can *draw* you a new cat photo that never existed before.',
    },

    {
      type: 'comparison_table',
      id: 'ch01l01-compare-families',
      title: 'Discriminative vs Generative at a Glance',
      dimension: 'Modeling approach',
      options: [
        {
          name: 'Discriminative',
          description: 'Learns boundaries between classes. Maps inputs to outputs directly.',
          pros: [
            'Generally higher accuracy on classification tasks',
            'Simpler to train and interpret',
            'Less data needed for good performance',
          ],
          cons: [
            'Cannot generate new data samples',
            'Does not model the input distribution',
            'Limited to the task it was trained for',
          ],
          bestFor: 'Classification, regression, structured prediction',
          metrics: {
            'Models': 'P(y | x)',
            'Output': 'Labels / scores',
            'Example': 'Is this email spam?',
          },
        },
        {
          name: 'Generative',
          description: 'Learns the full data distribution. Can produce entirely new, realistic samples.',
          pros: [
            'Can generate new data (text, images, audio)',
            'Models the full joint distribution',
            'Enables creative and open-ended applications',
          ],
          cons: [
            'Harder to train and evaluate',
            'Higher computational cost',
            'Outputs can be unpredictable or hallucinated',
          ],
          bestFor: 'Content creation, data augmentation, simulation',
          metrics: {
            'Models': 'P(x) or P(x, y)',
            'Output': 'New samples',
            'Example': 'Write me a poem about the sea',
          },
        },
      ],
    },

    // ── DISCRIMINATIVE MODELS ─────────────────────────────
    {
      type: 'text',
      id: 'ch01l01-disc-heading',
      content: '## Discriminative Models\n\nThese are the workhorses of traditional ML. They answer the question: *"Given this input, which class does it belong to?"* Let\'s walk through the key ones.',
    },

    {
      type: 'step_through',
      id: 'ch01l01-disc-models',
      title: 'Discriminative Models — Step by Step',
      steps: [
        {
          label: 'Logistic Regression',
          description: 'The simplest classifier. It fits a linear boundary and applies a sigmoid function to output a probability between 0 and 1. Despite the name, it is a classification algorithm, not regression.\n\nStrengths: Fast, interpretable, great baseline.\nWeakness: Cannot capture non-linear patterns without feature engineering.',
          diagram: 'Input features  →  [w₁x₁ + w₂x₂ + ... + b]  →  σ(z) = 1/(1+e⁻ᶻ)  →  P(y=1|x)\n\n  If P ≥ 0.5 → Class 1\n  If P < 0.5 → Class 0',
        },
        {
          label: 'Support Vector Machines (SVMs)',
          description: 'SVMs find the hyperplane that maximizes the margin between two classes. The "support vectors" are the data points closest to the boundary — they define it.\n\nThe kernel trick allows SVMs to draw non-linear boundaries by mapping data into higher dimensions without actually computing those dimensions.\n\nStrengths: Effective in high-dimensional spaces, robust to overfitting with proper regularization.\nWeakness: Slow on very large datasets; not natively probabilistic.',
          diagram: '          Class A  (●)           |           Class B  (○)\n              ●                  |                ○\n           ●  ●                  |              ○  ○\n         ●      ●    ← margin → | ← margin →  ○\n           ●  ●                  |              ○  ○\n              ●                  |                ○\n                        ↑\n               Maximum-margin hyperplane',
        },
        {
          label: 'Decision Trees',
          description: 'A tree of if-then rules learned from data. At each node, the algorithm picks the feature and threshold that best splits the data (measured by Gini impurity or information gain).\n\nStrengths: Highly interpretable — you can read the rules. Handles both numerical and categorical features.\nWeakness: Prone to overfitting. A single tree is often too simple for complex problems.\n\nIn practice, ensembles like Random Forests and Gradient Boosted Trees (XGBoost, LightGBM) combine many trees for much better performance.',
          diagram: '              [Age > 30?]\n              /         \\\n           Yes           No\n          /               \\\n   [Income > 50K?]    [Student?]\n      /      \\          /     \\\n   Yes       No       Yes     No\n  Approve   Deny    Approve  Deny',
        },
        {
          label: 'K-Nearest Neighbors (KNN)',
          description: 'The laziest algorithm — literally. KNN stores the entire training set and classifies new points by majority vote of the K closest neighbors.\n\nNo training phase at all. All the work happens at prediction time.\n\nStrengths: Simple, no assumptions about data distribution.\nWeakness: Very slow at inference for large datasets (must scan all points). Sensitive to irrelevant features and the choice of K.',
          diagram: '  New point (?) surrounded by neighbors:\n\n      ●  ○  ●\n        ○ ? ●     K = 5 → 3 ● vs 2 ○ → predict ●\n      ●  ●  ○',
        },
        {
          label: 'Neural Networks (Discriminative)',
          description: 'Neural networks stack layers of linear transformations + non-linear activations. A feedforward network with one hidden layer can approximate any function (universal approximation theorem).\n\nDeep neural networks — with many layers — learn hierarchical features automatically. Convolutional Neural Networks (CNNs) dominate image classification. Transformers dominate text classification.\n\nStrengths: State-of-the-art accuracy on complex tasks. Automatic feature learning.\nWeakness: Require large datasets, expensive to train, harder to interpret.',
          diagram: 'Input      Hidden Layer(s)      Output\n\n  x₁ ──→  [h₁]  [h₂]  [h₃]  ──→  ŷ\n  x₂ ──→  [h₁]  [h₂]  [h₃]  ──→\n  x₃ ──→  [h₁]  [h₂]  [h₃]\n\n  Each arrow = weight × input + bias\n  Each node = activation(weighted sum)',
        },
      ],
    },

    {
      type: 'inline_quiz',
      id: 'ch01l01-quiz-disc',
      question: {
        id: 'ch01l01-iq1',
        prompt: 'Which discriminative model uses the "kernel trick" to create non-linear decision boundaries?',
        type: 'multiple_choice',
        options: ['Logistic Regression', 'Support Vector Machines', 'Decision Trees', 'K-Nearest Neighbors'],
        correctAnswer: 'Support Vector Machines',
        explanation: 'SVMs use the kernel trick to implicitly map data into a higher-dimensional space where a linear separator becomes a non-linear boundary in the original space.',
      },
    },

    // ── GENERATIVE MODELS ─────────────────────────────────
    {
      type: 'text',
      id: 'ch01l01-gen-heading',
      content: '## Generative Models\n\nNow we enter the territory this entire course is about. Generative models learn the underlying distribution of the data and can produce new samples from it. The field has progressed from simple statistical models to the powerful deep generative models that power ChatGPT, DALL-E, and Stable Diffusion.\n\nLet\'s walk through the evolution — from classical to modern.',
    },

    {
      type: 'step_through',
      id: 'ch01l01-gen-models',
      title: 'Generative Models — From Classical to Modern',
      steps: [
        {
          label: 'Naive Bayes',
          description: 'The simplest generative classifier. It models P(x | y) for each class using Bayes\' theorem, assuming all features are conditionally independent given the class label.\n\nP(y | x) = P(x | y) × P(y) / P(x)\n\nThe "naive" assumption (feature independence) is almost never true in practice, but the model works surprisingly well for text classification (spam detection, sentiment analysis).\n\nStrengths: Fast, works well with small data, good baseline for text.\nWeakness: The independence assumption limits expressiveness.',
          diagram: '  Bayes\' Theorem:\n\n  P(spam | words) = P(words | spam) × P(spam)\n                    ─────────────────────────\n                           P(words)\n\n  "Naive" = assume each word is independent:\n  P(words | spam) = P(w₁|spam) × P(w₂|spam) × ... × P(wₙ|spam)',
        },
        {
          label: 'Gaussian Mixture Models (GMMs)',
          description: 'A GMM models the data as a mixture of K Gaussian (bell-curve) distributions. Each cluster has its own mean, variance, and weight. The model learns these parameters using the Expectation-Maximization (EM) algorithm.\n\nOnce trained, you can sample from the mixture to generate new data points.\n\nStrengths: Flexible density estimation, soft cluster assignments.\nWeakness: Must choose K upfront. Struggles with high-dimensional data.',
          diagram: '  Data Distribution = weighted sum of Gaussians:\n\n  P(x) = π₁·N(μ₁,σ₁) + π₂·N(μ₂,σ₂) + π₃·N(μ₃,σ₃)\n\n     ╱╲        ╱╲       ╱╲\n    ╱  ╲  +   ╱  ╲  +  ╱  ╲   =   combined curve\n   ╱    ╲    ╱    ╲   ╱    ╲\n  ─────────────────────────────',
        },
        {
          label: 'Hidden Markov Models (HMMs)',
          description: 'HMMs model sequential data by assuming a hidden state that transitions over time, and each hidden state emits an observable output.\n\nThey were the backbone of speech recognition for decades before deep learning took over.\n\nThree core problems: (1) Given observations, what\'s the most likely state sequence? (Viterbi algorithm) (2) What\'s the probability of the observations? (Forward algorithm) (3) Learn the model parameters? (Baum-Welch / EM)\n\nStrengths: Natural fit for time series and sequential data.\nWeakness: Markov assumption (only the previous state matters) is limiting.',
          diagram: '  Hidden states:   S₁ ──→ S₂ ──→ S₃ ──→ S₄\n                    ↓       ↓       ↓       ↓\n  Observations:    O₁      O₂      O₃      O₄\n\n  Transition probs: P(Sₜ | Sₜ₋₁)\n  Emission probs:   P(Oₜ | Sₜ)',
        },
        {
          label: 'Boltzmann Machines',
          description: 'Energy-based models inspired by statistical physics. A Restricted Boltzmann Machine (RBM) has visible units (input) and hidden units, with connections only between layers — no within-layer connections.\n\nLearning minimizes the "energy" of training data configurations. Once trained, the model can generate new samples by running a process called Gibbs sampling.\n\nHistorically important: RBMs were used for pre-training deep networks (2006, Hinton) before modern techniques made them less necessary.\n\nStrengths: Solid theoretical foundation, good for learning latent representations.\nWeakness: Training is slow and approximate (requires MCMC sampling).',
          diagram: '  Restricted Boltzmann Machine:\n\n  Hidden:    h₁   h₂   h₃   h₄\n              ╲╱ ╲╱ ╲╱ ╲╱ ╲╱\n              ╱╲ ╱╲ ╱╲ ╱╲ ╱╲\n  Visible:   v₁   v₂   v₃   v₄   v₅\n\n  No connections within a layer\n  Energy: E(v,h) = -Σᵢ aᵢvᵢ - Σⱼ bⱼhⱼ - Σᵢⱼ wᵢⱼvᵢhⱼ',
        },
        {
          label: 'Variational Autoencoders (VAEs)',
          description: 'VAEs are the first modern deep generative model. They combine an encoder (maps data to a latent distribution) with a decoder (maps latent samples back to data).\n\nThe key innovation: the latent space is forced to be a smooth, continuous distribution (typically a Gaussian). This means you can sample random points from the latent space and decode them into realistic new data.\n\nTraining uses a loss with two terms: reconstruction loss (decoded output should match input) + KL divergence (latent distribution should be close to a standard normal).\n\nStrengths: Principled probabilistic framework, smooth latent space, fast sampling.\nWeakness: Outputs tend to be blurry compared to GANs.',
          diagram: '  Input x ──→ [Encoder] ──→ μ, σ  ──→ z ~ N(μ,σ²) ──→ [Decoder] ──→ x̂\n\n  Loss = Reconstruction(x, x̂) + KL(q(z|x) || p(z))\n\n  At generation time:\n  z ~ N(0, 1) ──→ [Decoder] ──→ new sample',
        },
        {
          label: 'Generative Adversarial Networks (GANs)',
          description: 'GANs pit two neural networks against each other in a game:\n\n- The **Generator** creates fake data from random noise.\n- The **Discriminator** tries to tell real data from fakes.\n\nThey train together: the Generator gets better at fooling the Discriminator, while the Discriminator gets better at detecting fakes. At equilibrium, the Generator produces data indistinguishable from real data.\n\nGANs revolutionized image generation (StyleGAN, BigGAN) and remain important for image-to-image translation (pix2pix, CycleGAN).\n\nStrengths: Extremely sharp, realistic outputs.\nWeakness: Training is unstable (mode collapse, oscillation). Hard to evaluate.',
          diagram: '  Random noise z ──→ [Generator G] ──→ fake image\n                                          ↓\n  Real image ──────────────────────→ [Discriminator D] ──→ Real or Fake?\n\n  G wants: D(G(z)) → 1  (fool D)\n  D wants: D(real) → 1,  D(G(z)) → 0  (catch fakes)',
        },
        {
          label: 'Diffusion Models',
          description: 'Diffusion models work in two phases:\n\n1. **Forward process**: Gradually add Gaussian noise to data over T steps until it becomes pure noise.\n2. **Reverse process**: Train a neural network to predict and remove the noise at each step, recovering the original data.\n\nTo generate: start with pure noise and run the learned reverse process.\n\nDiffusion models power Stable Diffusion, DALL-E 2/3, and Midjourney. They produce the highest-quality images of any generative model.\n\nStrengths: State-of-the-art image quality, stable training, strong theoretical backing.\nWeakness: Slow generation (many denoising steps). Mitigated by techniques like DDIM and latent diffusion.',
          diagram: '  Forward (add noise):     x₀ → x₁ → x₂ → ... → xₜ  (pure noise)\n                           ↓    ↓    ↓          ↓\n                          +ε₁  +ε₂  +ε₃  ...   +εₜ\n\n  Reverse (denoise):       xₜ → x̂ₜ₋₁ → ... → x̂₁ → x̂₀  (clean image)\n                           ↓\n                    Neural net predicts noise εₜ at each step',
        },
        {
          label: 'Autoregressive Models',
          description: 'Autoregressive models generate data one element at a time, conditioning each new element on all previously generated elements:\n\nP(x) = P(x₁) × P(x₂|x₁) × P(x₃|x₁,x₂) × ...\n\nThis is the architecture behind GPT, LLaMA, Claude, and virtually every large language model. For text, the model predicts the next token given all previous tokens.\n\nFor images, models like PixelCNN generate one pixel at a time.\n\nStrengths: Exact likelihood computation, scales beautifully with data and compute (scaling laws), most capable text generation.\nWeakness: Sequential generation is inherently slow (cannot parallelize generation). Each token depends on all previous tokens.',
          diagram: '  Text generation (next-token prediction):\n\n  "The"  → P(cat | The)          → "cat"\n  "The cat" → P(sat | The cat)   → "sat"\n  "The cat sat" → P(on | ...)    → "on"\n  ...\n\n  P(sequence) = P(w₁) × P(w₂|w₁) × P(w₃|w₁,w₂) × ...\n\n  This is how GPT, LLaMA, Claude, and all LLMs work.',
        },
      ],
    },

    {
      type: 'inline_quiz',
      id: 'ch01l01-quiz-gen1',
      question: {
        id: 'ch01l01-iq2',
        prompt: 'Which generative model architecture powers GPT, LLaMA, and Claude?',
        type: 'multiple_choice',
        options: ['Variational Autoencoders', 'GANs', 'Diffusion Models', 'Autoregressive Models'],
        correctAnswer: 'Autoregressive Models',
        explanation: 'All major LLMs (GPT, LLaMA, Claude) are autoregressive models — they generate text one token at a time, with each token conditioned on all previous tokens.',
      },
    },

    // ── EVOLUTION TIMELINE ─────────────────────────────────
    {
      type: 'text',
      id: 'ch01l01-timeline',
      content: '## The Evolution of Generative AI\n\nHere is how these models fit on a rough historical timeline:\n\n- **1950s–1990s**: Naive Bayes, HMMs, GMMs — classical statistical models\n- **2006**: Restricted Boltzmann Machines for deep network pre-training (Hinton)\n- **2013**: Variational Autoencoders (Kingma & Welling)\n- **2014**: Generative Adversarial Networks (Goodfellow et al.)\n- **2017**: Transformer architecture (Vaswani et al.) — enabling modern autoregressive models\n- **2018–2020**: GPT, GPT-2, GPT-3 — scaling autoregressive transformers\n- **2020–2022**: Diffusion models achieve state-of-the-art image quality (DDPM, Stable Diffusion, DALL-E 2)\n- **2023–present**: GPT-4, Claude, Gemini, LLaMA — multimodal, instruction-following LLMs at massive scale\n\nThe key insight: **autoregressive transformers** and **diffusion models** are the two architectures that dominate modern GenAI. Everything else in this course builds systems around them.',
    },

    // ── WHY THIS MATTERS FOR SYSTEM DESIGN ────────────────
    {
      type: 'text',
      id: 'ch01l01-why-matters',
      content: '## Why This Matters for System Design\n\nEach model family has different serving characteristics that directly impact how you design systems:\n\n- **Autoregressive models** (LLMs) generate tokens sequentially — you need **streaming**, **KV-cache management**, and **batching strategies** to serve them efficiently.\n- **Diffusion models** require many forward passes — you need **GPU scheduling**, **latent space optimization**, and **queue-based architectures**.\n- **Embedding models** (discriminative) are fast but require **vector databases** and **approximate nearest neighbor search** at scale.\n\nUnderstanding what is happening inside the model helps you make better infrastructure decisions. That is the theme of this entire course.',
    },

    {
      type: 'hint',
      id: 'ch01l01-hint-interview',
      summary: 'Interview tip: Know the landscape',
      content: 'In a GenAI system design interview, you may be asked to choose between model families for a given problem. Knowing the trade-offs — GANs for sharp images vs. diffusion for quality vs. autoregressive for text — shows you understand the fundamentals, not just the API calls.',
    },

    // ── DECISION TREE: CHOOSING A MODEL ───────────────────
    {
      type: 'decision_tree',
      id: 'ch01l01-choose-model',
      title: 'Which Model Family Should You Use?',
      caption: 'Walk through the decision process for choosing a generative model family.',
      rootNodeId: 'root',
      nodes: [
        {
          id: 'root',
          question: 'What kind of data do you need to generate?',
          options: [
            {
              label: 'Text',
              description: 'Natural language, code, structured text',
              nextNodeId: 'text-node',
              implication: 'Text generation is dominated by autoregressive transformer models.',
              pros: ['Highly capable', 'Well-understood scaling laws'],
              cons: ['Sequential generation is slow', 'High memory for long contexts'],
            },
            {
              label: 'Images',
              description: 'Photos, illustrations, diagrams',
              nextNodeId: 'image-node',
              implication: 'Image generation has multiple viable approaches with different trade-offs.',
              pros: ['Mature ecosystem', 'Many pre-trained models available'],
              cons: ['GPU-intensive', 'Quality vs speed trade-offs'],
            },
            {
              label: 'Audio / Video',
              description: 'Speech, music, video clips',
              nextNodeId: null,
              implication: 'Audio and video generation typically use specialized diffusion or autoregressive architectures. This is a rapidly evolving area — models like Suno (music), ElevenLabs (speech), and Sora (video) each use different approaches.',
              pros: ['Rapidly improving quality'],
              cons: ['Very compute-intensive', 'Less mature than text/image'],
            },
          ],
        },
        {
          id: 'text-node',
          question: 'How much control do you need over the output?',
          options: [
            {
              label: 'High control (structured output)',
              description: 'JSON, SQL, code with exact formatting',
              nextNodeId: null,
              implication: 'Use an autoregressive LLM with constrained decoding (grammar-guided generation) or fine-tune for the specific format. Consider smaller, specialized models for cost efficiency.',
              pros: ['Predictable output format', 'Easier to validate'],
              cons: ['Constrained decoding adds latency'],
            },
            {
              label: 'Creative / open-ended',
              description: 'Stories, conversations, brainstorming',
              nextNodeId: null,
              implication: 'Use a large autoregressive LLM (GPT-4, Claude, etc.) with temperature > 0 for diversity. Larger models generally produce more coherent and creative outputs.',
              pros: ['Maximum flexibility and quality'],
              cons: ['Highest cost per token', 'Non-deterministic output'],
            },
          ],
        },
        {
          id: 'image-node',
          question: 'What matters more: quality or speed?',
          options: [
            {
              label: 'Highest quality',
              description: 'Marketing assets, art, high-res output',
              nextNodeId: null,
              implication: 'Use a diffusion model (Stable Diffusion XL, DALL-E 3). More denoising steps = better quality but slower generation. Latent diffusion reduces cost by working in a compressed space.',
              pros: ['Best image quality available', 'Good prompt adherence'],
              cons: ['Slow generation (seconds to minutes)', 'High GPU cost'],
            },
            {
              label: 'Speed / real-time',
              description: 'Live previews, interactive tools',
              nextNodeId: null,
              implication: 'Use a GAN-based approach or a distilled diffusion model (like SDXL Turbo, LCM). GANs generate in a single forward pass. Distilled diffusion models need only 1-4 steps instead of 20-50.',
              pros: ['Near real-time generation', 'Lower GPU cost per image'],
              cons: ['Lower quality ceiling', 'Less control over output'],
            },
          ],
        },
      ],
      summary: 'In practice, most GenAI systems use autoregressive transformers for text and diffusion models for images. The rest of this course focuses on building production infrastructure around these two dominant architectures.',
    },

    // ── SUMMARY ───────────────────────────────────────────
    {
      type: 'text',
      id: 'ch01l01-summary',
      content: '## Key Takeaways\n\n- **Discriminative models** (logistic regression, SVMs, decision trees, KNN, neural nets) learn P(y|x) — they classify but cannot generate.\n- **Generative models** learn P(x) — they can create new data samples.\n- Classical generative models (Naive Bayes, GMMs, HMMs, Boltzmann machines) laid the groundwork.\n- Modern generative models (VAEs, GANs, diffusion models, autoregressive models) power today\'s AI products.\n- **Autoregressive transformers** (GPT, Claude) dominate text. **Diffusion models** (Stable Diffusion, DALL-E) dominate images.\n- Understanding model architectures helps you make better system design decisions around serving, scaling, and cost.',
    },
  ],
  quiz: {
    id: 'ch01l01-quiz',
    lessonId: 'ch01l01',
    questions: [
      {
        id: 'ch01l01-q1',
        type: 'multiple_choice',
        prompt: 'Discriminative models learn P(y|x) while generative models learn P(x). Which of the following is a generative model?',
        options: [
          'Logistic Regression',
          'Support Vector Machine',
          'Variational Autoencoder (VAE)',
          'K-Nearest Neighbors',
        ],
        correctIndex: 2,
        explanation: 'VAEs are generative models — they learn the data distribution P(x) using an encoder-decoder architecture with a latent space, and can generate entirely new samples.',
        points: 10,
      },
      {
        id: 'ch01l01-q2',
        type: 'multiple_choice',
        prompt: 'Which two model architectures dominate modern GenAI (text and images respectively)?',
        options: [
          'GANs and Boltzmann Machines',
          'Autoregressive Transformers and Diffusion Models',
          'HMMs and VAEs',
          'Decision Trees and Naive Bayes',
        ],
        correctIndex: 1,
        explanation: 'Autoregressive transformers (GPT, Claude, LLaMA) dominate text generation, while diffusion models (Stable Diffusion, DALL-E) dominate image generation.',
        points: 10,
      },
      {
        id: 'ch01l01-q3',
        type: 'multiple_choice',
        prompt: 'What is the key weakness of autoregressive models for text generation?',
        options: [
          'They cannot learn from data',
          'They require labeled training data',
          'Sequential token generation is inherently slow',
          'They only work on images',
        ],
        correctIndex: 2,
        explanation: 'Autoregressive models generate one token at a time, with each token depending on all previous tokens. This sequential nature means generation cannot be fully parallelized, making it inherently slower than single-pass models.',
        points: 10,
      },
      {
        id: 'ch01l01-q4',
        type: 'fill_blank',
        prompt: 'GANs train two networks: a Generator and a ___________.',
        acceptedAnswers: ['Discriminator', 'discriminator'],
        caseSensitive: false,
        explanation: 'GANs pit a Generator (creates fakes) against a Discriminator (detects fakes) in an adversarial game. The Generator improves by trying to fool the Discriminator.',
        points: 10,
      },
      {
        id: 'ch01l01-q5',
        type: 'multiple_choice',
        prompt: 'Diffusion models generate images by:',
        options: [
          'Training a Generator against a Discriminator',
          'Encoding inputs to a latent space and decoding them',
          'Iteratively denoising from random noise over many steps',
          'Predicting the next pixel conditioned on all previous pixels',
        ],
        correctIndex: 2,
        explanation: 'Diffusion models start with pure Gaussian noise and iteratively remove noise over many steps using a trained denoising network, gradually recovering a clean image.',
        points: 10,
      },
      {
        id: 'ch01l01-q6',
        type: 'fill_blank',
        prompt: 'A Variational Autoencoder consists of an Encoder and a ___________.',
        acceptedAnswers: ['Decoder', 'decoder'],
        caseSensitive: false,
        explanation: 'A VAE uses an encoder to map inputs to a latent distribution and a decoder to map samples from that distribution back into data space.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
