const Service = require("../schema/services")

const serviceForm = async (req, res, next) => {
  try {
    const response = await Service.find();
    if (!response) {
      return res.status(400).json({ msg: "No service found" });
    }
    return res.status(200).json({ message: response });
  } catch (err) {
    next(err);
  }
};

module.exports = serviceForm;
