// 1️⃣ Express import
const express = require("express");
const cors = require("cors");

// 2️⃣ Service import
const studentService = require("./service");

// 3️⃣ App create (MOST IMPORTANT)
const app = express();

// 4️⃣ Middleware
app.use(cors());
app.use(express.json());

// 5️⃣ Test route
app.get("/", (req, res) => {
  res.send("Server is working");
});

// 6️⃣ YOUR ROUTES (neenga kudutha code)

// Get all students
app.get("/students", (req, res) => {
  res.json(studentService.getStudents());
});

// Add student
app.post("/students", (req, res) => {
  const student = studentService.addStudent(req.body);
  res.json({ message: "Student added", student });
});

// Update student
app.put("/students/:id", (req, res) => {
  studentService.updateStudent(parseInt(req.params.id), req.body);
  res.json({ message: "Student updated" });
});

// Delete student
app.delete("/students/:id", (req, res) => {
  studentService.deleteStudent(parseInt(req.params.id));
  res.json({ message: "Student deleted" });
});

// Dashboard
app.get("/dashboard", (req, res) => {
  res.json(studentService.getDashboardData());
});

// 7️⃣ Server start
app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
