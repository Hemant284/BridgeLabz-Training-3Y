const STUDENTS_URL = "http://localhost:3001/students";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Student request failed (${response.status}). Is JSON Server running on port 3001?`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export function getStudents() {
  return request(STUDENTS_URL);
}

export function addStudent(student) {
  return request(STUDENTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function updateStudent(id, student) {
  return request(`${STUDENTS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
}

export function deleteStudent(id) {
  return request(`${STUDENTS_URL}/${id}`, { method: "DELETE" });
}
