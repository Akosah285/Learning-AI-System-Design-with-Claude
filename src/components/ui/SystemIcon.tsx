import type { ArchNode, ArchitectComponent } from '../../types/lesson'
import { Icon, type IconName } from './Icon'

const icons: Record<ArchNode['type'] | ArchitectComponent['type'], IconName> = {
  service: 'server', database: 'database', cache: 'layers', queue: 'layers',
  gateway: 'branch', api_gateway: 'branch', load_balancer: 'branch',
  model_server: 'server', storage: 'database', client: 'user', cdn: 'globe',
  worker: 'server', custom: 'box',
}

export function SystemIcon({ type }: { type: keyof typeof icons }) {
  return <span className="wb-system-icon"><Icon name={icons[type]} /></span>
}
