import { Icon, type IconName } from './Icon'

interface StateIconProps {
  active: boolean
  inactiveIcon: IconName
  activeIcon: IconName
}

export function StateIcon({ active, inactiveIcon, activeIcon }: StateIconProps) {
  return (
    <span className="wb-state-icon" aria-hidden="true">
      <span data-active={!active}><Icon name={inactiveIcon} /></span>
      <span data-active={active}><Icon name={activeIcon} /></span>
    </span>
  )
}
