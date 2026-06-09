import User from "../model/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const handleLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({
      username,
    }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "User Not Found!",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(403).json({
        message: "Incorrect Password!",
      });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "5h" },
    );

    res.status(200).json({
      userId: user._id,
      username: user.username,
      token,
    });
  } catch (error) {
    console.error("Error while Login:", error);
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
};

export const handleRegister = async (req, res) => {
  const { firstname, lastname, username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (user) {
      return res.status(400).json({
        message: "User is already registered!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      firstname,
      lastname,
      username,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      userId: newUser._id,
      username: newUser.username,
    });
  } catch (error) {
    console.error("Error while registering user:", error);
    res
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
};
