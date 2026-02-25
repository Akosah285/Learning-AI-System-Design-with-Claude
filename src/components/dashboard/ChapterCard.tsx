import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { ChapterMeta } from '../../data/curriculum'
import { useProgressStore } from '../../store/progressStore'
import { getChapterProgress } from '../../utils/lessonHelpers'
import { isLessonUnlocked } from '../../hooks/useProgress'
import { LessonBubble } from './LessonBubble'

const themeColors: Record<string, string> = {
  blue: '#3b82f6', purple: '#a855f7', cyan: '#14b8a6',
  green: '#22c55e', amber: '#f59e0b', rose: '#ec4899',
  teal: '#14b8a6', gold: '#eab308', red: '#ef4444',
  indigo: '#6366f1', violet: '#7c3aed',
}

interface Props { chapter: ChapterMeta; index: number }

export function ChapterCard({ chapter, index }: Props) {
  const progress = useProgressStore(s => s.progress)
  const pct = getChapterProgress(chapter.chapterNum, progress)
  const color = themeColors[chapter.theme] ?? '#3b82f6'
  const firstUnlocked = chapter.lessons.find(l => isLessonUnlocked(l.lessonId, progress) && !progress.lessons[l.lessonId]?.completedAt)
  const chapterLocked = !isLessonUnlocked(chapter.lessons[0].lessonId, progress)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: '14px', padding: '1.25rem 1.5rem',
        opacity: chapterLocked ? 0.5 : 1, position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${color}, ${color}88)` }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.1rem' }}>{chapter.icon}</span>
        <span style={{
          fontSize: '0.7rem', fontWeight: 700, color, background: `${color}18`,
          padding: '0.2rem 0.6rem', borderRadius: '100px', border: `1px solid ${color}33`,
        }}>CH {chapter.chapterNum}</span>
        {pct === 1 && <span style={{ fontSize: '0.8rem' }}>✅</span>}
        {chapterLocked && <span style={{ fontSize: '0.75rem' }}>🔒</span>}
      </div>

      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.25rem' }}>{chapter.title}</h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '1rem', lineHeight: 1.5 }}>{chapter.description}</p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {chapter.lessons.map(lesson => (
          <LessonBubble
            key={lesson.lessonId}
            lesson={lesson}
            color={color}
            completed={!!progress.lessons[lesson.lessonId]?.completedAt}
            unlocked={isLessonUnlocked(lesson.lessonId, progress)}
            isCurrent={firstUnlocked?.lessonId === lesson.lessonId}
          />
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <div style={{ flex: 1, height: '5px', background: 'var(--surface-2)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `${pct * 100}%`, height: '100%', background: color, borderRadius: '3px', transition: 'width 0.4s' }} />
        </div>
        <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{Math.round(pct * 100)}%</span>
      </div>

      {firstUnlocked && (
        <Link to={`/lesson/${firstUnlocked.lessonId}`} style={{
          display: 'inline-block', marginTop: '1rem', background: color, color: '#fff',
          padding: '0.45rem 1rem', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none',
        }}>Continue →</Link>
      )}
    </motion.div>
  )
}
