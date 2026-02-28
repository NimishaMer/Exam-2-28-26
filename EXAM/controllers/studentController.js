const Student = require("../models/Student");

exports.getStudents = async (req, res) => {
    const students = await Student.find();
    res.render("index", { student: students });
};

exports.addStudent = async (req, res) => {
    await Student.create(req.body);
    res.redirect("/");
};

exports.editStudentPage = async (req, res) => {
    const record = await Student.findOne({ id: req.params.id });
    res.render("edit-student", { student: record });
};

exports.updateStudent = async (req, res) => {
    await Student.findOneAndUpdate({ id: req.query.studentID }, req.body);
    res.redirect("/");
};

exports.deleteStudent = async (req, res) => {
    await Student.findOneAndDelete({ id: req.params.id });
    res.redirect("/");
};
