import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import userRoutes from "./routes/user.routes.ts";
import authRoutes from "./routes/auth.routes.ts";
import { loggers } from "./middleware/logger.middleware.ts.ts";
import dbConnect from "./config/db.config.ts";
import { errorHandler } from "./middleware/errroHandler.middleware.ts";
import { AuthMiddleware } from "./middleware/auth.middleware.ts";
import { jwtUtil } from "./utils/jwt.instance.utils.ts";
import { envVar } from "./config/env.config.ts";

const app = express();
app.use(cookieParser()); // parse cookies into req.cookies
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000", // change if your frontend port differs
    credentials: true,
  })
);

app.use(loggers);
await jwtUtil.init();

dbConnect();

app.get("/", (req: Request<string>, res: Response<string>) => {
  res.send("Hello Working fine");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", AuthMiddleware.authenticate, userRoutes);

app.use(errorHandler); // should always be last

const PORT = envVar.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
