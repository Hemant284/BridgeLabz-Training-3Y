function StudentDetails({ student, onBack, onEdit }) {
  return (
    <section className="panel details-panel" aria-labelledby="student-details-heading">
      <p className="eyebrow">Result details</p>
      <h2 id="student-details-heading">{student.name}</h2>
      <dl className="details-list">
        <div><dt>Section</dt><dd>{student.section}</dd></div>
        <div><dt>Marks</dt><dd>{student.marks} / 100</dd></div>
        <div><dt>Grade</dt><dd><span className="grade-badge">{student.grade}</span></dd></div>
        <div><dt>Student ID</dt><dd>{student.id}</dd></div>
      </dl>
      <div className="button-row">
        <button type="button" className="button button-secondary" onClick={onBack}>Back to Students</button>
        <button type="button" className="button" onClick={() => onEdit(student)}>Edit Student</button>
      </div>
    </section>
  );
}

export default StudentDetails;
