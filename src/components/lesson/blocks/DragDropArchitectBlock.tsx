import { useState } from 'react'
import { motion } from 'framer-motion'
import type { DragDropArchitectBlock as DDAType } from '../../../types/lesson'
import type { CanvasPlacement } from '../../../types/architect'
import { validatePlacements } from '../../../utils/architectValidator'
import { Button } from '../../ui/Button'

interface Props { block: DDAType }

const COMP_ICONS: Record<string, string> = {
  load_balancer: '\u2696\uFE0F', api_gateway: '\uD83D\uDEAA', model_server: '\uD83E\uDD16', cache: '\u26A1',
  database: '\uD83D\uDDC4\uFE0F', queue: '\uD83D\uDCE8', storage: '\uD83D\uDCBE', cdn: '\uD83C\uDF10',
  client: '\uD83D\uDC64', worker: '\uD83D\uDC77', custom: '\uD83D\uDCE6',
}

export function DragDropArchitectBlock({ block }: Props) {
  const [placements, setPlacements] = useState<CanvasPlacement[]>([])
  const [dragOver, setDragOver] = useState<string | null>(null)
  const [validated, setValidated] = useState(false)
  const [result, setResult] = useState<{ score: number; correctZones: string[]; incorrectZones: string[] } | null>(null)
  const [showHint, setShowHint] = useState(false)

  const placedComponentIds = placements.map(p => p.componentId)
  const availableComponents = block.components.filter(c => !placedComponentIds.includes(c.id))

  const handleDragStart = (e: React.DragEvent, componentId: string) => {
    e.dataTransfer.setData('componentId', componentId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDrop = (e: React.DragEvent, zoneId: string) => {
    e.preventDefault()
    setDragOver(null)
    const componentId = e.dataTransfer.getData('componentId')
    if (!componentId) return

    // Remove from previous zone if re-placing
    const newPlacements = placements.filter(p => p.dropZoneId !== zoneId && p.componentId !== componentId)
    newPlacements.push({ componentId, dropZoneId: zoneId })
    setPlacements(newPlacements)
    setValidated(false)
    setResult(null)
  }

  const handleCheck = () => {
    const r = validatePlacements(placements, block.dropZones)
    setResult(r)
    setValidated(true)
  }

  const handleReset = () => {
    setPlacements([])
    setValidated(false)
    setResult(null)
  }

  const getZoneState = (zoneId: string) => {
    if (!validated || !result) return ''
    if (result.correctZones.includes(zoneId)) return 'correct'
    if (result.incorrectZones.includes(zoneId)) return 'incorrect'
    return ''
  }

  const getPlacedComponent = (zoneId: string) => {
    const p = placements.find(pl => pl.dropZoneId === zoneId)
    if (!p) return null
    return block.components.find(c => c.id === p.componentId)
  }

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>{block.title}</h3>
      <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.75rem' }}>{block.prompt}</p>

      {/* Component palette */}
      <div className="dda-palette">
        {availableComponents.map(comp => (
          <div key={comp.id} className="dda-component"
            draggable onDragStart={e => handleDragStart(e, comp.id)}>
            <span style={{ marginRight: '0.3rem' }}>{comp.icon ?? COMP_ICONS[comp.type] ?? '\uD83D\uDCE6'}</span>
            {comp.label}
          </div>
        ))}
        {availableComponents.length === 0 && !validated && (
          <span style={{ fontSize: '0.78rem', color: 'var(--muted)', padding: '0.3rem' }}>All components placed!</span>
        )}
      </div>

      {/* Canvas */}
      <div className="arch-canvas" style={{ minHeight: '350px', position: 'relative' }}>
        {/* Draw connections for correct placements */}
        {validated && result && (
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <defs>
              <marker id={`dda-arrow-${block.id}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <path d="M0,0 L8,3 L0,6" fill="var(--green)" />
              </marker>
            </defs>
            {block.connections.map((conn, i) => {
              const fromCorrect = result.correctZones.includes(conn.fromZoneId)
              const toCorrect = result.correctZones.includes(conn.toZoneId)
              if (!fromCorrect || !toCorrect) return null
              const fromZone = block.dropZones.find(z => z.id === conn.fromZoneId)
              const toZone = block.dropZones.find(z => z.id === conn.toZoneId)
              if (!fromZone || !toZone) return null
              return (
                <line key={i}
                  x1={`${fromZone.x}%`} y1={`${fromZone.y}%`}
                  x2={`${toZone.x}%`} y2={`${toZone.y}%`}
                  stroke="var(--green)" strokeWidth="2" opacity={0.6}
                  markerEnd={`url(#dda-arrow-${block.id})`}
                />
              )
            })}
          </svg>
        )}

        {/* Drop zones */}
        {block.dropZones.map(zone => {
          const placed = getPlacedComponent(zone.id)
          const state = getZoneState(zone.id)
          return (
            <div key={zone.id}
              className={`dda-dropzone ${dragOver === zone.id ? 'drag-over' : ''} ${state}`}
              style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
              onDragOver={e => { e.preventDefault(); setDragOver(zone.id) }}
              onDragLeave={() => setDragOver(null)}
              onDrop={e => handleDrop(e, zone.id)}
            >
              {placed ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1rem' }}>{placed.icon ?? COMP_ICONS[placed.type] ?? '\uD83D\uDCE6'}</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text)' }}>{placed.label}</div>
                </div>
              ) : (
                <span>{zone.label}</span>
              )}
            </div>
          )
        })}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', alignItems: 'center' }}>
        <Button size="sm" onClick={handleCheck} disabled={placements.length === 0}>Check</Button>
        <Button variant="secondary" size="sm" onClick={handleReset}>Reset</Button>
        {block.hintText && (
          <button onClick={() => setShowHint(!showHint)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '0.78rem', color: 'var(--amber)', marginLeft: 'auto',
          }}>{showHint ? 'Hide hint' : '\uD83D\uDCA1 Hint'}</button>
        )}
      </div>

      {showHint && block.hintText && (
        <p style={{ fontSize: '0.82rem', color: 'var(--amber)', marginTop: '0.5rem', fontStyle: 'italic' }}>{block.hintText}</p>
      )}

      {/* Result */}
      {validated && result && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{
          marginTop: '0.75rem', padding: '0.75rem', borderRadius: '8px',
          background: result.score === 100 ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
          border: `1px solid ${result.score === 100 ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
        }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: result.score === 100 ? 'var(--green)' : 'var(--red)' }}>
            {result.score === 100 ? block.successMessage : `${result.score}% correct \u2014 ${result.incorrectZones.length} placement(s) need adjustment.`}
          </p>
        </motion.div>
      )}
    </div>
  )
}
