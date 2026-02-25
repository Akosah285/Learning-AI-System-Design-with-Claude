import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { HintBlock } from '../../../types/lesson'

interface Props { block: HintBlock }

export function HintBox({ block }: Props) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{
      margin: '1rem 0', border: '1px solid rgba(245,158,11,0.3)',
      borderRadius: '10px', overflow: 'hidden', background: 'rgba(245,158,11,0.05)',
    }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: '100%', background: 'none', border: 'none', cursor: 'pointer',
        padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', textAlign: 'left',
      }}>
        <span style={{ fontSize: '1rem' }}>&#x1F4A1;</span>
        <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: 500, color: 'var(--amber)' }}>{block.summary}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)', transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }}>{'\u25BC'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden' }}>
            <div style={{
              padding: '0.75rem 1rem 1rem', borderTop: '1px solid rgba(245,158,11,0.2)',
              fontSize: '0.875rem', color: 'var(--text)', lineHeight: 1.7,
            }}>{block.content}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
