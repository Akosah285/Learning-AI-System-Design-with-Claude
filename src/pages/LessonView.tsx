import { Link, useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { useLesson } from '../hooks/useLesson'
import { isLessonUnlocked } from '../hooks/useProgress'
import { useProgressStore } from '../store/progressStore'
import { getNextLessonId, getPrevLessonId } from '../utils/lessonHelpers'
import { LessonBlock } from '../components/lesson/LessonBlock'
import { CompletionBanner } from '../components/lesson/CompletionBanner'
import { QuizModal } from '../components/quiz/QuizModal'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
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
  const recordMisses = useProgressStore(s => s.recordMisses)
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
  }, [lessonId, lesson, unlocked, markStarted, setCurrentLesson])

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
      <div className="wb-empty-state">
        <h1>Lesson not found</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>ID: {lessonId ?? 'none'}</p>
        <Button variant="secondary" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>Course overview</Button>
      </div>
    )
  }

  if (!unlocked) {
    return (
      <div className="wb-empty-state">
        <Icon name="lock" />
        <h1>Lesson locked</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>Complete the previous lesson first.</p>
        <Button variant="secondary" onClick={() => navigate('/')}>Course overview</Button>
      </div>
    )
  }

  const nextId = lessonId ? getNextLessonId(lessonId) : null
  const previousId = lessonId ? getPrevLessonId(lessonId) : null

  return (
    <article className="wb-lesson">
      <div className="wb-breadcrumb">
        <Link to="/">Course overview</Link><span>/</span>
        <Link to={`/?chapter=${lesson.meta.chapter}`}>Chapter {String(lesson.meta.chapter).padStart(2, '0')}</Link>
        <span>/</span><span>Lesson {String(lesson.meta.lesson).padStart(2, '0')}</span>
      </div>
      <header className="wb-lesson-header">
        <div className="wb-page-index"><span /> Chapter {String(lesson.meta.chapter).padStart(2, '0')} / Lesson {String(lesson.meta.lesson).padStart(2, '0')}</div>
        <h1>{lesson.meta.title}</h1>
        <p>{lesson.meta.subtitle}</p>
        <div className="wb-lesson-meta">
          <span>About {lesson.meta.estimatedMinutes} min</span>
          <span>{lesson.blocks.length} sections</span>
          {lp?.completedAt && <span className="wb-lesson-complete"><Icon name="check" /> Completed</span>}
        </div>
        <div className="wb-lesson-tags" aria-label="Lesson topics">
          {lesson.meta.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
      </header>

      <div className="wb-lesson-body">
      {lesson.blocks.map(block => (
        <div key={`${lessonId}-${block.id}`} className={`wb-lesson-block wb-block-${block.type}`}>
          <LessonBlock block={block} lessonId={lessonId ?? ''} onInlineAnswer={(blockId, questionId, correct) => {
            if (!lessonId) return 0
            if (!correct) recordMisses(lessonId, [questionId])
            return recordInline(lessonId, blockId, correct)
          }} />
        </div>
      ))}
      </div>

      <nav className="wb-lesson-pagination" aria-label="Lesson navigation">
        {previousId ? <Link to={`/lesson/${previousId}`}><Icon name="back" /> Previous lesson</Link> : <Link to="/">Course overview</Link>}
        <Link to={`/?chapter=${lesson.meta.chapter}`}>View chapter <Icon name="arrow" /></Link>
      </nav>

      <CompletionBanner
        lessonCompleted={reachedBottom}
        quizPassed={quizPassed}
        onTakeQuiz={() => setQuizOpen(true)}
        onNextLesson={() => nextId && navigate(`/lesson/${nextId}`)}
        hasNextLesson={!!nextId}
      />

      {quizOpen && (
        <QuizModal quiz={lesson.quiz} open={quizOpen} completionFocusId={nextId ? 'next-lesson-action' : 'completion-title'}
          onClose={() => setQuizOpen(false)} onComplete={handleQuizComplete}
          onSubmitted={missedIds => { if (lessonId) recordMisses(lessonId, missedIds) }} />
      )}
    </article>
  )
}
