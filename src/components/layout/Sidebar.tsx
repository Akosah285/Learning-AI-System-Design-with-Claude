import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'
import { useProgressStore } from '../../store/progressStore'
import { isLessonUnlocked } from '../../hooks/useProgress'
import { CURRICULUM } from '../../data/curriculum'
import { useState } from 'react'

const themeColors: Record<string, string> = {
  blue: 'var(--blue)', purple: 'var(--purple)', cyan: 'var(--cyan)',
  green: 'var(--green)', amber: 'var(--amber)', rose: 'var(--rose)',
  teal: 'var(--teal)', gold: 'var(--gold)', red: 'var(--red)',
  indigo: '#6366f1', violet: '#7c3aed',
}

export function Sidebar() {
  const { sidebarOpen } = useUIStore()
  const { lessonId } = useParams()
  const progress = useProgressStore(s => s.progress)
  const [expandedChapter, setExpandedChapter] = useState<number>(() => {
    if (lessonId) {
      const m = lessonId.match(/ch(\d+)/)
      return m ? parseInt(m[1]) : 1
    }
    return 1
  })

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }} animate={{ width: 260, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }} transition={{ duration: 0.2 }}
          style={{
            background: 'var(--surface)', borderRight: '1px solid var(--border)',
            overflowY: 'auto', overflowX: 'hidden', flexShrink: 0,
            height: 'calc(100vh - 56px)', position: 'sticky', top: '56px',
          }}
        >
          <div style={{ width: 260, padding: '0.75rem 0' }}>
            <Link to="/" style={{
              display: 'block', padding: '0.5rem 1rem', color: 'var(--muted)',
              textDecoration: 'none', fontSize: '0.8rem', fontWeight: 500,
              letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem',
            }}>← Dashboard</Link>

            {CURRICULUM.map(ch => {
              const color = themeColors[ch.theme] ?? 'var(--blue)'
              const isExpanded = expandedChapter === ch.chapterNum
              const chDone = ch.lessons.every(l => progress.lessons[l.lessonId]?.completedAt)
              const chStarted = ch.lessons.some(l => progress.lessons[l.lessonId]?.startedAt)

              return (
                <div key={ch.chapterNum}>
                  <button
                    onClick={() => setExpandedChapter(isExpanded ? 0 : ch.chapterNum)}
                    style={{
                      width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                      textAlign: 'left', padding: '0.5rem 1rem',
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                    }}
                  >
                    <span style={{ fontSize: '0.85rem' }}>{ch.icon}</span>
                    <span style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: chDone ? 'var(--green)' : chStarted ? color : 'var(--border)',
                      flexShrink: 0,
                    }} />
                    <span style={{
                      fontSize: '0.78rem', fontWeight: 600,
                      color: chStarted ? 'var(--text)' : 'var(--muted)', flex: 1,
                    }}>Ch {ch.chapterNum}: {ch.title}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{isExpanded ? '▲' : '▼'}</span>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.15 }}
                        style={{ overflow: 'hidden' }}
                      >
                        {ch.lessons.map(lesson => {
                          const lp = progress.lessons[lesson.lessonId]
                          const done = !!lp?.completedAt
                          const active = lessonId === lesson.lessonId
                          const unlocked = isLessonUnlocked(lesson.lessonId, progress)

                          return (
                            <Link
                              key={lesson.lessonId}
                              to={unlocked ? `/lesson/${lesson.lessonId}` : '#'}
                              style={{
                                display: 'flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.35rem 1rem 0.35rem 2.25rem', textDecoration: 'none',
                                background: active ? 'var(--blue-glow)' : 'none',
                                borderLeft: active ? `2px solid ${color}` : '2px solid transparent',
                                opacity: unlocked ? 1 : 0.4,
                                cursor: unlocked ? 'pointer' : 'not-allowed',
                              }}
                            >
                              <span style={{ fontSize: '0.7rem' }}>{done ? '✓' : unlocked ? '○' : '🔒'}</span>
                              <span style={{
                                fontSize: '0.76rem',
                                color: active ? color : done ? 'var(--text)' : 'var(--muted)',
                                fontWeight: active ? 600 : 400,
                              }}>L{lesson.lessonNum}: {lesson.shortTitle}</span>
                            </Link>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
