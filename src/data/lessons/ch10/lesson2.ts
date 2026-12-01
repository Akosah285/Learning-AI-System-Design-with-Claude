import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch10l02',
    chapter: 10,
    lesson: 2,
    title: 'LLM Cost & Latency Math',
    subtitle: 'Estimate token-based cost and build a latency budget from request stages.',
    estimatedMinutes: 10,
    tags: ['estimation', 'cost', 'latency'],
    prerequisites: ['ch10l01'],
  },
  intro: '## Your goal\n\nBy the end, you can estimate token volume and illustrative model cost, and split a response-time target across system stages.\n\n## Count the work per day\n\nSuppose a product handles 100,000 requests per day, with about 500 input tokens and 100 output tokens each. That is roughly 50 million input tokens and 10 million output tokens per day before retries or caching. To estimate spend, multiply each token volume by the matching current price and add relevant infrastructure and tool costs.\n\nPrices vary by provider and change over time, so use current rate cards for real estimates. Latency also has stages: retrieval, queueing, time to first token, generation, and any tool call. A total budget should leave room for each stage.',
  stepsTitle: 'Build a token and latency estimate',
  steps: [
    { label: 'Set request volume', description: 'Choose a time window and estimate request count, including whether retries are included.' },
    { label: 'Estimate token volume', description: 'Multiply requests by average input and output tokens separately; account for cache behavior only when measured.' },
    { label: 'Apply current rates', description: 'Use the active provider price units for input and output, then add non-model costs and retries.' },
    { label: 'Allocate response time', description: 'Reserve time for retrieval, queueing, model prefill and generation, and tool calls; measure each stage.' },
  ],
  firstCheck: {
    prompt: 'Why calculate input-token and output-token cost separately?',
    options: ['They may use different rates and have different average volumes', 'They use one rate and the same average token volume', 'Only output tokens are billed for every model service', 'Separate rates remove the need to estimate request volume'],
    correctIndex: 0,
    explanation: 'Use the current rate structure for each token category and the corresponding workload volume.',
  },
  continuation: '## Budget latency from the user’s view\n\nA streamed interface can show a first token before the full answer is complete. Track time to first token separately from total response time, and set budgets for retrieval, queueing, generation, and tool execution. Longer outputs usually take longer to finish; output limits can help but may truncate useful answers.\n\nUse percentiles and representative traffic instead of one average. Estimate peak requests and token throughput, then validate with a load test using realistic prompt and completion lengths. Revisit the estimate when provider prices, model behavior, traffic, or product quality requirements change.',
  secondCheck: {
    prompt: 'The user-visible response target is three seconds. What is the useful next step?',
    options: ['Allocate and measure time across retrieval, queueing, generation, and tools', 'Assign the whole target to generation without measuring other stages', 'Ignore time to first token when responses stream to users', 'Estimate request time from parameter count alone'],
    correctIndex: 0,
    explanation: 'A latency budget is actionable when it is split across stages and measured under realistic traffic.',
  },
  hint: { summary: 'Label example prices clearly', content: 'The calculator uses illustrative price inputs only. Replace them with the current rate card before making a real budget decision.' },
  extraBlock: {
    type: 'estimation_calc',
    id: 'ch10l02-token-cost-calc',
    title: 'Explore illustrative token cost',
    caption: 'Default prices are examples, not current provider quotes. Replace them with a verified rate card.',
    scenario: 'Estimate one day of model token cost. Enter prices in currency units per one million tokens and keep input and output rates separate.',
    fields: [
      { id: 'requests', label: 'Requests per day', unit: 'requests', defaultValue: 100000 },
      { id: 'inputTokens', label: 'Input tokens/request', unit: 'tokens', defaultValue: 500 },
      { id: 'outputTokens', label: 'Output tokens/request', unit: 'tokens', defaultValue: 100 },
      { id: 'inputPrice', label: 'Input price', unit: 'currency / 1M tokens', defaultValue: 1 },
      { id: 'outputPrice', label: 'Output price', unit: 'currency / 1M tokens', defaultValue: 3 },
    ],
    formulas: [
      { id: 'inputCost', label: 'Input token cost', expression: 'requests * inputTokens * inputPrice / 1000000', unit: 'currency/day', expectedRange: { min: 45, max: 55 } },
      { id: 'outputCost', label: 'Output token cost', expression: 'requests * outputTokens * outputPrice / 1000000', unit: 'currency/day', expectedRange: { min: 25, max: 35 } },
      { id: 'totalCost', label: 'Total token cost', expression: 'inputCost + outputCost', unit: 'currency/day', expectedRange: { min: 75, max: 85 } },
    ],
    explanation: 'This estimate uses request count × average tokens × price per million tokens. It excludes retries, caching, tools, embeddings, storage, and infrastructure; use current prices and measured token volumes for a budget.',
  },
  review: [
    { prompt: 'How do you estimate input-token volume?', options: ['Requests × average input tokens per request', 'Requests plus the output-token price', 'Latency multiplied by model parameter count', 'Users divided by average tokens per request'], correctIndex: 0, explanation: 'Multiply request count by the average input tokens for the selected time window.' },
    { prompt: 'Why use separate input and output prices?', options: ['Billing rates may differ by token category', 'Both token categories always have the same rate', 'Only output tokens need to be counted', 'Separate prices guarantee a fixed total bill'], correctIndex: 0, explanation: 'Apply the relevant current price to each token category.' },
    { prompt: 'What does a latency budget do?', options: ['Allocates the user-facing target across system stages', 'Guarantees the model meets its quality target', 'Sets current prices for input and output tokens', 'Replaces load testing at expected request volume'], correctIndex: 0, explanation: 'Stage budgets make latency targets measurable and diagnosable.' },
    { prompt: 'What must happen before using an illustrative price in a budget?', options: ['Replace it with a verified current rate and measured workload', 'Assume the example rate does not change over time', 'Omit output tokens from the serving estimate', 'Remove the period over which usage is counted'], correctIndex: 0, explanation: 'Pricing and workload assumptions must reflect the current deployment.' },
  ],
  recall: {
    type: 'fill_blank',
    prompt: 'In a streamed interface, which latency measure captures how quickly the user sees output begin, and should be tracked separately from total response time?',
    acceptedAnswers: ['time to first token', 'TTFT', 'time to first token latency', 'first-token latency'],
    explanation: 'Streaming can show the first token before the full answer is complete, so time to first token and total response time describe different user experiences. Budget and measure both.',
  },
})
