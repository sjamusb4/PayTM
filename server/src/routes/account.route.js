import { Router } from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import {
  handleGetBalance,
  handleTransferFunds,
} from "../controllers/account.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { accountSchema } from "../validation/account.validation.js";

export const accountRouter = Router();

accountRouter.get("/balance", authenticateToken, handleGetBalance);
accountRouter.post(
  "/transfer",
  validate(accountSchema),
  authenticateToken,
  handleTransferFunds,
);
