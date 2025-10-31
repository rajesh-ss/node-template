import { Router } from "express";
import { UserController } from "../controllers/user.controllers.ts";

export const router = Router();
const userController = new UserController();

router.post("/create-user", userController.createUser);
router.get("/all-user", userController.getAllUsers);

export default router;
