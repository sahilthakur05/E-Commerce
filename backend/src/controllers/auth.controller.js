const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  const { fullName, email, password,role } = req.body;

  // user exist or not

  const userAllReadyExist = await userModel.findOne({
    email,
  });
  console.log(userAllReadyExist);
  if (userAllReadyExist) {
    return res.status(400).json({
      message: "user allready exist",
    });
  }

  const passwordHashed = await bcrypt.hash(password, 10);
  console.log("hashed password", passwordHashed);

  const userCreation = await userModel.create({
    fullName,
    email,
    password: passwordHashed,
    role
  });

  const token = jwt.sign(
    {
      id: userCreation.id,

    },
    process.env.JWT_SECERET_TOKEN,
    { expiresIn: "7d" }
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user register successfully",
    user: {
      id: userCreation.id,
      email: userCreation.email,
      fullname: userCreation.fullName,
    },
  });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });
  console.log("---", user);

  if (!user) {
    return res.status(404).json({
      message: "invalid email or password",
    });
  }
  const checkValidPassword = await bcrypt.compare(password, user.password);
  if (!checkValidPassword) {
    return res.status(404).json({
      message: "invalid email or password",
    });
  }

  const token = jwt.sign({ id: user.id}, process.env.JWT_SECERET_TOKEN, {
    expiresIn: "7d",
  });
  res.cookie("token", token);
  res.status(200).json({
    message: "user log in successfully",
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role:user.role
    },
  });
};

const logoutUser = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser
};
