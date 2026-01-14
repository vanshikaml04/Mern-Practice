const express = require("express");
const router = express.Router();
const contactForm = require("../controller/contact-controller");
const contactValidate = require("../middleware/contactMiddleware");
const zodValidation = require("../zod/auth-validator");

router
  .route("/using-contact")
  .post(contactValidate(zodValidation.contactSchema), contactForm);
module.exports = router;
