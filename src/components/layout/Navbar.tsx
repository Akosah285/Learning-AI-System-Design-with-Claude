import { Link } from 'react-router-dom'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useUIStore } from '../../store/uiStore'
import { useStreak, useTotalXP } from '../../hooks/useProgress'
import { useProgressStore } from '../../store/progressStore'
import { countCompletedLessons } from '../../utils/lessonHelpers'

export function Navbar() {
  const { toggleSidebar } = useUIStore()
  const { days } = useStreak()
  const xp = useTotalXP()
  const progress = useProgressStore(s => s.progress)
  const completed = countCompletedLessons(progress)
  const total = 33

  return (
    <nav style={{
      height: '56px', background: 'var(--surface)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '1rem',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <button
        onClick={toggleSidebar}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--muted)', fontSize: '1.2rem', padding: '0.25rem',
          display: 'flex', alignItems: 'center',
        }}
        title="Toggle sidebar"
      >☰</button>

      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem' }}>🧠</span>
        <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>GenAI Design</span>
      </Link>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.75rem', maxWidth: '400px' }}>
        <div style={{ flex: 1, height: '6px', background: 'var(--surface-2)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${(completed / total) * 100}%`, height: '100%', background: 'var(--blue)', borderRadius: '3px', transition: 'width 0.4s ease' }} />
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)', whiteSpace: 'nowrap' }}>{completed}/{total}</span>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ fontSize: '0.9rem' }}>🔥</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--amber)' }}>{days}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>⚡</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--purple)' }}>{xp} XP</span>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  )
}
