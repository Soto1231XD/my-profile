import { useState } from 'react'

interface ScreenshotFrameProps {
  src?: string
  alt: string
  label: string
  aspect?: string
  placeholderNote?: string
  className?: string
  focus?: 'center' | 'top'
}

export function ScreenshotFrame({
  src,
  alt,
  label,
  aspect = 'aspect-[16/10]',
  placeholderNote,
  className = '',
  focus = 'center',
}: ScreenshotFrameProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <figure className={`overflow-hidden rounded-md border border-border bg-surface ${className}`}>
      <div className="border-b border-border px-4 py-2">
        <span className="block truncate font-mono text-xs text-text-muted">{label}</span>
      </div>
      <div className={`relative ${aspect}`}>
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover ${
              focus === 'top' ? 'object-top' : 'object-center'
            }`}
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center"
            style={{
              backgroundImage:
                'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              backgroundPosition: 'center',
            }}
          >
            <span className="rounded-sm bg-background/85 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-text-muted">
              Captura pendiente
            </span>
            {placeholderNote && (
              <span className="max-w-[28ch] rounded-sm bg-background/85 px-2 py-1 font-sans text-xs text-text-muted">
                {placeholderNote}
              </span>
            )}
          </div>
        )}
      </div>
    </figure>
  )
}
