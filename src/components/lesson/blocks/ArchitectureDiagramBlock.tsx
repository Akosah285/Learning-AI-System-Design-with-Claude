import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ArchitectureDiagramBlock as ArchDiagramType } from '../../../types/lesson'
import { SystemIcon } from '../../ui/SystemIcon'

interface Props { block: ArchDiagramType }

export function ArchitectureDiagramBlock({ block }: Props) {
  const [selectedNode, setSelectedNode] = useState<string | null>(block.focusNodeId ?? null)
  const selected = block.nodes.find(n => n.id === selectedNode)

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{block.title}</h3>
      {block.caption && <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>{block.caption}</p>}

      <div className="wb-canvas-scroll" tabIndex={0} role="region" aria-label={`${block.title} diagram`}>
      <div className="arch-canvas" style={{ minHeight: '400px', position: 'relative' }}>
        {/* SVG edges */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <defs>
            <marker id={`arrow-${block.id}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6" fill="var(--muted)" />
            </marker>
          </defs>
          {block.edges.map((edge, i) => {
            const from = block.nodes.find(n => n.id === edge.from)
            const to = block.nodes.find(n => n.id === edge.to)
            if (!from || !to) return null
            return (
              <g key={i}>
                <line
                  x1={`${from.x}%`} y1={`${from.y}%`}
                  x2={`${to.x}%`} y2={`${to.y}%`}
                  stroke="var(--muted)" strokeWidth="1.5"
                  strokeDasharray={edge.style === 'dashed' ? '6,4' : 'none'}
                  markerEnd={`url(#arrow-${block.id})`}
                  opacity={0.6}
                />
                {edge.label && (
                  <text
                    x={`${(from.x + to.x) / 2}%`} y={`${(from.y + to.y) / 2 - 2}%`}
                    textAnchor="middle" fontSize="11" fill="var(--muted)"
                  >{edge.label}</text>
                )}
              </g>
            )
          })}
        </svg>

        {/* Nodes */}
        {block.nodes.map(node => (
          <button type="button"
            key={node.id}
            className={`arch-node ${selectedNode === node.id ? 'selected' : ''}`}
            onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
            aria-pressed={selectedNode === node.id}
            aria-label={node.label}
            style={{
              left: `${node.x}%`, top: `${node.y}%`,
              borderColor: node.highlight ? 'var(--cyan)' : undefined,
            }}
          >
            <SystemIcon type={node.type} />
            <span style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: 'var(--text)' }}>{node.label}</span>
            <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)' }}>{node.type}</span>
          </button>
        ))}
      </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              marginTop: '0.75rem', padding: '1rem', background: 'var(--surface)',
              border: '1px solid var(--border)', borderRadius: '10px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <SystemIcon type={selected.type} />
                <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selected.label}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--muted)', background: 'var(--surface-2)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>{selected.type}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6 }}>{selected.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
