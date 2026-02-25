import { motion } from 'framer-motion'
import { useStreak, useTotalXP } from '../../hooks/useProgress'
import { useProgressStore } from '../../store/progressStore'
import { countCompletedLessons } from '../../utils/lessonHelpers'

export function StreakWidget() {
  const { days } = useStreak()
  const xp = useTotalXP()
  const progress = useProgressStore(s => s.progress)
  const completed = countCompletedLessons(progress)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem 1.25rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>🔥</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--amber)' }}>{days}</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Day Streak</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem 1.25rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>⚡</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--purple)' }}>{xp}</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Total XP</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem 1.25rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>📘</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--blue)' }}>{completed}/33</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Lessons Done</p>
      </motion.div>
    </div>
  )
}
