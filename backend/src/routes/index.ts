import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/users/users.routes";
import departmentRoutes from "../modules/departments/departments.routes";
import courseRoutes from "../modules/courses/courses.routes";
import subjectRoutes from "../modules/subjects/subjects.routes";
import facultyRoutes from "../modules/faculty/faculty.routes";
import studentRoutes from "../modules/students/students.routes";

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
router.use("/courses", courseRoutes);
router.use("/subjects", subjectRoutes);
router.use("/faculty", facultyRoutes);
router.use("/students", studentRoutes);
 
export default router;