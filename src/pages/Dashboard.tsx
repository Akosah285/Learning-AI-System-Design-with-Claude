import { CURRICULUM } from '../data/curriculum'
import { ChapterCard } from '../components/dashboard/ChapterCard'
import { StreakWidget } from '../components/dashboard/StreakWidget'
import { useProgressStore } from '../store/progressStore'
import { getFirstUnfinishedLesson } from '../utils/lessonHelpers'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useEffect } from 'react'

export function Dashboard() {
  const progress = useProgressStore(s => s.progress)
  const updateStreak = useProgressStore(s => s.updateStreak)
  const nextLesson = getFirstUnfinishedLesson(progress)

  useEffect(() => { updateStreak() }, [updateStreak])

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Grokking GenAI System Design
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          11 chapters. From embeddings to mock interviews. Master GenAI system design.
        </p>
        <Link to={`/lesson/${nextLesson}`} style={{ textDecoration: 'none' }}>
          <Button>Continue Learning →</Button>
        </Link>
      </div>

      <StreakWidget />

      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {CURRICULUM.map((ch, i) => (
          <ChapterCard key={ch.chapterNum} chapter={ch} index={i} />
        ))}
      </div>
    </div>
  )
}
