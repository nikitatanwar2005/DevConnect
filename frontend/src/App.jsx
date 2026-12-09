import { useEffect } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import About from './pages/About.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Contact from './pages/Contact.jsx'
import Education from './pages/Education.jsx'
import Experience from './pages/Experience.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Projects from './pages/Projects.jsx'
import Register from './pages/Register.jsx'
import Skills from './pages/Skills.jsx'
import { useAuth } from './context/AuthContext.jsx'
import { getApiErrorMessage } from './services/api.js'

function AdminRoute({ children }) {
  const { user, isLoading, error, refreshUser } = useAuth()

  if (isLoading) {
    return <div className="container page-shell"><p role="status">Verifying administrator access…</p></div>
  }

  if (error) {
    return (
      <div className="container page-shell">
        <div className="auth-card" role="alert">
          <p>{getApiErrorMessage(error, 'Could not verify administrator access.')}</p>
          <button type="button" className="button" onClick={() => void refreshUser()}>Try again</button>
          <Link className="text-link" to="/">Back to portfolio</Link>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return children
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function App() {
  const { pathname } = useLocation()
  const isAdminPage = pathname === '/admin'

  return (
    <>
      <ScrollToTop />
      {!isAdminPage && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdminPage && <Footer />}
    </>
  )
}

export default App
