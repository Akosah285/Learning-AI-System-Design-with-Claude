import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { StepThroughBlock as StepThroughBlockType } from '../../../types/lesson'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import { MotionFigure } from '../figures/MotionFigure'

interface Props { block: StepThroughBlockType }

export function StepThroughBlock({ block }: Props) {
  const [step, setStep] = useState(0)
  const total = block.steps.length
  const current = block.steps[step]

  return (
    <section aria-label={block.title} style={{
      margin: '1.5rem 0', border: '1px solid var(--border)',
      borderRadius: '12px', overflow: 'hidden', background: 'var(--surface)',
    }}>
      <div style={{
        padding: '0.75rem 1.25rem', background: 'var(--surface-2)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
      }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', flex: 1 }}>{block.title}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{step + 1} / {total}</span>
      </div>

      <div style={{ display: 'flex', gap: '0.4rem', padding: '0.75rem 1.25rem 0', alignItems: 'center' }}>
        {block.steps.map((_, i) => (
          <button key={i} onClick={() => setStep(i)} aria-label={`Step ${i + 1}: ${block.steps[i].label}`}
            aria-pressed={i === step} style={{
              width: '28px', height: '28px', borderRadius: '4px',
              background: i === step ? 'var(--blue-glow)' : 'var(--surface-2)',
              color: i === step ? 'var(--blue)' : 'var(--muted)',
              border: '1px solid var(--border)', cursor: 'pointer', padding: 0, fontSize: '0.7rem',
            }}>{i + 1}</button>
        ))}
      </div>

      {block.figure && (
        <div className="wb-figure-slot">
          <MotionFigure figure={block.figure} step={step} />
        </div>
      )}

      <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.15 }}>
            <div style={{
              fontSize: '0.8rem', fontWeight: 600, color: 'var(--blue)',
              marginBottom: '0.5rem',
            }}>{current.label}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.7 }}>{current.description}</div>
            {current.diagram && (
              <div style={{
                marginTop: '1rem', background: 'var(--surface-2)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '1rem', fontFamily: "'Roboto Mono', monospace",
                fontSize: '0.8rem', color: 'var(--text)', whiteSpace: 'pre', overflowX: 'auto',
              }}>{current.diagram}</div>
            )}
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem' }}>
          <Button variant="secondary" size="sm" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}><Icon name="back" /> Previous</Button>
          <Button size="sm" onClick={() => setStep(s => Math.min(total - 1, s + 1))} disabled={step === total - 1}>Next <Icon name="arrow" /></Button>
        </div>
      </div>
    </section>
  )
}
