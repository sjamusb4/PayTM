import { Router } from "express";
import { handleLogin, handleRegister } from "../controllers/user.controller.js";
import { loginSchema, registerSchema } from "../validation/user.validation.js";
import { validate } from "../middlewares/validate.middleware.js";

export const userRouter = Router();

userRouter.post("/login", validate(loginSchema), handleLogin);
userRouter.post("/register", validate(registerSchema), handleRegister);
// userRouter.patch("/update");
