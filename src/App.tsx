import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { CaseStudy } from '@/pages/CaseStudy'
import { ComoPienso } from '@/pages/ComoPienso'
import { Contacto } from '@/pages/Contacto'
import { Home } from '@/pages/Home'
import { Stack } from '@/pages/Stack'
import { Trabajo } from '@/pages/Trabajo'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/trabajo" element={<Trabajo />} />
          <Route path="/trabajo/:slug" element={<CaseStudy />} />
          <Route path="/como-pienso" element={<ComoPienso />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}

export default App
