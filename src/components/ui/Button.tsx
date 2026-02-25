import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

const variants = {
  primary: { background: 'var(--blue)', color: '#fff', border: 'none', hoverBg: 'var(--blue-dim)' },
  secondary: { background: 'var(--surface-2)', color: 'var(--text)', border: '1px solid var(--border)', hoverBg: 'var(--surface-3)' },
  ghost: { background: 'transparent', color: 'var(--muted)', border: 'none', hoverBg: 'var(--surface-2)' },
  danger: { background: 'var(--red)', color: '#fff', border: 'none', hoverBg: 'var(--red-dim)' },
}

const sizes = {
  sm: { padding: '0.3rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' },
  md: { padding: '0.5rem 1.1rem', fontSize: '0.9rem', borderRadius: '8px' },
  lg: { padding: '0.7rem 1.5rem', fontSize: '1rem', borderRadius: '10px' },
}

export function Button({ variant = 'primary', size = 'md', children, style, ...props }: ButtonProps) {
  const v = variants[variant]
  const s = sizes[size]
  return (
    <button
      style={{
        background: v.background, color: v.color, border: v.border,
        padding: s.padding, fontSize: s.fontSize, borderRadius: s.borderRadius,
        fontWeight: 500, cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? 0.5 : 1, transition: 'background 0.15s, opacity 0.15s',
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem', ...style,
      }}
      onMouseEnter={e => { if (!props.disabled) (e.currentTarget as HTMLButtonElement).style.background = v.hoverBg }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = v.background }}
      {...props}
    >{children}</button>
  )
}
