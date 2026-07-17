import { Router } from "express";
import {
  loginController,
  profileController,
} from "./auth.controller";

import { authenticate } from "./auth.middleware";

const router = Router();

router.post("/login", loginController);

router.get(
  "/profile",
  authenticate,
  profileController
);

export default router;