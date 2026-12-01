import type { LessonBlock as LessonBlockType } from '../../types/lesson'
import { TextBlock } from './blocks/TextBlock'
import { CodeBlock } from './blocks/CodeBlock'
import { HintBox } from './blocks/HintBox'
import { StepThroughBlock } from './blocks/StepThroughBlock'
import { InlineQuizBlock } from './blocks/InlineQuizBlock'
import { ArchitectureDiagramBlock } from './blocks/ArchitectureDiagramBlock'
import { DecisionTreeBlock } from './blocks/DecisionTreeBlock'
import { DragDropArchitectBlock } from './blocks/DragDropArchitectBlock'
import { MockInterviewBlock } from './blocks/MockInterviewBlock'
import { EstimationCalcBlock } from './blocks/EstimationCalcBlock'
import { ComparisonTableBlock } from './blocks/ComparisonTableBlock'

interface Props {
  block: LessonBlockType
  lessonId: string
  onInlineAnswer?: (blockId: string, questionId: string, correct: boolean) => number
}

export function LessonBlock({ block, lessonId, onInlineAnswer }: Props) {
  switch (block.type) {
    case 'text':
      return <TextBlock block={block} />
    case 'code':
      return <CodeBlock block={block} />
    case 'hint':
      return <HintBox block={block} />
    case 'step_through':
      return <StepThroughBlock block={block} />
    case 'inline_quiz':
      return <InlineQuizBlock block={block} lessonId={lessonId} onAnswer={onInlineAnswer} />
    case 'architecture_diagram':
      return <ArchitectureDiagramBlock block={block} />
    case 'decision_tree':
      return <DecisionTreeBlock block={block} />
    case 'drag_drop_architect':
      return <DragDropArchitectBlock block={block} />
    case 'mock_interview':
      return <MockInterviewBlock block={block} />
    case 'estimation_calc':
      return <EstimationCalcBlock block={block} />
    case 'comparison_table':
      return <ComparisonTableBlock block={block} />
    case 'diagram':
      return (
        <div style={{ margin: '1.25rem 0', textAlign: 'center' }}>
          <div style={{
            background: 'var(--surface-2)', border: '1px solid var(--border)',
            borderRadius: '10px', padding: '1.5rem', display: 'inline-block',
          }}>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{block.alt}</p>
          </div>
          {block.caption && (
            <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.5rem' }}>{block.caption}</p>
          )}
        </div>
      )
    default:
      return null
  }
}
