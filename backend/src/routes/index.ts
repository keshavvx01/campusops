import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";

console.log("✅ Main router loaded");

const router = Router();

router.get("/test", (_req, res) => {
  res.json({
    success: true,
    message: "Router works",
  });
});

router.use("/auth", authRoutes);

export default router;