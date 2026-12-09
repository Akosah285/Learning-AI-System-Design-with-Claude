import { useCallback, useEffect, useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { CURRICULUM } from '../data/curriculum'
import { useProgressStore } from '../store/progressStore'
import { isLessonUnlocked } from '../hooks/useProgress'
import { getFirstUnfinishedLesson } from '../utils/lessonHelpers'
import { describeNextReview, dueItems, localDay, nextDueDate, REVIEW_SESSION_SIZE } from '../utils/spacedReview'
import { hasReviewQuestion } from '../utils/reviewQuestions'
import { Icon } from '../components/ui/Icon'
import { GistSyncCard } from '../components/dashboard/GistSyncCard'

function ReviewCard() {
  const queue = useProgressStore(s => s.progress.reviewQueue)
  const tracked = Object.values(queue).filter(item => hasReviewQuestion(item.questionId))
  if (tracked.length === 0) return null

  const today = localDay()
  const due = dueItems(queue, today).filter(item => hasReviewQuestion(item.questionId)).length
  const next = nextDueDate(Object.fromEntries(tracked.map(item => [item.questionId, item])))
  const outlook = next ? describeNextReview({ questionId: '', lessonId: '', box: 1, dueDate: next }, today) : null

  return (
    <section className={`wb-review${due ? ' is-due' : ''}`} aria-label="Spaced review">
      <div className="wb-review-copy">
        <div className="wb-meta">Spaced review<span>{tracked.length} in rotation</span></div>
        <h2>{due === 0 ? 'Nothing due today' : due === 1 ? '1 question due' : `${due} questions due`}</h2>
        <p>
          {due === 0
            ? `${outlook}.`
            : `Questions you missed come back after 1, 3, and 7 days.${due > REVIEW_SESSION_SIZE ? ` Each round covers ${REVIEW_SESSION_SIZE}.` : ''}`}
        </p>
      </div>
      {due > 0 && <Link className="wb-primary" to="/review">Start review <Icon name="arrow" /></Link>}
    </section>
  )
}

export function Dashboard() {
  const { key: locationKey } = useLocation()
  const [searchParams] = useSearchParams()
  const selectedChapter = Number(searchParams.get('chapter'))
  const progress = useProgressStore(s => s.progress)
  const updateStreak = useProgressStore(s => s.updateStreak)
  const lessons = CURRICULUM.flatMap(chapter => chapter.lessons)
  const completed = lessons.filter(lesson => progress.lessons[lesson.lessonId]?.completedAt).length
  const finished = completed === lessons.length
  const nextId = getFirstUnfinishedLesson(progress)
  const nextChapter = CURRICULUM.find(chapter => chapter.lessons.some(lesson => lesson.lessonId === nextId))!
  const nextLesson = nextChapter.lessons.find(lesson => lesson.lessonId === nextId)!
  const chapterRefs = useRef(new Map<number, HTMLDetailsElement>())

  useEffect(() => { updateStreak() }, [updateStreak])

  const showChapter = useCallback((chapterNum: number) => {
    const chapter = chapterRefs.current.get(chapterNum)
    if (chapter) {
      chapter.open = true
      chapter.querySelector('summary')?.focus({ preventScroll: true })
      chapter.scrollIntoView({ block: 'start' })
    }
  }, [])

  useEffect(() => {
    if (selectedChapter) showChapter(selectedChapter)
    else window.scrollTo(0, 0)
  }, [selectedChapter, showChapter, locationKey])

  return (
    <>
      <div className="wb-breadcrumb">Your workbook <span>/</span> Course overview</div>
      <section className="wb-intro" aria-labelledby="workbook-title">
        <div className="wb-page-index"><span /> Learn the architecture</div>
        <h1 id="workbook-title">GenAI system design</h1>
        <p>Understand the systems behind generative AI.<br className="wb-desktop-break" /> Work through the concepts, then put them into practice.</p>
      </section>

      <section className="wb-next" aria-labelledby="next-lesson-title">
        <div className="wb-next-copy">
          <div className="wb-meta">{finished ? 'Course complete' : 'Your next lesson'}<span>Chapter {String(nextChapter.chapterNum).padStart(2, '0')} / Lesson {String(nextLesson.lessonNum).padStart(2, '0')}</span></div>
          <h2 id="next-lesson-title">{finished ? 'Revisit the foundations' : nextLesson.shortTitle}</h2>
          <p>{nextChapter.title}</p>
          <Link className="wb-primary" to={`/lesson/${nextId}`}>
            {finished ? 'Review course' : completed || progress.lessons[nextId]?.startedAt ? 'Continue learning' : 'Start learning'} <Icon name="arrow" />
          </Link>
        </div>
        <div className="wb-course-map" aria-label="Chapter completion map">
          <div className="wb-map-label">The course, at a glance <span>{CURRICULUM.length} chapters</span></div>
          <div className="wb-map-grid">
            {CURRICULUM.map(chapter => {
              const done = chapter.lessons.every(lesson => progress.lessons[lesson.lessonId]?.completedAt)
              return (
                <button key={chapter.chapterNum} className={chapter.chapterNum === nextChapter.chapterNum ? 'is-current' : ''}
                  aria-label={`View chapter ${chapter.chapterNum}: ${chapter.title}${done ? ', complete' : ''}`}
                  onClick={() => showChapter(chapter.chapterNum)}>
                  {done ? <Icon name="check" /> : String(chapter.chapterNum).padStart(2, '0')}
                </button>
              )
            })}
          </div>
          <p>A chapter at a time. Your progress stays with you.</p>
        </div>
      </section>

      <ReviewCard />
      <GistSyncCard />

      <dl className="wb-stats" aria-label="Your learning progress">
        <div><dt>Lessons completed</dt><dd>{completed} <span>/ {lessons.length}</span></dd></div>
        <div><dt>Study streak</dt><dd>{progress.streakDays} <span>{progress.streakDays === 1 ? 'day' : 'days'}</span></dd></div>
        <div><dt>Experience earned</dt><dd>{progress.totalXP.toLocaleString()} <span>XP</span></dd></div>
      </dl>

      <section className="wb-curriculum" aria-label="Course curriculum">
        <div className="wb-section-heading">
          <div><h2>The curriculum</h2><p>Foundations, production systems, and interview practice.</p></div>
          <span>{CURRICULUM.length} chapters <span aria-hidden="true">/</span> {lessons.length} lessons</span>
        </div>
        <div className="wb-chapter-list">
          {CURRICULUM.map(chapter => {
            const done = chapter.lessons.filter(lesson => progress.lessons[lesson.lessonId]?.completedAt).length
            const started = chapter.lessons.some(lesson => progress.lessons[lesson.lessonId]?.startedAt)
            return (
              <details key={chapter.chapterNum} className="wb-chapter"
                open={chapter.chapterNum === nextChapter.chapterNum}
                ref={element => {
                  if (element) chapterRefs.current.set(chapter.chapterNum, element)
                  else chapterRefs.current.delete(chapter.chapterNum)
                }}>
                <summary>
                  <span className="wb-chapter-number">{String(chapter.chapterNum).padStart(2, '0')}</span>
                  <div className="wb-chapter-title"><h3>{chapter.title}</h3><span>{chapter.lessons.length} lessons</span></div>
                  <span className="wb-chapter-status">{done === chapter.lessons.length ? 'Complete' : done || started ? 'In progress' : 'Not started'}</span>
                  <span className="wb-expand-icon"><Icon name="chevron" /></span>
                </summary>
                <div className="wb-chapter-content">
                  <p>{chapter.description}</p>
                  <ol>
                    {chapter.lessons.map(lesson => {
                      const lessonDone = !!progress.lessons[lesson.lessonId]?.completedAt
                      const unlocked = isLessonUnlocked(lesson.lessonId, progress)
                      return (
                        <li key={lesson.lessonId}>
                          <span className={`wb-lesson-marker${lessonDone ? ' is-done' : ''}`} aria-hidden="true">
                            {lessonDone ? <Icon name="check" /> : String(lesson.lessonNum).padStart(2, '0')}
                          </span>
                          {unlocked ? (
                            <Link to={`/lesson/${lesson.lessonId}`}>
                              {lesson.shortTitle}
                              <span>{lessonDone ? 'Review' : lesson.lessonId === nextId ? 'Start lesson' : 'Open lesson'} <Icon name="arrow" /></span>
                            </Link>
                          ) : <span className="wb-locked">{lesson.shortTitle}<span>Complete the previous lesson to unlock</span></span>}
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </details>
            )
          })}
        </div>
      </section>
      <footer className="wb-footer">
        <span>GenAI Design <span aria-hidden="true">/</span> A working knowledge of AI systems</span>
        <span>Design with <a href="https://github.com/heydamir/unslop">unslop by Damir Sokolovsky</a> and <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md">pstack writing</a></span>
      </footer>
    </>
  )
}
