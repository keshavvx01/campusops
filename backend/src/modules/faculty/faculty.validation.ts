import { z } from "zod";

export const createFacultySchema = z.object({
  employeeId: z.string().min(3),
  qualification: z.string().min(2),
  experience: z.number().min(0),
  departmentId: z.string().uuid(),
  userId: z.string().uuid(),
});