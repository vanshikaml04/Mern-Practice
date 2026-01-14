const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
  },
  phone: {
    type: String,
    require: true,
  },
  password: {
    type: String,
    require: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

// generate token for user using jwt
userSchema.methods.generateToken = async function () {
  try {
    return jwt.sign(
      {
        userId: this._id.toString(),
        email: this.email,
        isAdmin: this.isAdmin,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "30d" }
    );
  } catch (error) {
    console.log("error in generating token", error.message);
    //res.status(500).send(error.message);
    next(error);
  }
};

// secure password storage using bcrypt --> this pre save will be called before saving any user document hence act like a middleware
userSchema.pre("save", async function () {
  const user = this;
  if (!user.isModified("password")) {
    next();
  } // if password is not modified then no need to hash again

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt);
    user.password = hashedPassword;
  } catch (error) {
    next(error);
  }
});

// define the model or the collection name , pass the schema that is to be used inside it
const User = new mongoose.model("User", userSchema);

module.exports = User;
