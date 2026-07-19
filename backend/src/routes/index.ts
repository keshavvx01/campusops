import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/users/users.routes";
import departmentRoutes from "../modules/departments/departments.routes";

const router = Router();

router.get("/test", (_req, res) => {
  res.json({
    success: true,
    message: "Router works",
  });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/departments", departmentRoutes);

export default router;