const User = require("../schema/user");
const bcrypt = require("bcryptjs");

// *-------------------------------

const home = async (req, res, next) => {
  try {
    res.status(200).send("using home");
  } catch (err) {
    //res.status(500).send("error");
    next(err);
  }
};

const postman = async (req, res, next) => {
  try {
    res.send({ message: req.body });
  } catch (err) {
    //res.send({ message: err });
    next(err);
  }
};
/*
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "already registered" });
    }

    const newUser = await User.create({ username, email, phone, password });
    res.status(201).json({ newUser });
  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
};
*/

/*  *------------------------------- with bcrypt password hashing
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "already registered" });
    }

    /* hash the password -- the simple way 

    const salt = 10;
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      username,
      email,
      phone,
      password: hashedPassword,
    });
    
    // hash the password -- the better way using mongoose pre save hook
    const newUser = await User.create({
      username,
      email,
      phone,
      password,
    });
    
    res.status(201).json({ newUser });
  } catch (err) {
    res.status(400).send("error");
  }
};

*/

// *------------------------------- json web tokens for authentication

const register = async (req, res, next) => {
  try {
    const { username, email, phone, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "already registered" });
    }
    const newUser = await User.create({ username, email, phone, password });
    res.status(201).json({
      message: newUser,
      token: await newUser.generateToken(),
      userId: newUser._id.toString(),
    });
  } catch (error) {
    console.log(error);
    //res.status(500).json({ message: error.message });
    next(error);
  }
};

// *------------------------------- this is completed registration ----------*//

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const userEmail = await User.findOne({ email });
    if (!userEmail) {
      console.log("User not found with this email");
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const userPassword = await bcrypt.compare(password, userEmail.password);
    if (userPassword) {
      res.status(200).json({
        message: "Login done",
        token: await userEmail.generateToken(),
        userId: userEmail._id.toString(),
      });
    } else {
      res.status(400).json({ message: "password is incorrect" });
    }
  } catch (err) {
    const status = 422;
    const message = "error in login";
    const extraDetails = err.issues[0].message;
    const error = {
      status,
      message,
      extraDetails,
    };
    next(error);
  }
};

const user = async (req, res, next) => {
  try {
    const userData = req.user;
    console.log(userData);
    return res.status(200).json({ userData });
  } catch (error) {
    next(error);
  }
};

module.exports = { home, register, login, user };
