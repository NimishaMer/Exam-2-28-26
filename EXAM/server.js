const express = require("express");
const connectDB = require("./config/db");

const app = express();
const PORT = 9009;

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const studentRoutes = require("./routes/studentRoutes");
app.use("/", studentRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});