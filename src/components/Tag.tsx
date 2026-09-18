import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
}

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 font-mono text-xs text-text-muted">
      {children}
    </span>
  )
}
