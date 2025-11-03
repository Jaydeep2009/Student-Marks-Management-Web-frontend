"use client"

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useState, useEffect } from "react"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import FacultyDashboard from "./pages/FacultyDashboard"
import StudentResultsPortal from "./pages/StudentResultsPortal"
import HomePage from "./pages/HomePage"
import "./App.css"

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token")
  const user = localStorage.getItem("user")

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  return children
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsAuthenticated(!!token)
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/faculty-dashboard"
          element={
            <ProtectedRoute>
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/student-results" element={<StudentResultsPortal />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
