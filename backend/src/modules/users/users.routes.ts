import { Router } from "express";
import {
  createUserController,
  getUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController
} from "./users.controller";import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createUserController
);

router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getUsersController
);

router.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getUserByIdController
);

router.patch(
   "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateUserController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteUserController
);

export default router;