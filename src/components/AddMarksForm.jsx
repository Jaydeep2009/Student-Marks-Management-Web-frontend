"use client"

import { useState } from "react"
import axios from "axios"

export default function AddMarksForm({ students, onMarksAdded }) {
  const [selectedStudent, setSelectedStudent] = useState("")
  const [formData, setFormData] = useState({
    subjectName: "",
    marks: "",
    total: 100,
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

    if (!selectedStudent) {
      setError("Please select a student")
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem("token")
      await axios.post(`http://localhost:5000/api/marks/${selectedStudent}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      setFormData({ subjectName: "", marks: "", total: 100 })
      setSelectedStudent("")
      onMarksAdded()
    } catch (err) {
      setError(err.response?.data?.message || "Error adding marks")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Add Marks</h2>
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Select Student</label>
        <select value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)} required>
          <option value="">-- Select a student --</option>
          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.name} ({student.prn})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Subject Name</label>
        <input
          type="text"
          name="subjectName"
          value={formData.subjectName}
          onChange={handleChange}
          required
          placeholder="e.g., Mathematics"
        />
      </div>

      <div className="form-group">
        <label>Marks Obtained</label>
        <input
          type="number"
          name="marks"
          value={formData.marks}
          onChange={handleChange}
          required
          placeholder="Enter marks"
        />
      </div>

      <div className="form-group">
        <label>Total Marks</label>
        <input type="number" name="total" value={formData.total} onChange={handleChange} required />
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Adding..." : "Add Marks"}
      </button>
    </form>
  )
}
