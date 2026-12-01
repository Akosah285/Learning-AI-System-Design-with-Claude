export type BlockType =
  | 'text'
  | 'code'
  | 'diagram'
  | 'step_through'
  | 'inline_quiz'
  | 'hint'
  | 'architecture_diagram'
  | 'decision_tree'
  | 'drag_drop_architect'
  | 'mock_interview'
  | 'estimation_calc'
  | 'comparison_table'

export interface TextBlock {
  type: 'text'
  id: string
  content: string
}

export interface CodeBlock {
  type: 'code'
  id: string
  language: 'python' | 'yaml' | 'json' | 'bash' | 'sql' | 'text' | 'http'
  caption?: string
  code: string
}

export interface DiagramBlock {
  type: 'diagram'
  id: string
  src: string
  alt: string
  caption?: string
}

export type FigureId =
  | 'embedding-space'
  | 'rag-request'
  | 'continuous-batching'
  | 'genai-product-flow'
  | 'prompt-assembly'
  | 'adaptation-path'
  | 'agent-control-loop'
  | 'image-job-lifecycle'
  | 'cache-rate-limit'
  | 'capacity-estimate'
  | 'tenant-chatbot'

export interface StepThroughBlock {
  type: 'step_through'
  id: string
  title: string
  figure?: FigureId
  steps: Array<{
    label: string
    description: string
    diagram?: string
  }>
}

export type InlineQuizQuestion = {
  id: string
  prompt: string
  type: 'multiple_choice' | 'fill_blank'
  options?: string[]
  correctAnswer: string
  explanation: string
}

export interface InlineQuizBlock {
  type: 'inline_quiz'
  id: string
  question: InlineQuizQuestion
}

export interface HintBlock {
  type: 'hint'
  id: string
  summary: string
  content: string
}

export interface ArchNode {
  id: string
  label: string
  type: 'service' | 'database' | 'cache' | 'queue' | 'gateway'
       | 'load_balancer' | 'model_server' | 'storage' | 'client' | 'cdn' | 'custom'
  x: number
  y: number
  description: string
  icon?: string
  highlight?: boolean
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
  style?: 'solid' | 'dashed'
  animated?: boolean
}

export interface ArchitectureDiagramBlock {
  type: 'architecture_diagram'
  id: string
  title: string
  caption?: string
  nodes: ArchNode[]
  edges: ArchEdge[]
  focusNodeId?: string
}

export interface DecisionNode {
  id: string
  question: string
  options: Array<{
    label: string
    description: string
    nextNodeId: string | null
    implication: string
    pros?: string[]
    cons?: string[]
  }>
}

export interface DecisionTreeBlock {
  type: 'decision_tree'
  id: string
  title: string
  caption?: string
  rootNodeId: string
  nodes: DecisionNode[]
  summary?: string
}

export interface ArchitectComponent {
  id: string
  label: string
  type: 'load_balancer' | 'api_gateway' | 'model_server' | 'cache'
       | 'database' | 'queue' | 'storage' | 'cdn' | 'client' | 'worker' | 'custom'
  icon?: string
}

export interface ArchitectDropZone {
  id: string
  label: string
  x: number
  y: number
  acceptsComponentId: string
}

export interface ArchitectConnection {
  fromZoneId: string
  toZoneId: string
  label?: string
}

export interface DragDropArchitectBlock {
  type: 'drag_drop_architect'
  id: string
  title: string
  prompt: string
  caption?: string
  components: ArchitectComponent[]
  dropZones: ArchitectDropZone[]
  connections: ArchitectConnection[]
  successMessage: string
  hintText?: string
}

export interface MockInterviewHint {
  revealAfterSeconds: number
  content: string
}

export interface MockInterviewBlock {
  type: 'mock_interview'
  id: string
  title: string
  prompt: string
  timerMinutes: number
  hints: MockInterviewHint[]
  modelAnswer: string
  rubric?: Array<{
    criterion: string
    description: string
    weight: number
  }>
}

export interface EstimationField {
  id: string
  label: string
  unit: string
  defaultValue?: number
  placeholder?: string
  hint?: string
}

export interface EstimationFormula {
  id: string
  label: string
  expression: string
  unit: string
  expectedRange: {
    min: number
    max: number
  }
}

export interface EstimationCalcBlock {
  type: 'estimation_calc'
  id: string
  title: string
  caption?: string
  scenario: string
  fields: EstimationField[]
  formulas: EstimationFormula[]
  explanation: string
}

export interface ComparisonOption {
  name: string
  description: string
  pros: string[]
  cons: string[]
  bestFor: string
  metrics?: Record<string, string>
}

export interface ComparisonTableBlock {
  type: 'comparison_table'
  id: string
  title: string
  caption?: string
  dimension: string
  options: ComparisonOption[]
  interactiveRanking?: boolean
  correctRanking?: string[]
}

export type LessonBlock =
  | TextBlock
  | CodeBlock
  | DiagramBlock
  | StepThroughBlock
  | InlineQuizBlock
  | HintBlock
  | ArchitectureDiagramBlock
  | DecisionTreeBlock
  | DragDropArchitectBlock
  | MockInterviewBlock
  | EstimationCalcBlock
  | ComparisonTableBlock

export interface MCQQuestion {
  id: string
  type: 'multiple_choice'
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  points: number
}

export interface FillBlankQuestion {
  id: string
  type: 'fill_blank'
  prompt: string
  acceptedAnswers: string[]
  caseSensitive: boolean
  explanation: string
  points: number
}

export interface DragMatchQuestion {
  id: string
  type: 'drag_match'
  prompt: string
  pairs: Array<{ left: string; right: string }>
  explanation: string
  points: number
}

export type QuizQuestion = MCQQuestion | FillBlankQuestion | DragMatchQuestion

export interface EndOfLessonQuiz {
  id: string
  lessonId: string
  questions: QuizQuestion[]
  passingScore: number
}

export interface LessonMeta {
  id: string
  chapter: number
  lesson: number
  title: string
  subtitle: string
  estimatedMinutes: number
  tags: string[]
  prerequisites: string[]
}

export interface LessonData {
  meta: LessonMeta
  blocks: LessonBlock[]
  quiz: EndOfLessonQuiz
}
