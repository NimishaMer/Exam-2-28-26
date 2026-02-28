const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    id: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    Email: { type: String, required: true },
    phone: { type: String }
});

module.exports = mongoose.model("Student", studentSchema);