import { create } from 'zustand'
import type { InterviewSession } from '../types'

interface InterviewStore {
  sessions: Record<string, InterviewSession>
  startSession: (blockId: string, timerMinutes: number) => void
  tick: (blockId: string) => void
  pauseSession: (blockId: string) => void
  resumeSession: (blockId: string) => void
  finishSession: (blockId: string) => void
  revealHint: (blockId: string, hintIndex: string) => void
  updateNotes: (blockId: string, text: string) => void
  showAnswer: (blockId: string) => void
}

function getOrCreate(sessions: Record<string, InterviewSession>, blockId: string): InterviewSession {
  return sessions[blockId] ?? {
    blockId,
    startedAt: null,
    elapsedSeconds: 0,
    isRunning: false,
    isFinished: false,
    revealedHints: [],
    notesText: '',
    showModelAnswer: false,
  }
}

export const useInterviewStore = create<InterviewStore>(set => ({
  sessions: {},

  startSession(blockId, _timerMinutes) {
    set(state => {
      const session = getOrCreate(state.sessions, blockId)
      return {
        sessions: {
          ...state.sessions,
          [blockId]: { ...session, startedAt: new Date().toISOString(), isRunning: true },
        },
      }
    })
  },

  tick(blockId) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session || !session.isRunning) return {}
      return {
        sessions: {
          ...state.sessions,
          [blockId]: { ...session, elapsedSeconds: session.elapsedSeconds + 1 },
        },
      }
    })
  },

  pauseSession(blockId) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: { ...state.sessions, [blockId]: { ...session, isRunning: false } },
      }
    })
  },

  resumeSession(blockId) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: { ...state.sessions, [blockId]: { ...session, isRunning: true } },
      }
    })
  },

  finishSession(blockId) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: {
          ...state.sessions,
          [blockId]: { ...session, isRunning: false, isFinished: true },
        },
      }
    })
  },

  revealHint(blockId, hintIndex) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: {
          ...state.sessions,
          [blockId]: {
            ...session,
            revealedHints: [...new Set([...session.revealedHints, hintIndex])],
          },
        },
      }
    })
  },

  updateNotes(blockId, text) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: { ...state.sessions, [blockId]: { ...session, notesText: text } },
      }
    })
  },

  showAnswer(blockId) {
    set(state => {
      const session = state.sessions[blockId]
      if (!session) return {}
      return {
        sessions: { ...state.sessions, [blockId]: { ...session, showModelAnswer: true } },
      }
    })
  },
}))
