import AppError from "../../common/errors/AppError";

import {
  findFacultyByEmployeeId,
  findDepartmentById,
  findUserById,
  createFaculty,
  getFaculties,
  getFacultyById,
  updateFaculty,
  deleteFaculty,
} from "./faculty.repository";

interface CreateFacultyInput {
  employeeId: string;
  qualification: string;
  experience: number;
  departmentId: string;
  userId: string;
}

interface UpdateFacultyInput {
  employeeId?: string;
  qualification?: string;
  experience?: number;
  departmentId?: string;
}

function sanitizeFaculty(faculty: any) {
  const {
    password,
    roleId,
    createdAt,
    updatedAt,
    ...safeUser
  } = faculty.user;

  return {
    ...faculty,
    user: {
      ...safeUser,
      role: faculty.user.role.name,
    },
  };
}

export async function createFacultyService(
  data: CreateFacultyInput
) {
  const existing = await findFacultyByEmployeeId(data.employeeId);

  if (existing) {
    throw new AppError("Employee ID already exists", 409);
  }

  const department = await findDepartmentById(data.departmentId);

  if (!department) {
    throw new AppError("Department not found", 404);
  }

  const user = await findUserById(data.userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!user.isActive) {
    throw new AppError("User is inactive", 400);
  }

  if (user.role.name !== "FACULTY") {
    throw new AppError("Selected user must have FACULTY role", 400);
  }

  const faculty = await createFaculty(data);

  return sanitizeFaculty(faculty);
}

export async function getFacultiesService() {
  const faculties = await getFaculties();

  return faculties.map(sanitizeFaculty);
}

export async function getFacultyByIdService(id: string) {
  const faculty = await getFacultyById(id);

  if (!faculty) {
    throw new AppError("Faculty not found", 404);
  }

  return sanitizeFaculty(faculty);
}

export async function updateFacultyService(
  id: string,
  data: UpdateFacultyInput
) {
  const existing = await getFacultyById(id);

  if (!existing) {
    throw new AppError("Faculty not found", 404);
  }

  const faculty = await updateFaculty(id, data);

  return sanitizeFaculty(faculty);
}

export async function deleteFacultyService(id: string) {
  const existing = await getFacultyById(id);

  if (!existing) {
    throw new AppError("Faculty not found", 404);
  }

  await deleteFaculty(id);
}