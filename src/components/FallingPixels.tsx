import { useMemo } from 'react'

type Variant = 'filled' | 'outline' | 'spark'

interface Pixel {
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
  variant: Variant
}

function createPixels(count: number): Pixel[] {
  return Array.from({ length: count }, () => {
    const roll = Math.random()
    const variant: Variant = roll < 0.15 ? 'spark' : roll < 0.55 ? 'outline' : 'filled'
    return {
      left: Math.random() * 100,
      size: 6 + Math.random() * 14,
      duration: 14 + Math.random() * 18,
      delay: -(Math.random() * 30),
      opacity: 0.12 + Math.random() * 0.3,
      variant,
    }
  })
}

export function FallingPixels() {
  const pixels = useMemo(() => createPixels(36), [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
    >
      {pixels.map((pixel, i) => (
        <span
          key={i}
          className={
            pixel.variant === 'outline'
              ? 'animate-fall absolute top-[-10vh] border border-text'
              : pixel.variant === 'spark'
                ? 'animate-fall absolute top-[-10vh] font-sans text-text leading-none'
                : 'animate-fall absolute top-[-10vh] bg-text'
          }
          style={{
            left: `${pixel.left}%`,
            width: pixel.variant === 'spark' ? undefined : pixel.size,
            height: pixel.variant === 'spark' ? undefined : pixel.size,
            fontSize: pixel.variant === 'spark' ? pixel.size : undefined,
            opacity: pixel.opacity,
            animationDuration: `${pixel.duration}s`,
            animationDelay: `${pixel.delay}s`,
          }}
        >
          {pixel.variant === 'spark' ? '✦' : null}
        </span>
      ))}
    </div>
  )
}
