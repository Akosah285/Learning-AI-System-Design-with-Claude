import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch10l03',
    chapter: 10,
    lesson: 3,
    title: 'Storage & Bandwidth Calc',
    subtitle: 'Estimate retained data and transfer load from volume, size, and retention assumptions.',
    estimatedMinutes: 10,
    tags: ['estimation', 'storage', 'bandwidth'],
    prerequisites: ['ch10l02'],
  },
  intro: '## Your goal\n\nBy the end, you can estimate daily data growth, retained storage, and average transfer rate from a small set of explicit assumptions.\n\n## Estimate the media path\n\nImagine a service receives 100,000 uploads each day, averaging 0.2 MB. That is about 20,000 MB, or roughly 19.5 GiB, of new data per day using 1,024 MB per GiB. If all uploads remain for 30 days, raw retained data approaches 586 GiB before replicas, indexes, or derived files.\n\nThe estimate depends on actual file sizes, compression, retention, and storage overhead. For bandwidth, divide data transferred by time and convert units consistently. Label whether the number is average ingress, peak transfer, or total stored data.',
  stepsTitle: 'Estimate storage and network',
  steps: [
    { label: 'Count daily items', description: 'Estimate uploads or generated files per day and state whether retries or multiple outputs are included.' },
    { label: 'Multiply by size', description: 'Use an average or a distribution for payload size; retain the units in the calculation.' },
    { label: 'Apply retention', description: 'Multiply daily growth by the retention window, then add replicas or derived data if the design requires them.' },
    { label: 'Convert to bandwidth', description: 'Divide transferred bits by seconds in the measurement window, then test peaks separately from the daily average.' },
  ],
  firstCheck: {
    prompt: 'What is the raw storage estimate for 100,000 files/day at 0.2 MB each?',
    options: ['About 20,000 MB/day', 'About 2,000 MB/day', 'About 200 MB/day', 'About 200,000,000 MB/day'],
    correctIndex: 0,
    explanation: '100,000 × 0.2 MB = 20,000 MB per day before retention and storage overhead.',
  },
  continuation: '## Storage growth is not bandwidth\n\nStorage is the amount retained at a point in time; bandwidth is the rate of data transfer. The same daily volume can have a low average transfer rate if spread evenly or a high peak if uploads arrive together. For a first estimate, divide megabytes by the time window and convert to megabits per second using eight bits per byte; validate peak periods separately.\n\nAccount for replicas, indexes, temporary files, backups, and generated derivatives when they are part of the design. Apply access controls and retention policies to source media and derived data. Compare the estimate with observed payload distributions before provisioning.',
  secondCheck: {
    prompt: 'Why can average daily bandwidth underestimate network capacity needs?',
    options: ['Uploads may arrive in bursts that create higher peak transfer rates', 'Daily volume always equals peak rate', 'Storage and bandwidth are identical units', 'Retention increases upload rate automatically'],
    correctIndex: 0,
    explanation: 'An average spreads work over time; bursty arrivals can require more peak capacity.',
  },
  hint: { summary: 'Keep storage and rate units distinct', content: 'MB/day describes volume over a time window; Mbps describes bits transferred per second. Convert explicitly before comparing them.' },
  extraBlock: {
    type: 'estimation_calc',
    id: 'ch10l03-storage-calc',
    title: 'Explore upload growth',
    scenario: 'Estimate raw storage growth and average ingress from uploads. The storage estimate uses 1,024 MB per GiB; real systems also need overhead and peak analysis.',
    fields: [
      { id: 'dailyRequests', label: 'Uploads per day', unit: 'uploads', defaultValue: 100000 },
      { id: 'averagePayloadMB', label: 'Average payload', unit: 'MB', defaultValue: 0.2 },
      { id: 'retentionDays', label: 'Retention window', unit: 'days', defaultValue: 30 },
    ],
    formulas: [
      { id: 'dailyGB', label: 'New data per day', expression: 'dailyRequests * averagePayloadMB / 1024', unit: 'GiB/day', expectedRange: { min: 18, max: 21 } },
      { id: 'retainedGB', label: 'Raw retained data', expression: 'dailyGB * retentionDays', unit: 'GiB', expectedRange: { min: 540, max: 630 } },
      { id: 'averageMbps', label: 'Average ingress rate', expression: 'dailyRequests * averagePayloadMB * 8 / 86400', unit: 'Mbps', expectedRange: { min: 1.7, max: 2 } },
    ],
    explanation: 'These estimates ignore replicas, compression, indexes, and bursts. Average ingress assumes uploads are evenly spread across 86,400 seconds; measure or estimate a peak factor for capacity planning.',
  },
  review: [
    { prompt: 'What is storage growth for 100,000 uploads at 0.2 MB each?', options: ['20,000 MB/day', '2,000 MB/day', '200 MB/day', '2 MB/day'], correctIndex: 0, explanation: 'Multiply upload count by average payload size.' },
    { prompt: 'What does a retention window change?', options: ['The amount of accumulated data kept over time', 'The size of each upload', 'The model’s tokenization', 'The number of user requests'], correctIndex: 0, explanation: 'Longer retention accumulates more raw data if daily volume is unchanged.' },
    { prompt: 'How does bandwidth differ from storage?', options: ['Bandwidth is a transfer rate; storage is retained volume', 'They are interchangeable units', 'Storage is always measured per second', 'Bandwidth describes retention days'], correctIndex: 0, explanation: 'Keep units and time boundaries distinct when estimating.' },
    { prompt: 'Why estimate peaks separately?', options: ['Traffic may arrive unevenly, exceeding the daily average rate', 'Averages always include every burst', 'Peak rates require no measurement', 'Peak and average are identical'], correctIndex: 0, explanation: 'Bursts can require more network or service capacity than average volume implies.' },
  ],
})
