import { z } from "zod";

export const createStudentSchema = z.object({
  enrollmentNumber: z.string().min(3),
  rollNumber: z.string().min(1),
  semester: z.number().min(1).max(8),
  batch: z.string().min(4),

  userId: z.string().uuid(),
  departmentId: z.string().uuid(),
  courseId: z.string().uuid(),
});