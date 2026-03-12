const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const formRoutes = require("./routes/formRoutes");

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/formbuilder")
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});


// Routes
app.use("/api", formRoutes);


// Test Route
app.get("/", (req, res) => {
  res.send("Form Builder Backend Running");
});


// Server Start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});