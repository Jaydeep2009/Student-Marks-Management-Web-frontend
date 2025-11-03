"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import StudentsList from "../components/StudentsList"
import AddStudentForm from "../components/AddStudentForm"
import AddMarksForm from "../components/AddMarksForm"
import "../styles/dashboard.css"

export default function FacultyDashboard() {
  const [students, setStudents] = useState([])
  const [activeTab, setActiveTab] = useState("view")
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({ totalStudents: 0, totalCourses: 0, courses: [] })
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCourse, setFilterCourse] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token) {
      navigate("/login")
      return
    }

    setUser(JSON.parse(userData))
    fetchStudents(token)
    fetchStats(token)
  }, [navigate])

  const fetchStudents = async (token, search = "", course = "") => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append("search", search)
      if (course) params.append("course", course)

      const response = await axios.get(`http://localhost:5000/api/students?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setStudents(response.data)
    } catch (error) {
      console.error("Error fetching students:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async (token) => {
    try {
      const response = await axios.get("http://localhost:5000/api/students/stats/overview", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setStats(response.data)
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  const handleStudentAdded = () => {
    const token = localStorage.getItem("token")
    fetchStudents(token, searchTerm, filterCourse)
    fetchStats(token)
    setActiveTab("view")
  }

  const handleMarksAdded = () => {
    const token = localStorage.getItem("token")
    fetchStudents(token, searchTerm, filterCourse)
  }

  const handleDeleteStudent = async (id) => {
    const token = localStorage.getItem("token")
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      fetchStudents(token, searchTerm, filterCourse)
      fetchStats(token)
    } catch (error) {
      console.error("Error deleting student:", error)
    }
  }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    const token = localStorage.getItem("token")
    fetchStudents(token, value, filterCourse)
  }

  const handleCourseFilter = (e) => {
    const value = e.target.value
    setFilterCourse(value)
    const token = localStorage.getItem("token")
    fetchStudents(token, searchTerm, value)
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Faculty Dashboard</h1>
          {user && <p className="welcome-text">Welcome, {user.username}</p>}
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      {activeTab === "view" && (
        <div className="stats-section">
          <div className="stat-card">
            <h3>{stats.totalStudents}</h3>
            <p>Total Students</p>
          </div>
          <div className="stat-card">
            <h3>{stats.totalCourses}</h3>
            <p>Total Courses</p>
          </div>
        </div>
      )}

      <div className="tabs">
        <button className={`tab-btn ${activeTab === "view" ? "active" : ""}`} onClick={() => setActiveTab("view")}>
          View Students
        </button>
        <button className={`tab-btn ${activeTab === "add" ? "active" : ""}`} onClick={() => setActiveTab("add")}>
          Add Student
        </button>
        <button className={`tab-btn ${activeTab === "marks" ? "active" : ""}`} onClick={() => setActiveTab("marks")}>
          Add Marks
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "view" && (
          <>
            <div className="search-filter-bar">
              <input
                type="text"
                placeholder="Search by name, PRN, or email..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
              <select value={filterCourse} onChange={handleCourseFilter} className="filter-select">
                <option value="">All Courses</option>
                {stats.courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>
            <StudentsList students={students} loading={loading} onDelete={handleDeleteStudent} />
          </>
        )}
        {activeTab === "add" && <AddStudentForm onStudentAdded={handleStudentAdded} />}
        {activeTab === "marks" && <AddMarksForm students={students} onMarksAdded={handleMarksAdded} />}
      </div>
    </div>
  )
}
