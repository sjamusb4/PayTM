import "dotenv/config";
import mongoose from "mongoose";

export default async function connectDB() {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URI);
    console.log(
      `MongoDB Connected : ${connect.connection.host}, ${connect.connection.name}`,
    );
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
