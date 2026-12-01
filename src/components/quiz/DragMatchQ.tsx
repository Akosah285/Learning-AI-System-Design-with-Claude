import { useId, useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import type { DragMatchQuestion } from '../../types/lesson'
import { seededDerangedOrder } from '../../utils/seededShuffle'

interface Props {
  question: DragMatchQuestion
  matches: Record<string, string>
  submitted: boolean
  onMatch: (matches: Record<string, string>) => void
}

export function DragMatchQ({ question, matches, submitted, onMatch }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const baseId = useId()
  const shuffledRight = useMemo(
    () => seededDerangedOrder(question.pairs.map(p => p.right), question.id),
    [question],
  )

  useEffect(() => { setSelectedLeft(null) }, [submitted])

  const handleLeftClick = (left: string) => {
    if (submitted) return
    setSelectedLeft(prev => prev === left ? null : left)
  }

  const handleRightClick = (right: string) => {
    if (submitted || !selectedLeft) return
    const next = Object.fromEntries(Object.entries(matches).filter(([, value]) => value !== right))
    next[selectedLeft] = right
    onMatch(next)
    setSelectedLeft(null)
  }

  return (
    <div>
      <p style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', lineHeight: 1.6 }}>{question.prompt}</p>
      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>
        {selectedLeft ? `Now choose the match for \u201c${selectedLeft}\u201d.` : 'Choose an item on the left, then its match on the right.'}
      </p>
      <div className="wb-match-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {question.pairs.map((p, index) => {
            const isSelected = selectedLeft === p.left
            const matched = matches[p.left]
            const isCorrect = submitted && matched === p.right
            const isWrong = submitted && !!matched && matched !== p.right
            let border = 'var(--border)'
            if (isSelected) border = 'var(--blue)'
            else if (isCorrect) border = 'rgba(34,197,94,0.5)'
            else if (isWrong || (submitted && !matched)) border = 'rgba(239,68,68,0.5)'
            else if (matched) border = 'var(--purple)'
            return (
              <motion.button key={p.left} type="button" whileTap={!submitted ? { scale: 0.97 } : {}} disabled={submitted}
                aria-pressed={isSelected} aria-label={p.left}
                aria-describedby={matched ? `${baseId}-${index}` : undefined}
                onClick={() => handleLeftClick(p.left)} style={{
                  background: isSelected ? 'var(--blue-glow)' : 'var(--surface-2)',
                  border: `1px solid ${border}`, borderRadius: '8px', padding: '0.55rem 0.75rem',
                  textAlign: 'left', cursor: submitted ? 'default' : 'pointer',
                  fontSize: '0.82rem', color: 'var(--text)',
                }}>
                {p.left}
                {matched && <span id={`${baseId}-${index}`} className="wb-match-pair">{'\u2192'} {matched}</span>}
              </motion.button>
            )
          })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {shuffledRight.map(right => {
            const matchedBy = Object.entries(matches).find(([, v]) => v === right)?.[0]
            const isTargeted = !!matchedBy
            const isCorrect = submitted && question.pairs.some(p => p.left === matchedBy && p.right === right)
            const isWrong = submitted && isTargeted && !isCorrect
            let border = 'var(--border)'
            if (isCorrect) border = 'rgba(34,197,94,0.5)'
            else if (isWrong) border = 'rgba(239,68,68,0.5)'
            else if (isTargeted) border = 'var(--purple)'
            return (
              <motion.button key={right} type="button" whileTap={!submitted && selectedLeft ? { scale: 0.97 } : {}}
                disabled={submitted}
                onClick={() => handleRightClick(right)} style={{
                  background: isTargeted ? 'rgba(168,85,247,0.08)' : 'var(--surface-2)',
                  border: `1px solid ${border}`, borderRadius: '8px', padding: '0.55rem 0.75rem',
                  textAlign: 'left', cursor: submitted ? 'default' : (selectedLeft ? 'pointer' : 'default'),
                  fontSize: '0.82rem', color: 'var(--text)',
                  opacity: !submitted && !selectedLeft ? 0.7 : 1,
                }}>
                {right}
              </motion.button>
            )
          })}
        </div>
      </div>
      {submitted && (
        <ul className="wb-match-answers" aria-label="Correct matches">
          {question.pairs.map(p => <li key={p.left}>{p.left} {'\u2192'} {p.right}</li>)}
        </ul>
      )}
    </div>
  )
}
