import { motion } from 'framer-motion'
import { motionTokens } from '../../../utils/motionTokens'
import { useScene } from './sceneMotion'

interface NodeProps {
  x: number
  y: number
  width: number
  height: number
  title: string
  detail: string
  active?: boolean
}

function Node({ x, y, width, height, title, detail, active = false }: NodeProps) {
  return (
    <g>
      <rect className={`fig-card${active ? ' is-live' : ''}`} x={x} y={y} width={width} height={height} rx="5" />
      <text className={`fig-code${active ? ' is-live' : ''}`} x={x + 7} y={y + 15}>{title}</text>
      <text className="fig-tag" x={x + 7} y={y + height - 7}>{detail}</text>
    </g>
  )
}

function Arrow({ x, y, width, active = false }: { x: number; y: number; width: number; active?: boolean }) {
  return (
    <path className={`fig-flow${active ? ' is-live' : ''}`}
      d={`M${x} ${y}h${width - 5}m-4-4 4 4-4 4`} />
  )
}

export function GenAiProductFigure() {
  const { scene, at, move } = useScene()
  const stages = [
    { title: 'classify', detail: 'category' },
    { title: 'retrieve', detail: 'evidence' },
    { title: 'generate', detail: 'draft' },
  ]

  return (
    <g>
      <text className="fig-tag" x="12" y="20">ONE SUPPORT REQUEST · THREE DISTINCT JOBS</text>
      <motion.g {...at(s => ({ opacity: s < 0 ? 0 : 1 }))} transition={move()}>
        <Node x={12} y={76} width={68} height={56} title="message" detail="refund?" active={scene === 0} />
        {stages.map((stage, index) => {
          const x = 104 + index * 84
          return (
            <g key={stage.title}>
              <Arrow x={82 + index * 84} y={104} width={18} active={scene === index + 1} />
              <Node x={x} y={76} width={74} height={56} {...stage} active={scene === index + 1} />
            </g>
          )
        })}
        <rect className="fig-plane" x="12" y="158" width="336" height="48" rx="6" />
        <text className="fig-tag is-note" x="24" y="178">Evaluate each job on its own</text>
        <text className="fig-tag" x="24" y="195">category · evidence access · answer grounding</text>
      </motion.g>
    </g>
  )
}

export function PromptAssemblyFigure() {
  const { scene, at, move } = useScene()
  const fields = [
    { title: 'TASK', detail: 'Answer from supplied evidence' },
    { title: 'CONTEXT', detail: 'Policy excerpt + user question' },
    { title: 'BOUNDARY', detail: 'Say when evidence is insufficient' },
    { title: 'OUTPUT', detail: 'Concise answer + source title' },
  ]

  return (
    <g>
      <text className="fig-tag" x="16" y="19">PROMPT TEMPLATE · KEEP INSTRUCTIONS AND DATA CLEAR</text>
      {fields.map((field, index) => (
        <motion.g key={field.title}
          {...at(s => ({ opacity: s < 0 ? 0 : s >= index ? 1 : 0.3, y: s < 0 ? 6 : 0 }))}
          transition={move({ delay: index * motionTokens.stagger })}>
          <Node x={24} y={34 + index * 43} width={312} height={34}
            title={field.title} detail={field.detail} active={scene === index} />
        </motion.g>
      ))}
      <motion.text className="fig-tag is-note" x="24" y="218"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
        Validate the returned shape in the application
      </motion.text>
    </g>
  )
}

export function AdaptationPathFigure() {
  const { scene, at, move } = useScene()
  const paths = [
    { title: 'prompt', detail: 'unclear task' },
    { title: 'retrieve', detail: 'missing facts' },
    { title: 'fine-tune', detail: 'repeated gap' },
  ]

  return (
    <g>
      <text className="fig-tag" x="12" y="20">DIAGNOSE THE GAP BEFORE ADDING TRAINING</text>
      <motion.g {...at(s => ({ opacity: s < 0 ? 0 : 1 }))} transition={move()}>
        <rect className="fig-plane" x="12" y="35" width="336" height="36" rx="5" />
        <text className="fig-code" x="24" y="58">Symptom: inconsistent support answers</text>
        {paths.map((path, index) => {
          const active = scene === 1 ? index < 2 : scene === 2 ? index === 2 : scene === 3
          return (
            <g key={path.title}>
              <Node x={12 + index * 112} y={94} width={102} height={54}
                title={path.title} detail={path.detail} active={active} />
              <path className="fig-faint" d={`M${63 + index * 112} 72v14`} />
            </g>
          )
        })}
        <motion.rect className="fig-stamp" x="12" y="173" width="336" height="34" rx="5"
          {...at(s => ({ opacity: s === 3 ? 1 : 0, y: s === 3 ? 0 : 6 }))} transition={move()} />
        <motion.text className="fig-code is-live" x="24" y="194"
          {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
          Compare on the same held-out examples
        </motion.text>
        <motion.text className="fig-tag" x="24" y="220"
          {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
          quality · safety · latency · cost
        </motion.text>
      </motion.g>
    </g>
  )
}

export function AgentControlFigure() {
  const { scene, at, move } = useScene()
  const stages = [
    { title: 'goal', detail: 'order' },
    { title: 'choose', detail: 'action' },
    { title: 'observe', detail: 'result' },
    { title: 'stop', detail: 'handoff' },
  ]

  return (
    <g>
      <text className="fig-tag" x="12" y="20">OBSERVE → ACT → CHECK → STOP</text>
      {stages.map((stage, index) => (
        <g key={stage.title}>
          <Node x={12 + index * 84} y={76} width={74} height={52}
            title={stage.title} detail={stage.detail}
            active={scene === index || (scene === 2 && index === 1)} />
          {index < stages.length - 1 && <Arrow x={87 + index * 84} y={102} width={8} />}
        </g>
      ))}
      <motion.path className={`fig-flow${scene === 2 ? ' is-live' : ''}`}
        d="M222 136v26H132V136"
        {...at(s => ({ pathLength: s === 2 ? 1 : 0, opacity: s === 2 ? 1 : 0 }))}
        transition={move({ duration: motionTokens.duration.slow })} />
      <motion.rect className="fig-plane" x="30" y="180" width="300" height="30" rx="5"
        {...at(s => ({ opacity: s >= 2 ? 1 : 0 }))} transition={move()} />
      <motion.text className="fig-code" x="44" y="199"
        {...at(s => ({ opacity: s >= 2 ? 1 : 0 }))} transition={move()}>
        tools · max steps · timeout · stop
      </motion.text>
      <motion.text className="fig-tag is-warn" x="180" y="228" textAnchor="middle"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
        tool error → retry, stop, or hand off
      </motion.text>
    </g>
  )
}

export function ImageJobFigure() {
  const { scene, at, move } = useScene()
  const stages = [
    { title: 'validate', detail: 'authorize' },
    { title: 'queued', detail: 'job ID' },
    { title: 'generate', detail: 'inspect' },
    { title: 'deliver', detail: 'access' },
  ]

  return (
    <g>
      <text className="fig-tag" x="12" y="20">IMAGE GENERATION AS AN ASYNC JOB</text>
      {stages.map((stage, index) => (
        <g key={stage.title}>
          <Node x={12 + index * 84} y={82} width={74} height={58}
            title={stage.title} detail={stage.detail} active={scene === index} />
          {index < stages.length - 1 && <Arrow x={87 + index * 84} y={110} width={8} active={scene === index} />}
        </g>
      ))}
      <path className="fig-faint" d="M49 156v13h262v-13" />
      <motion.rect className="fig-pill" x="105" y="180" width="150" height="28" rx="14"
        {...at(s => ({ opacity: s >= 1 ? 1 : 0 }))} transition={move()} />
      <motion.text className="fig-code is-live" x="180" y="198" textAnchor="middle"
        {...at(s => ({ opacity: s >= 1 ? 1 : 0 }))} transition={move()}>
        progress or failure
      </motion.text>
    </g>
  )
}

export function CacheRateLimitFigure() {
  const { scene, at, move } = useScene()

  return (
    <g>
      <text className="fig-tag" x="12" y="20">SAFE REUSE ABOVE · BOUNDED ADMISSION BELOW</text>
      <Node x={12} y={38} width={158} height={48} title="response cache" detail="user · prompt · source" active={scene === 0} />
      <Arrow x={174} y={62} width={16} active={scene === 1} />
      <Node x={198} y={38} width={150} height={48} title="freshness" detail="TTL · invalidate" active={scene === 1} />
      <text className="fig-tag" x="12" y="116">TOKEN BUCKET</text>
      <rect className={`fig-plane${scene === 2 ? ' is-live' : ''}`} x="12" y="126" width="202" height="66" rx="6" />
      {[0, 1, 2, 3].map(index => (
        <motion.circle key={index} className={`fig-dot${scene === 2 && index < 3 ? ' is-live' : ''}`}
          cx={38 + index * 34} cy="154" r="8"
          {...at(s => ({ opacity: s < 0 ? 0 : s === 2 && index < 3 ? 1 : 0.35 }))} transition={move()} />
      ))}
      <text className="fig-tag" x="24" y="183">burst capacity · refill rate</text>
      <Node x={230} y={126} width={118} height={66} title="429" detail="Retry-After" active={scene === 3} />
      <motion.text className="fig-tag is-warn" x="289" y="215" textAnchor="middle"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
        bounded backoff
      </motion.text>
    </g>
  )
}

export function CapacityEstimateFigure() {
  const { scene, at, move } = useScene()

  return (
    <g>
      <text className="fig-tag" x="12" y="20">CARRY THE UNITS THROUGH THE ESTIMATE</text>
      <Node x={12} y={38} width={104} height={48} title="100,000 / day" detail="requests" active={scene === 0 || scene === 1} />
      <text className="fig-code" x="123" y="66">÷</text>
      <Node x={145} y={38} width={104} height={48} title="86,400 / day" detail="seconds" active={scene === 1} />
      <text className="fig-code" x="260" y="66">× 2 sec</text>
      <motion.path className="fig-flow is-live" d="M64 94v18h116m-4-4 4 4-4 4"
        {...at(s => ({ opacity: s >= 2 ? 1 : 0 }))} transition={move()} />
      <Node x={190} y={102} width={158} height={42} title="≈ 1.16 req / sec" detail="average throughput" active={scene === 2} />
      <motion.path className="fig-flow is-live" d="M269 148v15m-4-4 4 4 4-4"
        {...at(s => ({ opacity: s >= 2 ? 1 : 0 }))} transition={move()} />
      <Node x={96} y={166} width={252} height={42} title="≈ 2.3 requests in flight" detail="1.16 req/sec × 2 sec" active={scene === 2} />
      <motion.text className="fig-tag is-warn" x="180" y="228" textAnchor="middle"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
        average ≠ peak · bursts · long tail · retries
      </motion.text>
    </g>
  )
}

export function TenantChatbotFigure() {
  const { scene, at, move } = useScene()
  const stages = [
    { title: 'auth', detail: 'identity' },
    { title: 'state', detail: 'history' },
    { title: 'route', detail: 'tools' },
    { title: 'stream', detail: 'answer' },
  ]

  return (
    <g>
      <text className="fig-tag" x="12" y="20">ONE PLATFORM · TENANT-SCOPED REQUESTS</text>
      {stages.map((stage, index) => (
        <g key={stage.title}>
          <Node x={12 + index * 84} y={48} width={74} height={52}
            title={stage.title} detail={stage.detail} active={scene === 1 && index < 4} />
          {index < stages.length - 1 && <Arrow x={87 + index * 84} y={74} width={8} active={scene === 1} />}
        </g>
      ))}
      <motion.g {...at(s => ({ opacity: s >= 2 ? 1 : 0, y: s >= 2 ? 0 : 6 }))} transition={move()}>
        <rect className={`fig-card${scene === 2 ? ' is-live' : ''}`} x="28" y="126" width="138" height="32" rx="5" />
        <text className="fig-code" x="40" y="146">Tenant A · scoped</text>
        <rect className={`fig-card${scene === 2 ? ' is-live' : ''}`} x="194" y="126" width="138" height="32" rx="5" />
        <text className="fig-code" x="206" y="146">Tenant B · scoped</text>
      </motion.g>
      <motion.path className="fig-faint" d="M96 102v14H262v10M262 116H96v10"
        {...at(s => ({ opacity: s >= 2 ? 1 : 0 }))} transition={move()} />
      <motion.rect className={`fig-plane${scene === 3 ? ' is-live' : ''}`} x="28" y="178" width="304" height="30" rx="5"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()} />
      <motion.text className="fig-code is-live" x="42" y="198"
        {...at(s => ({ opacity: s === 3 ? 1 : 0 }))} transition={move()}>
        per-tenant quotas · latency · isolation checks
      </motion.text>
    </g>
  )
}
