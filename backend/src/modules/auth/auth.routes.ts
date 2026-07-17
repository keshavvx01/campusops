import { Router } from "express";
import {
  loginController,
  profileController,
} from "./auth.controller";
import { authenticate } from "./auth.middleware";
import { authorize } from "./rbac.middleware";

const router = Router();

router.post("/login", loginController);

router.get(
  "/profile",
  authenticate,
  authorize("SUPER_ADMIN"),
  profileController
);

export default router; 