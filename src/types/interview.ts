export interface InterviewSession {
  blockId: string
  startedAt: string | null
  elapsedSeconds: number
  isRunning: boolean
  isFinished: boolean
  revealedHints: string[]
  notesText: string
  showModelAnswer: boolean
}
