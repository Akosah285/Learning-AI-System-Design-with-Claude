import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useLesson } from '../hooks/useLesson'
import { isLessonUnlocked } from '../hooks/useProgress'
import { useProgressStore } from '../store/progressStore'
import { getNextLessonId } from '../utils/lessonHelpers'
import { LessonBlock } from '../components/lesson/LessonBlock'
import { CompletionBanner } from '../components/lesson/CompletionBanner'
import { QuizModal } from '../components/quiz/QuizModal'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import type { QuizAttempt } from '../types/progress'

export function LessonView() {
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()
  const lesson = useLesson(lessonId ?? '')
  const progress = useProgressStore(s => s.progress)
  const markStarted = useProgressStore(s => s.markLessonStarted)
  const markCompleted = useProgressStore(s => s.markLessonCompleted)
  const recordQuiz = useProgressStore(s => s.recordQuizAttempt)
  const recordInline = useProgressStore(s => s.recordInlineAnswer)
  const setCurrentLesson = useProgressStore(s => s.setCurrentLesson)
  const [quizOpen, setQuizOpen] = useState(false)
  const [reachedBottom, setReachedBottom] = useState(false)

  const lp = lessonId ? progress.lessons[lessonId] : null
  const quizPassed = (lp?.bestScore ?? 0) >= (lesson?.quiz.passingScore ?? 70)
  const unlocked = lessonId ? isLessonUnlocked(lessonId, progress) : false

  useEffect(() => {
    if (lessonId && lesson && unlocked) {
      markStarted(lessonId)
      setCurrentLesson(lessonId)
    }
  }, [lessonId]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setReachedBottom(false)
    setQuizOpen(false)
    window.scrollTo(0, 0)
  }, [lessonId])

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.innerHeight + window.scrollY
      const total = document.documentElement.scrollHeight
      if (total - scrolled < 200) setReachedBottom(true)
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lessonId])

  const handleQuizComplete = useCallback((attempt: QuizAttempt) => {
    if (lessonId) {
      recordQuiz(lessonId, attempt)
      if (attempt.passed) markCompleted(lessonId)
    }
    setQuizOpen(false)
  }, [lessonId, recordQuiz, markCompleted])

  if (!lesson) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--muted)' }}>Lesson not found</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>ID: {lessonId ?? 'none'}</p>
        <Button variant="secondary" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>Back to Dashboard</Button>
      </div>
    )
  }

  if (!unlocked) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔒</p>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Lesson Locked</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>Complete the previous lesson first.</p>
        <Button variant="secondary" onClick={() => navigate('/')}>Back to Dashboard</Button>
      </div>
    )
  }

  const nextId = lessonId ? getNextLessonId(lessonId) : null

  return (
    <div style={{ maxWidth: '740px', margin: '0 auto', padding: '2rem 1.5rem 4rem' }}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <Badge color="blue">Chapter {lesson.meta.chapter}</Badge>
          <Badge color="muted">Lesson {lesson.meta.lesson}</Badge>
          <Badge color="muted">~{lesson.meta.estimatedMinutes} min</Badge>
          {lesson.meta.tags.map(t => <Badge key={t} color="purple">{t}</Badge>)}
        </div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.4rem' }}>{lesson.meta.title}</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{lesson.meta.subtitle}</p>
      </motion.div>

      {lesson.blocks.map((block, i) => (
        <motion.div key={block.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
          <LessonBlock block={block} lessonId={lessonId ?? ''} onInlineAnswer={(blockId, correct) => {
            if (lessonId) recordInline(lessonId, blockId, correct)
          }} />
        </motion.div>
      ))}

      <CompletionBanner
        lessonCompleted={reachedBottom}
        quizPassed={quizPassed}
        onTakeQuiz={() => setQuizOpen(true)}
        onNextLesson={() => nextId && navigate(`/lesson/${nextId}`)}
        hasNextLesson={!!nextId}
      />

      {quizOpen && (
        <QuizModal quiz={lesson.quiz} open={quizOpen} onClose={() => setQuizOpen(false)} onComplete={handleQuizComplete} />
      )}
    </div>
  )
}
