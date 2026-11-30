import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'muted' | 'cyan' | 'teal' | 'rose' | 'gold'
}

export function Badge({ children, color = 'muted' }: BadgeProps) {
  return <span className="wb-badge" data-color={color}>{children}</span>
}
