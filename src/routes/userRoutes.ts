import { Router } from "express";
import { createDummy } from "../controllers/userController.ts";

export const router = Router();

router.post("/createDummy", createDummy);
// router.post("/ss", createUser);

export default router;
