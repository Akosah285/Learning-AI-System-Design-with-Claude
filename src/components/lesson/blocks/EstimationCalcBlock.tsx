import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import type { EstimationCalcBlock as EstCalcType } from '../../../types/lesson'
import { computeFormulas } from '../../../utils/estimationEngine'
import { formatNumber } from '../../../utils/formatters'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'

interface Props { block: EstCalcType }

export function EstimationCalcBlock({ block }: Props) {
  const [values, setValues] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {}
    block.fields.forEach(f => { if (f.defaultValue !== undefined) init[f.id] = f.defaultValue })
    return init
  })
  const [validated, setValidated] = useState(false)

  const { results, withinRange } = useMemo(
    () => computeFormulas(block.fields, block.formulas, values),
    [block.fields, block.formulas, values]
  )

  const handleChange = (fieldId: string, val: string) => {
    const num = parseFloat(val)
    setValues(prev => ({ ...prev, [fieldId]: isNaN(num) ? 0 : num }))
    setValidated(false)
  }

  const allInRange = Object.values(withinRange).every(Boolean)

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
        <Icon name="calculator" />
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', flex: 1 }}>{block.title}</span>
      </div>

      <div style={{ padding: '1.25rem' }}>
        {/* Scenario */}
        <div style={{
          padding: '0.75rem', background: 'var(--surface-2)', borderRadius: '8px',
          marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6,
        }}>{block.scenario}</div>

        {/* Input fields */}
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--muted)', marginBottom: '0.5rem' }}>Input parameters</p>
          {block.fields.map(field => (
            <div key={field.id} className="estimation-field">
              <label htmlFor={`${block.id}-${field.id}`} style={{ fontSize: '0.82rem', color: 'var(--text)', minWidth: '140px' }}>
                {field.label}
              </label>
              <input
                id={`${block.id}-${field.id}`}
                type="number"
                value={values[field.id] ?? ''}
                onChange={e => handleChange(field.id, e.target.value)}
                placeholder={field.placeholder ?? ''}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{field.unit}</span>
              {field.hint && (
                <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }} title={field.hint}><Icon name="hint" /></span>
              )}
            </div>
          ))}
        </div>

        {/* Computed results */}
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--muted)', marginBottom: '0.5rem' }}>Computed results</p>
          {block.formulas.map(formula => (
            <div key={formula.id}
              className={`estimation-result ${validated ? (withinRange[formula.id] ? 'in-range' : 'out-of-range') : ''}`}
            >
              <span style={{ fontSize: '0.82rem', color: 'var(--text)' }}>{formula.label}</span>
              <span style={{
                fontSize: '0.85rem', fontWeight: 600,
                fontFamily: "'Roboto Mono', monospace",
                color: validated ? (withinRange[formula.id] ? 'var(--green)' : 'var(--red)') : 'var(--text)',
              }}>
                {formatNumber(results[formula.id] ?? 0)} {formula.unit}
              </span>
            </div>
          ))}
        </div>

        {/* Validate button */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Button size="sm" onClick={() => setValidated(true)}>Validate</Button>
          {validated && (
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: allInRange ? 'var(--green)' : 'var(--amber)' }}>
              {allInRange ? 'All estimates are within the expected range' : 'Some estimates are outside the expected range. Adjust your inputs.'}
            </span>
          )}
        </div>

        {/* Explanation */}
        {validated && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{
            marginTop: '0.75rem', padding: '0.75rem', borderRadius: '8px',
            background: 'var(--surface-2)', border: '1px solid var(--border)',
          }}>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--blue)', marginBottom: '0.3rem' }}>Explanation</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6 }}>{block.explanation}</p>
          </motion.div>
        )}
      </div>

      {block.caption && <p style={{ fontSize: '0.78rem', color: 'var(--muted)', padding: '0 1.25rem 0.75rem' }}>{block.caption}</p>}
    </div>
  )
}
