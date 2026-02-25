import type { LessonData } from '../../../types'

export const lesson: LessonData = {
  meta: {
    id: 'ch08l03',
    chapter: 8,
    lesson: 3,
    title: 'Audio & Video Systems',
    subtitle: 'Designing GenAI systems for speech, music, and video generation and understanding.',
    estimatedMinutes: 20,
    tags: ['audio', 'video', 'speech'],
    prerequisites: ['ch08l02'],
  },
  blocks: [
    {
      type: 'text',
      id: 'ch08l03-intro',
      content: '## Audio & Video Systems\n\nGenAI extends beyond text and images to **speech synthesis** (TTS), **speech recognition** (ASR), **music generation**, and **video generation/editing**. Each modality brings unique infrastructure challenges.\n\nWe\'ll explore system designs for real-time speech (Whisper, ElevenLabs), music generation (MusicGen), and video systems (Sora-like architectures), covering streaming, latency optimization, and multi-modal pipelines.',
    },
    {
      type: 'hint',
      id: 'ch08l03-hint1',
      summary: 'Streaming is essential for audio/video',
      content: 'Users expect real-time interaction with audio systems. Design for streaming from the start: chunk-based processing, WebSocket connections, progressive playback, and pipeline parallelism where generation of chunk N+1 overlaps with delivery of chunk N.',
    },
  ],
  quiz: {
    id: 'ch08l03-quiz',
    lessonId: 'ch08l03',
    questions: [
      {
        id: 'ch08l03-q1',
        type: 'multiple_choice',
        prompt: 'Why is streaming architecture critical for audio GenAI systems?',
        options: [
          'It reduces model size',
          'Users expect real-time interaction, requiring progressive output delivery',
          'Streaming is only needed for video, not audio',
          'It eliminates the need for GPUs',
        ],
        correctIndex: 1,
        explanation: 'Audio systems require real-time interaction. Streaming architecture enables progressive delivery where users hear output as it is generated, rather than waiting for the entire audio to be produced before playback begins.',
        points: 10,
      },
    ],
    passingScore: 70,
  },
}
