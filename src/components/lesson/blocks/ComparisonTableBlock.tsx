import { useState } from 'react'
import { motion } from 'framer-motion'
import type { ComparisonTableBlock as CompTableType } from '../../../types/lesson'
import { Button } from '../../ui/Button'

interface Props { block: CompTableType }

export function ComparisonTableBlock({ block }: Props) {
  const [ranking, setRanking] = useState<string[]>(block.options.map(o => o.name))
  const [validated, setValidated] = useState(false)
  const [dragIdx, setDragIdx] = useState<number | null>(null)

  const handleDragStart = (idx: number) => setDragIdx(idx)
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    if (dragIdx === null || dragIdx === idx) return
    const newRanking = [...ranking]
    const [moved] = newRanking.splice(dragIdx, 1)
    newRanking.splice(idx, 0, moved)
    setRanking(newRanking)
    setDragIdx(idx)
  }
  const handleDragEnd = () => setDragIdx(null)

  const isCorrectRanking = block.correctRanking
    ? ranking.every((name, i) => name === block.correctRanking![i])
    : false

  const cols = block.options.length <= 2 ? block.options.length : block.options.length <= 4 ? 2 : 3

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>{block.title}</h3>
      {block.caption && <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>{block.caption}</p>}
      <p style={{ fontSize: '0.78rem', color: 'var(--blue)', fontWeight: 600, marginBottom: '0.75rem' }}>
        Comparing: {block.dimension}
      </p>

      {/* Cards grid */}
      <div className="comparison-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {block.options.map((opt, i) => (
          <motion.div key={opt.name} className="comparison-card"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.5rem' }}>{opt.name}</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.75rem', lineHeight: 1.5 }}>{opt.description}</p>

            {/* Pros */}
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--green)' }}>PROS</span>
              {opt.pros.map((p, j) => (
                <div key={j} style={{ fontSize: '0.78rem', color: 'var(--text)', display: 'flex', gap: '0.3rem', marginTop: '0.2rem' }}>
                  <span style={{ color: 'var(--green)' }}>+</span> {p}
                </div>
              ))}
            </div>

            {/* Cons */}
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--red)' }}>CONS</span>
              {opt.cons.map((c, j) => (
                <div key={j} style={{ fontSize: '0.78rem', color: 'var(--text)', display: 'flex', gap: '0.3rem', marginTop: '0.2rem' }}>
                  <span style={{ color: 'var(--red)' }}>{'\u2212'}</span> {c}
                </div>
              ))}
            </div>

            {/* Best for */}
            <div style={{
              fontSize: '0.75rem', color: 'var(--cyan)', fontWeight: 600,
              padding: '0.3rem 0.5rem', background: 'rgba(57,210,192,0.1)',
              borderRadius: '4px', display: 'inline-block', marginTop: '0.25rem',
            }}>Best for: {opt.bestFor}</div>

            {/* Metrics */}
            {opt.metrics && Object.keys(opt.metrics).length > 0 && (
              <div style={{ marginTop: '0.5rem', borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
                {Object.entries(opt.metrics).map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.15rem' }}>
                    <span style={{ color: 'var(--muted)' }}>{k}</span>
                    <span style={{ color: 'var(--text)', fontWeight: 600, fontFamily: "'Roboto Mono', monospace" }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Interactive ranking */}
      {block.interactiveRanking && block.correctRanking && (
        <div style={{ marginTop: '1.25rem' }}>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
            Rank by {block.dimension} (drag to reorder):
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {ranking.map((name, idx) => {
              const isCorrectPos = validated && block.correctRanking![idx] === name
              return (
                <div key={name} draggable onDragStart={() => handleDragStart(idx)}
                  onDragOver={e => handleDragOver(e, idx)} onDragEnd={handleDragEnd}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.5rem 0.75rem', background: 'var(--surface-2)',
                    border: `1px solid ${validated ? (isCorrectPos ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)') : 'var(--border)'}`,
                    borderRadius: '8px', cursor: 'grab', userSelect: 'none',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, minWidth: '20px' }}>
                    {idx + 1}.
                  </span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text)', flex: 1 }}>{name}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{'\u22EE\u22EE'}</span>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', alignItems: 'center' }}>
            <Button size="sm" onClick={() => setValidated(true)}>Check Ranking</Button>
            {validated && (
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: isCorrectRanking ? 'var(--green)' : 'var(--red)' }}>
                {isCorrectRanking ? '\u2713 Correct ranking!' : '\u2717 Not quite \u2014 try again.'}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
