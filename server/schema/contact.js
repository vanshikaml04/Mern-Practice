const { Schema, model } = require("mongoose");

const contact = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
});

const Contact = new model("Contact", contact);
module.exports = Contact;
