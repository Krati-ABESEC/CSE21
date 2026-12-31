const express = require("express");
const mongoose = require("mongoose");

const app = express();

// read html form data
app.use(express.urlencoded({ extended: true }));
// connect to mongodb
mongoose
  .connect("mongodb://127.0.0.1:27017/StudentDB")
  .then(() => console.log("mongoDb connected to the server"))
  .catch((err) =>
    console.log("An error in connecting the MongoDB has occurred", err),
  );

// create student Schema
const studentSchema = new mongoose.Schema({
  email: String,
  password: String,
});

// create student model
const Student = mongoose.model("Student", studentSchema);

// display html form
const path = require("path"); // it bydefault looks for public folder

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// store student data in mongodb
app.post("/addstudent", async (req, res) => {
  const student = new Student({
    email: req.body.email,
    password: req.body.password,
  });
  await student.save();
  res.send("Student data added successfully!");
});

app.listen(3000, () => {
  console.log("the page is serving at 3000 port");
});
