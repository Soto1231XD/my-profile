interface FlowNode {
  label: string
  highlighted?: boolean
}

interface FlowDiagramProps {
  nodes: FlowNode[]
}

export function FlowDiagram({ nodes }: FlowDiagramProps) {
  return (
    <div className="flex flex-col items-start gap-0 sm:flex-row sm:flex-wrap sm:items-center">
      {nodes.map((node, i) => (
        <div key={node.label} className="flex flex-col items-start sm:flex-row sm:items-center">
          <span
            className={`font-mono text-xs uppercase tracking-widest sm:text-sm ${
              node.highlighted ? 'text-accent' : 'text-text-muted'
            }`}
          >
            {node.label}
          </span>
          {i < nodes.length - 1 && (
            <span
              aria-hidden="true"
              className="my-2 h-4 w-px bg-border sm:mx-4 sm:my-0 sm:h-px sm:w-8"
            />
          )}
        </div>
      ))}
    </div>
  )
}
