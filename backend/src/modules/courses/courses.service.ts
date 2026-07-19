import AppError from "../../common/errors/AppError";

import {
  findCourseByCode,
  findDepartmentById,
  createCourse,
} from "./courses.repository";

interface CreateCourseInput {
  name: string;
  code: string;
  duration: number;
  departmentId: string;
}

export async function createCourseService(
  data: CreateCourseInput
) {
    console.log(data);
  const existing = await findCourseByCode(data.code);

  if (existing) {
    throw new AppError("Course code already exists", 409);
  }

  const department = await findDepartmentById(data.departmentId);

  if (!department) {
    throw new AppError("Department not found", 404);
  }

  return createCourse(data);
}

import {
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "./courses.repository";

export async function getCoursesService() {
  return getCourses();
}

export async function getCourseByIdService(id: string) {
  const course = await getCourseById(id);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return course;
}

export async function updateCourseService(id: string, data: any) {
  await getCourseByIdService(id);

  return updateCourse(id, data);
}

export async function deleteCourseService(id: string) {
  await getCourseByIdService(id);

  await deleteCourse(id);
}