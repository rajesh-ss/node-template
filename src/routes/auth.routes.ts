import { Router } from "express";
import { AuthController } from "../controllers/auth.controllers.ts";
import { validateRequest } from "../middleware/valSchema.middleware.ts";
import { authLoginSchema } from "../schema/auth.schema.ts";
import { asyncHandler } from "../utils/asyncHandler.utils.ts";

const router = Router();
const authController = new AuthController();

router.post(
  "/login",
  validateRequest(authLoginSchema),
  asyncHandler(authController.login)
);
router.post("/refresh", (req, res) => authController.refreshToken(req, res));

export default router;
