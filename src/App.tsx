import { AnimatePresence } from 'framer-motion'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Coursework } from './pages/Coursework'
import { Experience } from './pages/Experience'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { Recommendations } from './pages/Recommendations'
import { Research } from './pages/Research'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/research" element={<Research />} />
        <Route path="/coursework" element={<Coursework />} />
        <Route path="/about" element={<About />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AnimatedRoutes />
    </HashRouter>
  )
}
