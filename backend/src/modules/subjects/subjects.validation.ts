import { z } from "zod";

export const createSubjectSchema = z.object({
  name: z.string().min(2),
  code: z.string().min(2),
  credits: z.number().min(1),
  semester: z.number().min(1).max(8),
  courseId: z.string().uuid(),
});