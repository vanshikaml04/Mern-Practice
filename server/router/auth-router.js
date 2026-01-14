const express = require("express");
const router = express.Router();
const auth_controllers = require("../controller/auth-controller");
const zodValidation = require("../zod/auth-validator");
const validate = require("../middleware/validationMiddleware");
const authMiddleware = require("../middleware/authMiddleware");


router.route("/using-home").get(auth_controllers.home);
router
  .route("/using-register")
  .get((req, res) => {
    res.send("this is register");
  })
  .post(validate(zodValidation.signupSchema), auth_controllers.register);

router
  .route("/using-login")
  .get((req, res) => {
    res.send("this is login");
  })
  .post(validate(zodValidation.loginSchema), auth_controllers.login);

//router.route("/postman-check").post(auth_controllers.postman);

router.get("/using-router", (req, res) => {
  res.send("using router");
});

router.route("/using-route").get((req, res) => {
  res.send("using route");
});

router.route("/user").get(authMiddleware, auth_controllers.user);

module.exports = router;
