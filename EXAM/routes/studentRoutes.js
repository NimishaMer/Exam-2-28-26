const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.get("/", studentController.getStudents);
router.post("/add-student", studentController.addStudent);
router.get("/edit-student/:id", studentController.editStudentPage);
router.post("/update-student", studentController.updateStudent);
router.get("/delete-student/:id", studentController.deleteStudent);

module.exports = router;    