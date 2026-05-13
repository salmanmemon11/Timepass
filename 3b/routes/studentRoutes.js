const express = require("express");

const router = express.Router();

const {

  createStudent,
  getStudents,
  updateStudent,
  deleteStudent

} = require("../controllers/studentController");


// CREATE API
router.post("/students", createStudent);


// READ API
router.get("/students", getStudents);


// UPDATE API
router.put("/students/:id", updateStudent);


// DELETE API
router.delete("/students/:id", deleteStudent);


module.exports = router;