const jwt = require("jsonwebtoken");
const User = require("../schema/user");
const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized http. token not provided" });
  }
  //const bearToken = token.split(" ")[1];
  const bearToken = token.replace("Bearer", "").trim();
  console.log("token from auth middleware", bearToken);
  try {
    const isVerified = jwt.verify(bearToken, process.env.JWT_SECRET_KEY);
    console.log(isVerified);
    const userData = await User.findOne({ email: isVerified.email }).select({
      password: 0,
    });
    console.log(userData);
    req.user = userData;
    //req.token = bearToken;
    req.token = token;
    req.userId = userData._id;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
