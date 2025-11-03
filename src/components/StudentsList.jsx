"use client"

export default function StudentsList({ students, loading, onDelete }) {
  if (loading) {
    return <div className="loading">Loading students...</div>
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students added yet. Add a new student to get started.</p>
      </div>
    )
  }

  return (
    <div className="students-list">
      <h2>All Students</h2>
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>PRN</th>
            <th>Subjects</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>{student.prn}</td>
              <td>{student.subjects.length}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => {
                    if (window.confirm("Are you sure?")) {
                      onDelete(student._id)
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
