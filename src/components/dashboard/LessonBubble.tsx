import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { LessonMeta } from '../../data/curriculum'

interface Props {
  lesson: LessonMeta
  color: string
  completed: boolean
  unlocked: boolean
  isCurrent: boolean
}

export function LessonBubble({ lesson, color, completed, unlocked, isCurrent }: Props) {
  const inner = (
    <motion.div
      whileHover={unlocked ? { scale: 1.1 } : {}}
      style={{
        width: '36px', height: '36px', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.75rem', fontWeight: 700,
        background: completed ? color : isCurrent ? `${color}22` : 'var(--surface-2)',
        border: `2px solid ${completed ? color : isCurrent ? color : 'var(--border)'}`,
        color: completed ? '#fff' : isCurrent ? color : 'var(--muted)',
        cursor: unlocked ? 'pointer' : 'not-allowed',
        position: 'relative',
      }}
      title={lesson.shortTitle}
    >
      {completed ? '✓' : lesson.lessonNum}
      {isCurrent && (
        <motion.div
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: `2px solid ${color}44` }}
        />
      )}
    </motion.div>
  )

  if (unlocked) {
    return <Link to={`/lesson/${lesson.lessonId}`} style={{ textDecoration: 'none' }}>{inner}</Link>
  }
  return inner
}
