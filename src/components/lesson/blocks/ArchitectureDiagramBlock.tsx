import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ArchitectureDiagramBlock as ArchDiagramType } from '../../../types/lesson'

const NODE_ICONS: Record<string, string> = {
  service: '\u2699\uFE0F', database: '\uD83D\uDDC4\uFE0F', cache: '\u26A1', queue: '\uD83D\uDCE8', gateway: '\uD83D\uDEAA',
  load_balancer: '\u2696\uFE0F', model_server: '\uD83E\uDD16', storage: '\uD83D\uDCBE', client: '\uD83D\uDC64', cdn: '\uD83C\uDF10', custom: '\uD83D\uDCE6',
}

interface Props { block: ArchDiagramType }

export function ArchitectureDiagramBlock({ block }: Props) {
  const [selectedNode, setSelectedNode] = useState<string | null>(block.focusNodeId ?? null)
  const selected = block.nodes.find(n => n.id === selectedNode)

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{block.title}</h3>
      {block.caption && <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>{block.caption}</p>}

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
                  style={edge.animated ? { animation: 'dash 1.5s linear infinite' } : {}}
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
          <div
            key={node.id}
            className={`arch-node ${selectedNode === node.id ? 'selected' : ''}`}
            onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
            style={{
              left: `${node.x}%`, top: `${node.y}%`,
              borderColor: node.highlight ? 'var(--cyan)' : undefined,
              boxShadow: node.highlight ? '0 0 16px rgba(57,210,192,0.3)' : undefined,
            }}
          >
            <div style={{ fontSize: '1.1rem', marginBottom: '0.15rem' }}>{node.icon ?? NODE_ICONS[node.type] ?? '\uD83D\uDCE6'}</div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text)' }}>{node.label}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--muted)' }}>{node.type}</div>
          </div>
        ))}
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
                <span style={{ fontSize: '1rem' }}>{selected.icon ?? NODE_ICONS[selected.type]}</span>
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
