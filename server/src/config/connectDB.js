import "dotenv/config";
import mongoose from "mongoose";
import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]); // Use Google's public DNS servers for better reliability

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
