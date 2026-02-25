import { useUIStore } from '../../store/uiStore'

export function ThemeToggle() {
  const { theme, toggleTheme } = useUIStore()
  return (
    <button
      onClick={toggleTheme}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      style={{
        background: 'var(--surface-2)', border: '1px solid var(--border)',
        borderRadius: '8px', padding: '0.4rem 0.6rem', cursor: 'pointer',
        fontSize: '1rem', lineHeight: 1, color: 'var(--muted)', transition: 'background 0.15s',
      }}
    >{theme === 'dark' ? '☀️' : '🌙'}</button>
  )
}
