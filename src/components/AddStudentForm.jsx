"use client"

import { useState } from "react"
import axios from "axios"

export default function AddStudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    prn: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const token = localStorage.getItem("token")
      await axios.post("http://localhost:5000/api/students", formData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      setFormData({ name: "", email: "", age: "", course: "", prn: "" })
      onStudentAdded()
    } catch (err) {
      setError(err.response?.data?.message || "Error adding student")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Add New Student</h2>
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Student name"
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Student email"
        />
      </div>

      <div className="form-group">
        <label>Age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          placeholder="Student age"
        />
      </div>

      <div className="form-group">
        <label>Course</label>
        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={handleChange}
          required
          placeholder="Course name (e.g., B.Tech)"
        />
      </div>

      <div className="form-group">
        <label>PRN</label>
        <input
          type="text"
          name="prn"
          value={formData.prn}
          onChange={handleChange}
          required
          placeholder="Unique PRN (e.g., PRN123456)"
        />
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Adding..." : "Add Student"}
      </button>
    </form>
  )
}
