import { useEffect, useRef, useState, type ComponentType } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import type { FigureId } from '../../../types/lesson'
import { Icon } from '../../ui/Icon'
import { FIGURES } from './figureScenes'
import { SceneContext } from './sceneMotion'
import { EmbeddingSpaceFigure } from './EmbeddingSpaceFigure'
import { RagRequestFigure } from './RagRequestFigure'
import { ContinuousBatchingFigure } from './ContinuousBatchingFigure'
import {
  AdaptationPathFigure,
  AgentControlFigure,
  CacheRateLimitFigure,
  CapacityEstimateFigure,
  GenAiProductFigure,
  ImageJobFigure,
  PromptAssemblyFigure,
  TenantChatbotFigure,
} from './ChapterFigures'

const DRAWINGS: Record<FigureId, ComponentType> = {
  'embedding-space': EmbeddingSpaceFigure,
  'rag-request': RagRequestFigure,
  'continuous-batching': ContinuousBatchingFigure,
  'genai-product-flow': GenAiProductFigure,
  'prompt-assembly': PromptAssemblyFigure,
  'adaptation-path': AdaptationPathFigure,
  'agent-control-loop': AgentControlFigure,
  'image-job-lifecycle': ImageJobFigure,
  'cache-rate-limit': CacheRateLimitFigure,
  'capacity-estimate': CapacityEstimateFigure,
  'tenant-chatbot': TenantChatbotFigure,
}

const DESKTOP_SCALE = 1.5

export function MotionFigure({ figure, step }: { figure: FigureId; step: number }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const inView = useInView(frameRef, { once: true, amount: 0.5 })
  const reduce = useReducedMotion() ?? false
  const firstStep = useRef(step)
  const [replay, setReplay] = useState({ count: 0, from: -1 })
  const started = inView || reduce || step !== firstStep.current
  const scene = started ? step : -1
  const previous = useRef(scene)
  const forward = scene >= previous.current
  useEffect(() => { previous.current = scene }, [scene])

  const { width, height, scenes } = FIGURES[figure]
  const Drawing = DRAWINGS[figure]
  const from = replay.count > 0 ? replay.from : reduce ? step : -1

  return (
    <div ref={frameRef} className="wb-figure">
      <svg className="wb-figure-svg" viewBox={`0 0 ${width} ${height}`} role="img"
        aria-label={scenes[step]} style={{ maxWidth: width * DESKTOP_SCALE }}>
        <SceneContext.Provider value={{ scene, from, forward, reduce }}>
          <Drawing key={replay.count} />
        </SceneContext.Provider>
      </svg>
      {!reduce && (
        <button type="button" className="wb-figure-replay" title="Replay"
          aria-label={`Replay step ${step + 1} animation`}
          onClick={() => setReplay(current => ({ count: current.count + 1, from: step - 1 }))}>
          <Icon name="replay" />
        </button>
      )}
    </div>
  )
}
