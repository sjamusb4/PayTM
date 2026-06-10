import User from "../model/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Account from "../model/account.model.js";

export const handleUserLogin = async (req, res) => {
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

export const handleUserRegister = async (req, res) => {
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

    // Create an account for the new user
    await Account.create({
      userId: newUser._id,
      balance: Math.floor(1 + Math.random() * 10000), // Assign a random initial balance between 1 and 10000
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

export const handleUserUpdate = async (req, res) => {
  const { userId } = req.params;
  const { firstname, lastname, username, password } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User Not Found!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { firstname, lastname, username, password: hashedPassword },
      { returnDocument: "after" }, // Return the updated document
    );

    res.status(200).json({
      message: "User updated successfully",
      userId: updatedUser._id,
    });
  } catch (error) {
    console.error("Error while updating user:", error);
    res
      .status(500)
      .json({ message: "Error updating user", error: error.message });
  }
};

export const handleGetAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    console.error("Error while fetching users:", error);
    res
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};

export const handleGetUserByUsername = async (req, res) => {
  const filter = req.query.filter || "";

  try {
    const users = await User.find({
      $or: [
        { username: { $regex: filter, $options: "i" } },
        { firstname: { $regex: filter, $options: "i" } },
        { lastname: { $regex: filter, $options: "i" } },
      ],
    }).select("-password");

    // $or is used to run multiple conditions => either one of them should match
    // regex is used for pattern matching => filter can be a part of the username, firstname or lastname

    res.status(200).json({
      users: users.map((user) => ({
        userId: user._id,
        username: user.username,
        firstname: user.firstname,
        lastname: user.lastname,
      })),
    });
  } catch (error) {
    console.error("Error while fetching users:", error);
    res
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};
