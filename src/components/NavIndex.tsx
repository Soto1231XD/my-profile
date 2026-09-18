import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '@/data/nav'

function isItemActive(pathname: string, itemPath: string) {
  if (itemPath === '/') return pathname === '/'
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`)
}

export function NavIndex() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const activeItem = NAV_ITEMS.find((item) => isItemActive(pathname, item.path))

  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null)

  useEffect(() => {
    const activeEl = activeItem ? itemRefs.current[activeItem.path] : null
    if (activeEl) {
      setIndicator({ left: activeEl.offsetLeft, width: activeEl.offsetWidth })
    }
  }, [activeItem])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-text"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          <Link
            to="/"
            className="font-display text-lg text-text transition-colors duration-150 hover:text-accent"
          >
            JS
          </Link>

          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="relative flex items-center gap-7">
              {indicator && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4.5 h-0.5 rounded-full bg-accent transition-[transform,width] duration-300 ease-out"
                  style={{
                    width: indicator.width,
                    transform: `translateX(${indicator.left}px)`,
                  }}
                />
              )}
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeItem?.path === item.path
                return (
                  <li key={item.path}>
                    <Link
                      ref={(el) => {
                        itemRefs.current[item.path] = el
                      }}
                      to={item.path}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors duration-150 ${
                        isActive ? 'text-accent' : 'text-text-muted hover:text-text'
                      }`}
                    >
                      <span className="text-[0.65rem] opacity-60">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-muted md:hidden"
          >
            {activeItem && <span className="text-text">{activeItem.label}</span>}
            Menú
          </button>
        </div>
      </header>

      {isOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navegación principal"
          className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg text-text">JS</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="font-mono text-xs uppercase tracking-widest text-text-muted"
            >
              Cerrar
            </button>
          </div>
          <ul className="mt-16 flex flex-col gap-8">
            {NAV_ITEMS.map((item, i) => (
              <li
                key={item.path}
                className="translate-y-2 opacity-0 animate-[nav-in_0.4s_ease-out_forwards]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <Link
                  to={item.path}
                  className="flex items-baseline gap-3 font-display text-4xl text-text transition-colors duration-150 hover:text-accent"
                >
                  <span className="font-mono text-sm text-text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
