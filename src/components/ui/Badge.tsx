import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'muted' | 'cyan' | 'teal' | 'rose' | 'gold'
}

const colors: Record<string, { bg: string; color: string; border: string }> = {
  blue:   { bg: 'var(--blue-glow)', color: 'var(--blue)', border: 'rgba(59,130,246,0.3)' },
  green:  { bg: 'rgba(34,197,94,0.1)', color: 'var(--green)', border: 'rgba(34,197,94,0.3)' },
  amber:  { bg: 'rgba(245,158,11,0.1)', color: 'var(--amber)', border: 'rgba(245,158,11,0.3)' },
  red:    { bg: 'rgba(239,68,68,0.1)', color: 'var(--red)', border: 'rgba(239,68,68,0.3)' },
  purple: { bg: 'rgba(168,85,247,0.1)', color: 'var(--purple)', border: 'rgba(168,85,247,0.3)' },
  muted:  { bg: 'var(--surface-2)', color: 'var(--muted)', border: 'var(--border)' },
  cyan:   { bg: 'rgba(57,210,192,0.1)', color: 'var(--cyan)', border: 'rgba(57,210,192,0.3)' },
  teal:   { bg: 'rgba(45,212,191,0.1)', color: 'var(--teal)', border: 'rgba(45,212,191,0.3)' },
  rose:   { bg: 'rgba(244,114,182,0.1)', color: 'var(--rose)', border: 'rgba(244,114,182,0.3)' },
  gold:   { bg: 'rgba(251,191,36,0.1)', color: 'var(--gold)', border: 'rgba(251,191,36,0.3)' },
}

export function Badge({ children, color = 'blue' }: BadgeProps) {
  const c = colors[color] ?? colors.blue
  return (
    <span style={{
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      padding: '0.15em 0.6em', borderRadius: '100px', fontSize: '0.75rem',
      fontWeight: 600, display: 'inline-block', whiteSpace: 'nowrap',
    }}>{children}</span>
  )
}
