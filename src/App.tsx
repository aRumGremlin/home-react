import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Home from './pages/Home'
import { checkAuth } from './services/authService'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const authenticated = await checkAuth()
        setIsAuthenticated(authenticated)
      } catch (error) {
        console.error('Auth verification error:', error)
        setIsAuthenticated(false)
      }
    }
    verifyAuth()
  }, [])

  if (isAuthenticated === null) {
    return <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>Loading...</div>
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/home" element={isAuthenticated ? <Home /> : <Navigate to="/login" />} />
        <Route path="/" element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
