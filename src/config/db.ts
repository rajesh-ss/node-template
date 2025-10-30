// const dbConnect = (): void => {
//   // Simulate database connection
//   console.log("Database connected!");
// };

// export default dbConnect;

import mongoose from "mongoose";

const dbConnect = async (): Promise<void> => {
  console.log(`Process.env.mongo_uri`, process.env.MONGO_URI);
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI!);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export default dbConnect;
