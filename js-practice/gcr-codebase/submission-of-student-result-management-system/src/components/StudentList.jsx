function StudentList({ students, loading, error, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <section className="panel" aria-labelledby="student-list-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Class records</p>
          <h2 id="student-list-heading">Students</h2>
        </div>
        <div className="button-row">
          <button type="button" className="button button-secondary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading..." : "Load Students"}
          </button>
          <button type="button" className="button" onClick={onAdd}>Add Student</button>
        </div>
      </div>

      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {students.length === 0 ? (
        <p className="empty-state">No student records loaded. Select “Load Students” to fetch them from JSON Server.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td><span className="grade-badge">{student.grade}</span></td>
                  <td>
                    <div className="button-row row-actions">
                      <button type="button" className="button button-small button-secondary" onClick={() => onView(student)}>View</button>
                      <button type="button" className="button button-small button-secondary" onClick={() => onEdit(student)}>Edit</button>
                      <button type="button" className="button button-small button-danger" onClick={() => onDelete(student)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="helper-text">After saving or deleting a record, load the list again to see the latest server data.</p>
    </section>
  );
}

export default StudentList;
