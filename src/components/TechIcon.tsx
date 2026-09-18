import { TECH_ICONS } from '@/data/techIcons'

interface TechIconProps {
  name: string
  className?: string
}

export function TechIcon({ name, className = 'h-4 w-4' }: TechIconProps) {
  const icon = TECH_ICONS[name]
  if (!icon) return null

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      fill={icon.color}
      className={`shrink-0 ${className}`}
    >
      <path d={icon.path} />
    </svg>
  )
}
