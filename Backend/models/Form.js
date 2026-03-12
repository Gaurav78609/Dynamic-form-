const mongoose = require("mongoose");

const FieldSchema = new mongoose.Schema({
  label: String,
  type: String,
  options: [String]
});

const FormSchema = new mongoose.Schema({
  title: String,
  fields: [FieldSchema]
});

module.exports = mongoose.model("Form", FormSchema);