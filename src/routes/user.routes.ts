import { Router } from "express";
import { UserController } from "../controllers/user.controllers.ts";
import { validateRequest } from "../middleware/valSchema.middleware.ts";
import { createUserSchema } from "../schema/user.schema.ts";
import { asyncHandler } from "../utils/asyncHandler.utils.ts";

export const router = Router();
const userController = new UserController();

router.post(
  "/create-user",
  validateRequest(createUserSchema),
  asyncHandler(userController.createUser)
);
router.get("/all-user", userController.getAllUsers);

export default router;
