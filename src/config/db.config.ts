import mongoose from "mongoose";
import { envVar } from "./env.config.ts";

const dbConnect = async (): Promise<void> => {
  console.log(`envVar.mongo_uri`, envVar.MONGO_URI);
  try {
    const conn = await mongoose.connect(envVar.MONGO_URI!);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export default dbConnect;
