import { createShortLesson } from '../createShortLesson'

export const lesson = createShortLesson({
  meta: {
    id: 'ch08l03',
    chapter: 8,
    lesson: 3,
    title: 'Audio & Video Systems',
    subtitle: 'Choose a media pipeline that preserves useful timing and context without processing everything blindly.',
    estimatedMinutes: 10,
    tags: ['audio', 'video', 'multimodal'],
    prerequisites: ['ch08l02'],
  },
  intro: '## Your goal\n\nBy the end, you can sketch an audio or video processing path and explain how sampling, transcription, and timing affect the result.\n\n## Summarize a support call\n\nA user uploads a short call recording and asks for a summary. The system validates the file, extracts audio, transcribes speech, and may combine transcript text with timestamps or other acoustic cues. A transcript can omit speaker emotion, background sounds, or words that speech recognition misheard. For video, selected frames and audio may both carry important context.\n\nKeep the original media and derived transcript under clear access and retention rules. Use asynchronous processing for longer files and report progress. The product should say what it could not detect rather than presenting a partial transcript as complete.',
  stepsTitle: 'Process a media request',
  steps: [
    { label: 'Check and stage the file', description: 'Validate format, duration, size, permissions, and retention before accepting media for processing.' },
    { label: 'Extract useful signals', description: 'Transcribe speech and preserve timestamps or speaker boundaries when the task needs them.' },
    { label: 'Sample video carefully', description: 'Select frames at a rate appropriate to the task; sparse sampling saves work but can miss brief events.' },
    { label: 'Return a qualified result', description: 'Summarize with links or timestamps where useful, and surface uncertainty or incomplete processing.' },
  ],
  firstCheck: {
    prompt: 'A video question asks what appeared briefly between two scenes. What is a risk of sparse frame sampling?',
    options: ['The brief event may not appear in any sampled frame', 'The transcript captures every visual event between frames', 'Sparse sampling removes the need to retain source media', 'Fewer frames guarantee lower end-to-end latency'],
    correctIndex: 0,
    explanation: 'Less frequent sampling can reduce work but may miss short-lived visual events.',
  },
  continuation: '## Preserve the context your task needs\n\nFor meeting summaries, transcript text may be enough. For troubleshooting or safety review, timing, speaker turns, visual frames, and non-speech sounds may matter. Choose the simplest representation that captures the needed information, then evaluate on recordings with varied accents, noise, duration, and scene changes.\n\nProcessing long recordings can be expensive and may exceed synchronous request limits. Use bounded chunks with overlap where continuity matters, retain timestamps across chunks, and handle partial failures explicitly. Protect recordings and transcripts as potentially sensitive data, and restrict who can access both.',
  secondCheck: {
    prompt: 'Why preserve timestamps when transcribing a recording?',
    options: ['They help connect text back to the relevant moment in the media', 'They verify every transcribed word against the audio', 'They replace permission checks for the recording', 'They reduce the resolution of stored video frames'],
    correctIndex: 0,
    explanation: 'Timestamps support navigation and alignment; they do not guarantee transcription accuracy.',
  },
  hint: { summary: 'Start from the user’s question', content: 'Choose whether the task needs speech, visuals, timing, or non-speech sound. Processing every modality at maximum detail may add cost without improving the answer.' },
  review: [
    { prompt: 'Which source information does a speech-only transcript not represent, even when recognized words are accurate?', options: ['Non-speech sounds and visual context', 'The recognized words and their sequence', 'Timestamps added by the transcription pipeline', 'Speaker turns added by diarization'], correctIndex: 0, explanation: 'A transcript captures recognized speech but not all acoustic or visual information.' },
    { prompt: 'What is a trade-off in video frame sampling?', options: ['Lower processing work can miss brief events', 'More frames always improve accuracy without added cost', 'Frame sampling removes the audio track from the source', 'Choosing a frame rate enforces media access permissions'], correctIndex: 0, explanation: 'Sampling frequency should balance resource use with the temporal detail needed by the task.' },
    { prompt: 'Why use timestamps or speaker boundaries?', options: ['They preserve alignment useful for review and navigation', 'They certify that the recognized words are correct', 'They make task-specific evaluation unnecessary', 'They reduce the amount of source media stored'], correctIndex: 0, explanation: 'Alignment metadata makes it easier to locate and inspect source moments.' },
    { prompt: 'How should long media work be handled?', options: ['Use bounded processing with explicit progress and partial-failure behavior', 'Keep the request open without a timeout until processing ends', 'Hide job state until all media processing succeeds', 'Retry every failed stage indefinitely'], correctIndex: 0, explanation: 'Long-running tasks need visible status, bounded work, and clear recovery behavior.' },
  ],
  recall: {
    type: 'drag_match',
    prompt: 'Match each media-processing choice to its effect on the result.',
    pairs: [
      { left: 'Timestamps', right: 'Link text back to the relevant moment in the media' },
      { left: 'Sparse sampling', right: 'Saves work but can miss brief visual events' },
      { left: 'Transcript', right: 'Captures recognized speech, not background sounds' },
      { left: 'Overlap', right: 'Preserves continuity between bounded chunks' },
    ],
    explanation: 'Each representation keeps some context and drops other context. Choose the simplest one that captures what the task needs, then evaluate it on varied recordings.',
  },
})
