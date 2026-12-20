import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './ui/Footer'
import { Home } from './ui/Home'
import { Nav } from './ui/Nav'
import { OpenSourcePage, TalksPage, WorkPage, WritingPage } from './ui/Pages'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/opensource" element={<OpenSourcePage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/talks" element={<TalksPage />} />
          <Route path="/experience" element={<Navigate to="/work" replace />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          <Route path="/blogs" element={<Navigate to="/writing" replace />} />
          <Route path="/journey" element={<Navigate to="/#journey" replace />} />
          <Route path="/community" element={<Navigate to="/work#community" replace />} />
          <Route path="/exploring" element={<Navigate to="/work#exploring" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
