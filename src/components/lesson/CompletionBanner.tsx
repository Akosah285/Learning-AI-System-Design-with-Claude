import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

interface Props {
  lessonCompleted: boolean
  quizPassed: boolean
  onTakeQuiz: () => void
  onNextLesson: () => void
  hasNextLesson: boolean
}

export function CompletionBanner({ lessonCompleted, quizPassed, onTakeQuiz, onNextLesson, hasNextLesson }: Props) {
  if (!lessonCompleted) return null

  return (
    <section className="wb-completion" aria-labelledby="completion-title">
      <span className="wb-completion-icon"><Icon name={quizPassed ? 'check' : 'book'} /></span>
      <div>
        <h2 id="completion-title" tabIndex={-1}>{quizPassed ? 'Lesson complete' : 'Test your understanding'}</h2>
        <p>{quizPassed
          ? 'You passed the quiz. Review the lesson or continue when you are ready.'
          : 'Take the lesson quiz to check what you learned and record your progress.'}</p>
        <div className="wb-completion-actions">
          {!quizPassed && <Button onClick={onTakeQuiz}>Take quiz <Icon name="arrow" /></Button>}
          {quizPassed && hasNextLesson && <Button id="next-lesson-action" onClick={onNextLesson}>Next lesson <Icon name="arrow" /></Button>}
          {quizPassed && !hasNextLesson && <span className="wb-course-finished">All lessons complete</span>}
        </div>
      </div>
    </section>
  )
}
