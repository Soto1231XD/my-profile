import { AnimatePresence, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { CustomCursor } from '@/components/CustomCursor'
import { FallingPixels } from '@/components/FallingPixels'
import { NavIndex } from '@/components/NavIndex'
import { ScrollToTop } from '@/components/ScrollToTop'

export function Layout() {
  const location = useLocation()

  return (
    <>
      <FallingPixels />
      <CustomCursor />
      <ScrollToTop />
      <NavIndex />
      <main id="main-content" className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </>
  )
}
