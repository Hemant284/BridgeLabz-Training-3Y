import { useState } from "react";
import StudentDetails from "./components/StudentDetails";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { addStudent, deleteStudent, getStudents, updateStudent } from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [screen, setScreen] = useState("list");
  const [formMode, setFormMode] = useState("add");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleLoadStudents() {
    setLoading(true);
    setError("");
    try {
      const records = await getStudents();
      setStudents(records);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setSelectedStudent(null);
    setFormMode("add");
    setError("");
    setScreen("form");
  }

  function openEditForm(student) {
    setSelectedStudent(student);
    setFormMode("edit");
    setError("");
    setScreen("form");
  }

  async function handleSaveStudent(studentData) {
    setSaving(true);
    setError("");
    try {
      if (formMode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, { ...studentData, id: selectedStudent.id });
        window.alert("Student updated successfully. Click “Load Students” to refresh the list.");
      } else {
        await addStudent(studentData);
        window.alert("Student added successfully. Click “Load Students” to refresh the list.");
      }
      setScreen("list");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteStudent(student) {
    const shouldDelete = window.confirm(`Delete the result for ${student.name}?`);
    if (!shouldDelete) return;
    setLoading(true);
    setError("");
    try {
      await deleteStudent(student.id);
      window.alert("Student deleted successfully. Click “Load Students” to refresh the list.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function showDetails(student) {
    setSelectedStudent(student);
    setError("");
    setScreen("details");
  }

  function cancelForm() {
    setError("");
    setScreen("list");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <p className="eyebrow">Student Records</p>
          <h1>Result Management System</h1>
          <p>Manage student sections, marks, and grades in one place.</p>
        </div>
      </header>
      <main className="main-content">
        {screen === "list" && (
          <StudentList
            students={students}
            loading={loading}
            error={error}
            onLoad={handleLoadStudents}
            onAdd={openAddForm}
            onEdit={openEditForm}
            onDelete={handleDeleteStudent}
            onView={showDetails}
          />
        )}
        {screen === "form" && (
          <StudentForm
            key={`${formMode}-${selectedStudent?.id ?? "new"}`}
            student={selectedStudent}
            mode={formMode}
            onSubmit={handleSaveStudent}
            onCancel={cancelForm}
            saving={saving}
            error={error}
          />
        )}
        {screen === "details" && selectedStudent && (
          <StudentDetails student={selectedStudent} onBack={() => setScreen("list")} onEdit={openEditForm} />
        )}
      </main>
      <footer className="app-footer">Student Result Management · React + JSON Server</footer>
    </div>
  );
}

export default App;
