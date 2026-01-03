let students = [];
let id = 1;

// Get all students
function getStudents() {
  return students;
}

// Add new student
function addStudent(data) {
  const student = {
    id: id++,
    name: data.name,
    department: data.department,
    year: data.year
  };

  students.push(student);
  return student;
}

// Update student
function updateStudent(studentId, data) {
  students = students.map(student =>
    student.id === studentId ? { ...student, ...data } : student
  );
}

// Delete student
function deleteStudent(studentId) {
  students = students.filter(student => student.id !== studentId);
}

// Dashboard count
function getDashboardData() {
  return {
    totalStudents: students.length
  };
}

// Export functions
module.exports = {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getDashboardData
};