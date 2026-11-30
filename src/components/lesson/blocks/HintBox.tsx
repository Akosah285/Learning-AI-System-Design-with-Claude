import type { HintBlock } from '../../../types/lesson'
import { Icon } from '../../ui/Icon'

interface Props { block: HintBlock }

export function HintBox({ block }: Props) {
  return (
    <details className="wb-hint">
      <summary><Icon name="hint" /><span>{block.summary}</span><Icon name="chevron" /></summary>
      <p>{block.content}</p>
    </details>
  )
}
