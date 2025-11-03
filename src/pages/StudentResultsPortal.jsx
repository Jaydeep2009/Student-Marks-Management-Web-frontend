"use client"

import { useState } from "react"
import axios from "axios"
import "../styles/results.css"

export default function StudentResultsPortal() {
  const [prn, setPrn] = useState("")
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await axios.get(`http://localhost:5000/api/results/${prn}`)
      setResults(response.data)
    } catch (err) {
      setError(err.response?.data?.message || "Student not found")
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const getGradeColor = (grade) => {
    switch (grade) {
      case "A":
        return "#28a745"
      case "B":
        return "#17a2b8"
      case "C":
        return "#ffc107"
      case "D":
        return "#fd7e14"
      case "F":
        return "#dc3545"
      default:
        return "#6c757d"
    }
  }

  const getPerformanceLevel = (percentage) => {
    if (percentage >= 90) return "Excellent"
    if (percentage >= 80) return "Very Good"
    if (percentage >= 70) return "Good"
    if (percentage >= 60) return "Fair"
    return "Needs Improvement"
  }

  const getPerformanceColor = (percentage) => {
    if (percentage >= 90) return "#28a745"
    if (percentage >= 80) return "#17a2b8"
    if (percentage >= 70) return "#ffc107"
    if (percentage >= 60) return "#fd7e14"
    return "#dc3545"
  }

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="portal-header">
          <h1>Student Results Portal</h1>
          <p className="subtitle">Enter your PRN to view your results</p>
        </div>

        <form onSubmit={handleSearch}>
          <div className="form-group">
            <input
              type="text"
              value={prn}
              onChange={(e) => setPrn(e.target.value.toUpperCase())}
              placeholder="Enter your PRN (e.g., PRN123456)"
              required
            />
            <button type="submit" disabled={loading} className="search-btn">
              {loading ? "Searching..." : "View Results"}
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        {results && (
          <div className="results-display">
            <div className="student-info-card">
              <div className="student-header">
                <div>
                  <h2>{results.name}</h2>
                  <p className="prn-text">PRN: {results.prn}</p>
                </div>
              </div>
              <div className="student-details">
                <div className="detail-item">
                  <span className="detail-label">Course:</span>
                  <span className="detail-value">{results.course}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{results.email}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Age:</span>
                  <span className="detail-value">{results.age}</span>
                </div>
              </div>
            </div>

            <div className="performance-summary">
              <div className="performance-item">
                <h4>Overall Percentage</h4>
                <div className="percentage-display">
                  <div className="percentage-value" style={{ color: getPerformanceColor(results.overallPercentage) }}>
                    {results.overallPercentage}%
                  </div>
                  <div className="performance-level" style={{ color: getPerformanceColor(results.overallPercentage) }}>
                    {getPerformanceLevel(results.overallPercentage)}
                  </div>
                </div>
              </div>
              <div className="performance-item">
                <h4>Total Marks</h4>
                <div className="marks-display">
                  <span className="marks-earned">{results.totalMarks}</span>
                  <span className="marks-separator">/</span>
                  <span className="marks-total">{results.totalPossible}</span>
                </div>
              </div>
              <div className="performance-item">
                <h4>Subjects</h4>
                <div className="subjects-count">{results.subjects.length}</div>
              </div>
            </div>

            <div className="marks-section">
              <h3>Subject-wise Performance</h3>
              <div className="marks-table-wrapper">
                <table className="marks-table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Marks Obtained</th>
                      <th>Total Marks</th>
                      <th>Percentage</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.subjects.map((subject, idx) => {
                      const percentage = ((subject.marks / subject.total) * 100).toFixed(1)
                      return (
                        <tr key={idx}>
                          <td className="subject-name">{subject.subjectName}</td>
                          <td className="marks-obtained">{subject.marks}</td>
                          <td className="marks-total">{subject.total}</td>
                          <td className="percentage-cell">
                            <div className="percentage-bar">
                              <div
                                className="percentage-fill"
                                style={{
                                  width: `${percentage}%`,
                                  backgroundColor: getGradeColor(subject.grade),
                                }}
                              ></div>
                            </div>
                            <span>{percentage}%</span>
                          </td>
                          <td>
                            <span className="grade-badge" style={{ backgroundColor: getGradeColor(subject.grade) }}>
                              {subject.grade}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="statistics-section">
              <h3>Statistics</h3>
              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-label">Highest Percentage</span>
                  <span className="stat-value">
                    {Math.max(...results.subjects.map((s) => ((s.marks / s.total) * 100).toFixed(1)))}%
                  </span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Lowest Percentage</span>
                  <span className="stat-value">
                    {Math.min(...results.subjects.map((s) => ((s.marks / s.total) * 100).toFixed(1)))}%
                  </span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Average Percentage</span>
                  <span className="stat-value">
                    {(
                      results.subjects.reduce((sum, s) => sum + (s.marks / s.total) * 100, 0) / results.subjects.length
                    ).toFixed(1)}
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
