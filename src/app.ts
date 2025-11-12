import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.ts";
import authRoutes from "./routes/auth.routes.ts";
import { loggers } from "./middleware/logger.middleware.ts.ts";
import dbConnect from "./config/db.config.ts";
import { errorHandler } from "./middleware/errroHandler.middleware.ts";

dotenv.config();
dbConnect();

const app = express();
app.use(express.json());
app.use(loggers);

app.get("/", (req: Request<string>, res: Response<string>) => {
  res.send("Hello Working fine");
});

app.get(
  "/s/:slug",
  (
    req: Request<
      { slug: string },
      any,
      any,
      {
        page: string | undefined;
        pageSize: string | undefined;
        totalPages: string | undefined;
      }
    >,
    res: Response<string>
  ) => {
    console.log("Here is our params", req?.params?.slug);
    console.log("Here is our query", req?.query);
    res.send("Hello");
  }
);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(errorHandler); // should always be last

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("process.env.PORT", process.env.PORT);
});
