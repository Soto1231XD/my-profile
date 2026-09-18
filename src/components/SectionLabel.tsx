interface SectionLabelProps {
  children: string
  index?: number
  total?: number
}

export function SectionLabel({ children, index, total }: SectionLabelProps) {
  return (
    <h2 className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-widest text-text-muted">
      {index !== undefined && total !== undefined && (
        <span className="text-accent">
          {String(index).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
      )}
      <span>{children}</span>
    </h2>
  )
}
