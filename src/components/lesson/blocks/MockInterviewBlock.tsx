import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MockInterviewBlock as MockInterviewType } from '../../../types/lesson'
import { useInterviewStore } from '../../../store/interviewStore'
import { useTimer } from '../../../hooks/useTimer'
import { Timer } from '../../ui/Timer'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'

interface Props { block: MockInterviewType }

export function MockInterviewBlock({ block }: Props) {
  const session = useTimer(block.id)
  const store = useInterviewStore()
  const totalSeconds = block.timerMinutes * 60
  const [showRubric, setShowRubric] = useState(false)

  const isStarted = !!session?.startedAt
  const isRunning = session?.isRunning ?? false
  const isFinished = session?.isFinished ?? false
  const elapsed = session?.elapsedSeconds ?? 0
  const timeUp = elapsed >= totalSeconds

  // Auto-finish when time is up
  if (timeUp && isRunning) {
    store.finishSession(block.id)
  }

  // Check which hints should be revealed based on elapsed time
  const availableHints = block.hints.filter(h => elapsed >= h.revealAfterSeconds)
  const revealedHintIds = session?.revealedHints ?? []

  const handleStart = () => store.startSession(block.id, block.timerMinutes)
  const handlePause = () => store.pauseSession(block.id)
  const handleResume = () => store.resumeSession(block.id)
  const handleFinish = () => store.finishSession(block.id)

  return (
    <div style={{
      margin: '1.5rem 0', border: '1px solid var(--border)', borderRadius: '12px',
      overflow: 'hidden', background: 'var(--surface)',
    }}>
      <div style={{
        padding: '0.75rem 1.25rem', background: 'var(--surface-2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <Icon name="microphone" />
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', flex: 1 }}>{block.title}</span>
        <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{block.timerMinutes} min</span>
      </div>

      <div style={{ padding: '1.25rem' }}>
        {/* Prompt */}
        <div style={{
          padding: '1rem', background: 'var(--surface-2)', borderRadius: '8px',
          marginBottom: '1rem', border: '1px solid var(--border)',
        }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.7, fontWeight: 500 }}>{block.prompt}</p>
        </div>

        {!isStarted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '1rem' }}>
              You have {block.timerMinutes} minutes. Hints will appear as time progresses.
            </p>
            <Button onClick={handleStart}>Start interview</Button>
          </div>
        ) : (
          <>
            {/* Timer */}
            <Timer totalSeconds={totalSeconds} elapsedSeconds={elapsed} isRunning={isRunning} />

            {/* Scratchpad */}
            <div style={{ marginTop: '1rem' }}>
              <label htmlFor={`${block.id}-notes`} style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--muted)', display: 'block', marginBottom: '0.4rem' }}>
                Your notes and solution
              </label>
              <textarea
                id={`${block.id}-notes`}
                value={session?.notesText ?? ''}
                onChange={e => store.updateNotes(block.id, e.target.value)}
                disabled={isFinished}
                placeholder="Describe your system design"
                style={{
                  width: '100%', minHeight: '180px', padding: '0.75rem',
                  background: 'var(--surface-2)', border: '1px solid var(--border)',
                  borderRadius: '8px', color: 'var(--text)', fontSize: '0.85rem',
                  fontFamily: "'Roboto Mono', monospace", resize: 'vertical', lineHeight: 1.6,
                }}
              />
            </div>

            {/* Hints */}
            {availableHints.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--amber)', marginBottom: '0.5rem' }}>
                  Hints ({availableHints.length} available)
                </p>
                {availableHints.map((hint, i) => {
                  const key = String(i)
                  const revealed = revealedHintIds.includes(key)
                  return (
                    <div key={i} style={{ marginBottom: '0.4rem' }}>
                      {revealed ? (
                        <div style={{
                          padding: '0.5rem 0.75rem', background: 'rgba(245,158,11,0.08)',
                          border: '1px solid rgba(245,158,11,0.2)', borderRadius: '6px',
                          fontSize: '0.82rem', color: 'var(--text)',
                        }}>{hint.content}</div>
                      ) : (
                        <button onClick={() => store.revealHint(block.id, key)} style={{
                          background: 'none', border: '1px dashed rgba(245,158,11,0.4)',
                          borderRadius: '6px', padding: '0.4rem 0.75rem', cursor: 'pointer',
                          fontSize: '0.78rem', color: 'var(--amber)',
                        }}>Reveal hint {i + 1}</button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {/* Controls */}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              {isRunning && <Button variant="secondary" size="sm" onClick={handlePause}>Pause</Button>}
              {!isRunning && !isFinished && <Button size="sm" onClick={handleResume}>Resume</Button>}
              {!isFinished && <Button variant="danger" size="sm" onClick={handleFinish}>Finish</Button>}
              {isFinished && !session?.showModelAnswer && (
                <Button size="sm" onClick={() => store.showAnswer(block.id)}>Reveal model answer</Button>
              )}
            </div>

            {/* Model Answer */}
            <AnimatePresence>
              {session?.showModelAnswer && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '1rem' }}>
                  <div style={{
                    padding: '1rem', background: 'var(--surface-2)',
                    border: '1px solid var(--border)', borderRadius: '10px',
                  }}>
                    <p style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text)', marginBottom: '0.5rem' }}>Model answer</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{block.modelAnswer}</p>
                  </div>

                  {/* Rubric */}
                  {block.rubric && block.rubric.length > 0 && (
                    <div style={{ marginTop: '0.75rem' }}>
                      <button onClick={() => setShowRubric(!showRubric)} style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600,
                      }} aria-expanded={showRubric}>{showRubric ? 'Hide rubric' : 'Show rubric'}</button>
                      {showRubric && (
                        <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          {block.rubric.map((r, i) => (
                            <div key={i} style={{
                              padding: '0.5rem 0.75rem', background: 'var(--surface-2)',
                              borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '0.5rem',
                            }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--amber)', fontWeight: 700 }}>{r.weight}%</span>
                              <div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>{r.criterion}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{r.description}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  )
}
