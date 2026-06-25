const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const student = {
    id: Date.now(),
    name: req.body.name,
    usn: req.body.usn
  };

  students.push(student);

  res.json({
    message: "Student Added"
  });
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  students = students.filter(
    student => student.id !== id
  );

  res.json({
    message: "Student Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});