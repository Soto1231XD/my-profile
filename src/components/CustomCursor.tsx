import { useEffect, useRef, useState } from 'react'

function detectIsActive() {
  if (typeof window === 'undefined') return false
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return hasFinePointer && !prefersReducedMotion
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const [isActive] = useState(detectIsActive)
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    if (!isActive) return

    document.body.classList.add('custom-cursor-active')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let targetX = x
    let targetY = y
    let rafId = 0

    function handleMouseMove(event: MouseEvent) {
      targetX = event.clientX
      targetY = event.clientY
    }

    function handlePointerOver(event: MouseEvent) {
      const target = event.target as HTMLElement
      setIsPointer(Boolean(target.closest('a, button')))
    }

    function animate() {
      x += (targetX - x) * 0.2
      y += (targetY - y) * 0.2
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handlePointerOver)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handlePointerOver)
      cancelAnimationFrame(rafId)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-100 rounded-full bg-text mix-blend-difference transition-[width,height] duration-200 ease-out ${
        isPointer ? 'h-10 w-10' : 'h-2 w-2'
      }`}
    />
  )
}
