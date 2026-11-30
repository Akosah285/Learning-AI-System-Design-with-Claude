import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { DecisionTreeBlock as DecisionTreeType } from '../../../types/lesson'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'

interface Props { block: DecisionTreeType }

export function DecisionTreeBlock({ block }: Props) {
  const [path, setPath] = useState<Array<{ nodeId: string; choiceIndex: number }>>([])
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null)

  const currentNodeId = path.length > 0
    ? block.nodes.find(n => n.id === path[path.length - 1].nodeId)
        ?.options[path[path.length - 1].choiceIndex]?.nextNodeId ?? block.rootNodeId
    : block.rootNodeId
  const currentNode = block.nodes.find(n => n.id === currentNodeId)
  const isEnd = selectedChoice !== null && currentNode?.options[selectedChoice]?.nextNodeId === null

  const handleChoice = (index: number) => {
    setSelectedChoice(index)
  }

  const handleNext = () => {
    if (selectedChoice === null || !currentNode) return
    const nextId = currentNode.options[selectedChoice].nextNodeId
    if (nextId) {
      setPath([...path, { nodeId: currentNodeId, choiceIndex: selectedChoice }])
      setSelectedChoice(null)
    }
  }

  const handleBack = () => {
    if (path.length === 0) return
    setPath(path.slice(0, -1))
    setSelectedChoice(null)
  }

  const handleReset = () => {
    setPath([])
    setSelectedChoice(null)
  }

  if (!currentNode) return null

  const choice = selectedChoice !== null ? currentNode.options[selectedChoice] : null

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
        <Icon name="branch" />
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', flex: 1 }}>{block.title}</span>
        {path.length > 0 && (
          <button onClick={handleReset} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '0.72rem', color: 'var(--muted)',
          }}>Reset</button>
        )}
      </div>

      {/* Breadcrumb */}
      {path.length > 0 && (
        <div style={{ padding: '0.5rem 1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.25rem', alignItems: 'center' }}>
          {path.map((p, i) => {
            const node = block.nodes.find(n => n.id === p.nodeId)
            return (
              <span key={i} style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
                {node?.options[p.choiceIndex]?.label} {'\u2192'}{' '}
              </span>
            )
          })}
          <span style={{ fontSize: '0.7rem', color: 'var(--blue)', fontWeight: 600 }}>Current</span>
        </div>
      )}

      <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
        <AnimatePresence mode="wait">
          <motion.div key={currentNodeId} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.15 }}>

            <p style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text)' }}>
              {currentNode.question}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              {currentNode.options.map((opt, i) => (
                <button key={i} onClick={() => handleChoice(i)} aria-pressed={selectedChoice === i} style={{
                  background: selectedChoice === i ? 'var(--blue-glow)' : 'var(--surface-2)',
                  border: `1px solid ${selectedChoice === i ? 'var(--blue)' : 'var(--border)'}`,
                  borderRadius: '8px', padding: '0.65rem 0.9rem', textAlign: 'left',
                  cursor: 'pointer', transition: 'border-color 0.15s, background-color 0.15s',
                }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.2rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{opt.description}</div>
                </button>
              ))}
            </div>

            {/* Selected choice details */}
            <AnimatePresence>
              {choice && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  style={{
                    padding: '0.75rem', borderRadius: '8px', background: 'var(--surface-2)',
                    border: '1px solid var(--border)', marginBottom: '1rem',
                  }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--blue)', marginBottom: '0.4rem' }}>
                    Implication
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6, marginBottom: '0.5rem' }}>
                    {choice.implication}
                  </p>
                  {choice.pros && choice.pros.length > 0 && (
                    <div style={{ marginBottom: '0.4rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--green)' }}>Pros: </span>
                      {choice.pros.map((p, i) => (
                        <span key={i} style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                          {p}{i < choice.pros!.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </div>
                  )}
                  {choice.cons && choice.cons.length > 0 && (
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--red)' }}>Cons: </span>
                      {choice.cons.map((c, i) => (
                        <span key={i} style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                          {c}{i < choice.cons!.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* End state */}
            {isEnd && block.summary && (
              <div style={{
                padding: '0.75rem', borderRadius: '8px',
                background: 'var(--surface-2)', border: '1px solid var(--border)',
                marginBottom: '1rem',
              }}>
                <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--cyan)', marginBottom: '0.3rem' }}>Summary</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6 }}>{block.summary}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {path.length > 0 && <Button variant="secondary" size="sm" onClick={handleBack}>{'\u2190'} Back</Button>}
          {selectedChoice !== null && !isEnd && <Button size="sm" onClick={handleNext}>Continue {'\u2192'}</Button>}
        </div>
      </div>

      {block.caption && <p style={{ fontSize: '0.78rem', color: 'var(--muted)', padding: '0 1.25rem 0.75rem' }}>{block.caption}</p>}
    </div>
  )
}
