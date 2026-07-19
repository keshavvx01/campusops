import AppError from "../../common/errors/AppError";

import {
  findSubjectByCode,
  findCourseById,
  createSubject,
  getSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
} from "./subjects.repository";

interface CreateSubjectInput {
  name: string;
  code: string;
  credits: number;
  semester: number;
  courseId: string;
}

interface UpdateSubjectInput {
  name?: string;
  code?: string;
  credits?: number;
  semester?: number;
  courseId?: string;
}

export async function createSubjectService(
  data: CreateSubjectInput
) {
  const existing = await findSubjectByCode(data.code);

  if (existing) {
    throw new AppError("Subject code already exists", 409);
  }

  const course = await findCourseById(data.courseId);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return createSubject(data);
}

export async function getSubjectsService() {
  return getSubjects();
}

export async function getSubjectByIdService(id: string) {
  const subject = await getSubjectById(id);

  if (!subject) {
    throw new AppError("Subject not found", 404);
  }

  return subject;
}

export async function updateSubjectService(
  id: string,
  data: UpdateSubjectInput
) {
  await getSubjectByIdService(id);

  if (data.courseId) {
    const course = await findCourseById(data.courseId);

    if (!course) {
      throw new AppError("Course not found", 404);
    }
  }

  return updateSubject(id, data);
}

export async function deleteSubjectService(id: string) {
  await getSubjectByIdService(id);

  await deleteSubject(id);
}