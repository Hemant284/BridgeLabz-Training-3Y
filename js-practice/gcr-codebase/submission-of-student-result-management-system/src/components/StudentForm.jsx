import { useState } from "react";

function StudentForm({ student, mode, onSubmit, onCancel, saving, error }) {
  const [formData, setFormData] = useState({
    name: student?.name || "",
    section: student?.section || "",
    marks: student?.marks ?? "",
    grade: student?.grade || ""
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: formData.name.trim(),
      section: formData.section.trim(),
      marks: Number(formData.marks),
      grade: formData.grade.trim().toUpperCase()
    });
  }

  return (
    <section className="panel form-panel" aria-labelledby="student-form-heading">
      <p className="eyebrow">{mode === "edit" ? "Update record" : "New record"}</p>
      <h2 id="student-form-heading">{mode === "edit" ? "Edit Student" : "Add Student"}</h2>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <form className="student-form" onSubmit={handleSubmit}>
        <label htmlFor="student-name">Name</label>
        <input id="student-name" name="name" value={formData.name} onChange={handleChange} maxLength="80" required />

        <label htmlFor="student-section">Section</label>
        <input id="student-section" name="section" value={formData.section} onChange={handleChange} maxLength="20" required />

        <label htmlFor="student-marks">Marks</label>
        <input id="student-marks" name="marks" type="number" min="0" max="100" step="1" value={formData.marks} onChange={handleChange} required />

        <label htmlFor="student-grade">Grade</label>
        <select id="student-grade" name="grade" value={formData.grade} onChange={handleChange} required>
          <option value="" disabled>Select a grade</option>
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
          <option value="F">F</option>
        </select>

        <div className="button-row form-actions">
          <button type="submit" className="button" disabled={saving}>{saving ? "Saving..." : mode === "edit" ? "Save Changes" : "Add Student"}</button>
          <button type="button" className="button button-secondary" onClick={onCancel} disabled={saving}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
