const Contact = require("../schema/contact");

const contactForm = async (req, res, next) => {
  try {
    const response = req.body;
    await Contact.create(response);
    return res.status(200).json({ message: "message send successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = contactForm;
