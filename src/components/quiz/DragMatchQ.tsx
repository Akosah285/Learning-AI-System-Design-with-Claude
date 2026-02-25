import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import type { DragMatchQuestion } from '../../types/lesson'

interface Props {
  question: DragMatchQuestion
  matches: Record<string, string>
  submitted: boolean
  onMatch: (matches: Record<string, string>) => void
}

export function DragMatchQ({ question, matches, submitted, onMatch }: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [shuffledRight] = useState(() =>
    [...question.pairs.map(p => p.right)].sort(() => Math.random() - 0.5)
  )

  useEffect(() => { setSelectedLeft(null) }, [submitted])

  const handleLeftClick = (left: string) => {
    if (submitted) return
    setSelectedLeft(prev => prev === left ? null : left)
  }

  const handleRightClick = (right: string) => {
    if (submitted || !selectedLeft) return
    onMatch({ ...matches, [selectedLeft]: right })
    setSelectedLeft(null)
  }

  return (
    <div>
      <p style={{ fontSize: '0.95rem', fontWeight: 500, marginBottom: '1rem', lineHeight: 1.6 }}>{question.prompt}</p>
      <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>Click a left item, then click its match on the right.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {question.pairs.map(p => {
            const isSelected = selectedLeft === p.left
            const isMatched = !!matches[p.left]
            const isCorrect = submitted && matches[p.left] === p.right
            const isWrong = submitted && isMatched && matches[p.left] !== p.right
            let border = 'var(--border)'
            if (isSelected) border = 'var(--blue)'
            else if (isCorrect) border = 'rgba(34,197,94,0.5)'
            else if (isWrong) border = 'rgba(239,68,68,0.5)'
            else if (isMatched) border = 'var(--purple)'
            return (
              <motion.button key={p.left} whileTap={!submitted ? { scale: 0.97 } : {}}
                onClick={() => handleLeftClick(p.left)} style={{
                  background: isSelected ? 'var(--blue-glow)' : 'var(--surface-2)',
                  border: `1px solid ${border}`, borderRadius: '8px', padding: '0.55rem 0.75rem',
                  textAlign: 'left', cursor: submitted ? 'default' : 'pointer',
                  fontSize: '0.82rem', color: 'var(--text)',
                }}>
                {p.left}
                {isMatched && <span style={{ float: 'right', fontSize: '0.7rem', color: 'var(--purple)' }}>{'\u2192'}</span>}
              </motion.button>
            )
          })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {shuffledRight.map(right => {
            const matchedBy = Object.entries(matches).find(([_, v]) => v === right)?.[0]
            const isTargeted = !!matchedBy
            const isCorrect = submitted && question.pairs.some(p => p.left === matchedBy && p.right === right)
            const isWrong = submitted && isTargeted && !isCorrect
            let border = 'var(--border)'
            if (isCorrect) border = 'rgba(34,197,94,0.5)'
            else if (isWrong) border = 'rgba(239,68,68,0.5)'
            else if (isTargeted) border = 'var(--purple)'
            return (
              <motion.button key={right} whileTap={!submitted && selectedLeft ? { scale: 0.97 } : {}}
                onClick={() => handleRightClick(right)} style={{
                  background: isTargeted ? 'rgba(168,85,247,0.08)' : 'var(--surface-2)',
                  border: `1px solid ${border}`, borderRadius: '8px', padding: '0.55rem 0.75rem',
                  textAlign: 'left', cursor: submitted ? 'default' : (selectedLeft ? 'pointer' : 'default'),
                  fontSize: '0.82rem', color: 'var(--text)',
                  opacity: !submitted && selectedLeft ? 1 : (submitted ? 1 : 0.7),
                }}>
                {right}
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
