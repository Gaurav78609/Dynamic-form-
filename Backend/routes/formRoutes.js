
const express = require("express");
const router = express.Router();

const Form = require("../models/Form");
const Response = require("../models/Response");


// CREATE FORM
router.post("/create-form", async (req, res) => {
  try {
    const form = new Form(req.body);
    await form.save();
    res.json(form);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET ALL FORMS
router.get("/forms", async (req, res) => {
  try {
    const forms = await Form.find();
    res.json(forms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// UPDATE FORM (EDIT)
router.put("/forms/:id", async (req, res) => {
  try {

    const updatedForm = await Form.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedForm);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE FORM
router.delete("/forms/:id", async (req, res) => {
  try {

    // delete form
    await Form.findByIdAndDelete(req.params.id);

    // delete responses related to this form
    await Response.deleteMany({ formId: req.params.id });

    res.json({ message: "Form deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// SUBMIT FORM RESPONSE
router.post("/submit-response", async (req, res) => {
  try {

    const response = new Response(req.body);
    await response.save();

    res.json(response);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET ALL RESPONSES
router.get("/responses", async (req, res) => {
  try {

    const responses = await Response.find();
    res.json(responses);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router; 