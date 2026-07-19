import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";
import {
  createCourseController,
  getCoursesController,
  getCourseByIdController,
  updateCourseController,
  deleteCourseController,
} from "./courses.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createCourseController
);

export default router;

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createCourseController
);

router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getCoursesController
);

router.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getCourseByIdController
);

router.patch(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateCourseController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteCourseController
);  