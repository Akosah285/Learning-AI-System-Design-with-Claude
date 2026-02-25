import { useEffect, useRef } from 'react'
import { useInterviewStore } from '../store/interviewStore'

export function useTimer(blockId: string) {
  const session = useInterviewStore(s => s.sessions[blockId])
  const tick = useInterviewStore(s => s.tick)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (session?.isRunning) {
      intervalRef.current = setInterval(() => tick(blockId), 1000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [session?.isRunning, blockId, tick])

  return session ?? null
}
