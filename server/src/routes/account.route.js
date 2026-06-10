import { Router } from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import {
  handleGetBalance,
  handleTransferFunds,
} from "../controllers/account.controller.js";

export const accountRouter = Router();

accountRouter.get("/balance", authenticateToken, handleGetBalance);
accountRouter.post("/transfer", authenticateToken, handleTransferFunds);
