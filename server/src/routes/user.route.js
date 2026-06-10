import { Router } from "express";
import {
  handleGetAllUsers,
  handleGetUserByUsername,
  handleUserLogin,
  handleUserRegister,
  handleUserUpdate,
} from "../controllers/user.controller.js";
import {
  loginUserSchema,
  registerUserSchema,
  updateUserSchema,
} from "../validation/user.validation.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

export const userRouter = Router();

userRouter.post("/login", validate(loginUserSchema), handleUserLogin);
userRouter.post("/register", validate(registerUserSchema), handleUserRegister);
userRouter.patch(
  "/update/:userId",
  authenticateToken,
  validate(updateUserSchema),
  handleUserUpdate,
);
userRouter.get("/users", authenticateToken, handleGetAllUsers);
userRouter.get("/user", authenticateToken, handleGetUserByUsername);
