import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.ts";
import { loggers } from "./middleware/logger.ts";
import dbConnect from "./config/db.ts";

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

app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("process.env.PORT", process.env.PORT);
});
