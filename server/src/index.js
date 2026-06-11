import "dotenv/config";
import cors from "cors";
import express from "express";
import connectDB from "./config/connectDB.js";
import { userRouter } from "./routes/user.route.js";
import { accountRouter } from "./routes/account.route.js";

const app = express();
const PORT = process.env.PORT || 3001;

connectDB();

// middlewares
app.use(cors());
app.use(express.json());

//routes
app.use("/api/user", userRouter);
app.use("/api/account", accountRouter);
app.get("/", (req, res) => {
  res.status(200).json({
    message: "All OK",
  });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
