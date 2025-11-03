"use client"

import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import "../styles/home.css"

export default function HomePage() {
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  useEffect(() => {
    if (token) {
      navigate("/faculty-dashboard")
    }
  }, [token, navigate])

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-brand">Student Management System</h1>
          <div className="navbar-links">
            <button onClick={() => navigate("/login")} className="nav-btn login-btn">
              Faculty Login
            </button>
            <button onClick={() => navigate("/signup")} className="nav-btn signup-btn">
              Faculty Sign Up
            </button>
            <button onClick={() => navigate("/student-results")} className="nav-btn results-btn">
              View Results
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Manage Your Students Effectively</h1>
          <p className="hero-subtitle">
            A comprehensive platform for faculty to manage students, track marks, and analyze performance
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate("/login")} className="btn btn-primary">
              Get Started
            </button>
            <button onClick={() => navigate("/student-results")} className="btn btn-secondary">
              View Results
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Student Management</h3>
            <p>Add, update, and manage student information efficiently with a user-friendly interface.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Marks Tracking</h3>
            <p>Add and track marks for multiple subjects with automatic grade calculation.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Performance Analysis</h3>
            <p>View detailed performance analytics and statistics for students and courses.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure Portal</h3>
            <p>Students can securely view their results using their PRN number.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search & Filter</h3>
            <p>Search and filter students by name, course, or PRN for quick access.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast & Reliable</h3>
            <p>Fast API responses and reliable data storage for all your needs.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Sign Up</h3>
            <p>Faculty members can sign up with their credentials</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Add Students</h3>
            <p>Add student details including name, email, and course information</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Add Marks</h3>
            <p>Upload marks for students across multiple subjects</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Share Results</h3>
            <p>Students can view their results using their PRN</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2025 Student Management System. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
