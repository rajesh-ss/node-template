import { Router } from "express";
import { UserController } from "../controllers/user.controllers.ts";
import { validateRequest } from "../middleware/valSchema.middleware.ts";
import { createUserSchema } from "../schema/user.schema.ts";
// import { RoleNames } from "../constants/role.ts";

export const router = Router();
const userController = new UserController();

router.post(
  "/create-user",
  validateRequest(createUserSchema),
  userController.createUser
);
router.get("/all-user", userController.getAllUsers);

// router.get("/a", () => {
//   console.log(RoleNames);
// });

export default router;
