import AppError from "../../common/errors/AppError";

import {
  findDepartmentByCode,
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} from "./departments.repository";

interface CreateDepartmentInput {
  name: string;
  code: string;
  description?: string;
}

export async function createDepartmentService(
  data: CreateDepartmentInput
) {
  const existing = await findDepartmentByCode(data.code);

  if (existing) {
    throw new AppError("Department code already exists", 409);
  }

  return createDepartment(data);
}
export async function getDepartmentsService() {
  return getDepartments();
}

export async function getDepartmentByIdService(id: string) {
  const department = await getDepartmentById(id);

  if (!department) {
    throw new AppError("Department not found", 404);
  }

  return department;
}

export async function updateDepartmentService(id: string, data: any) {
  await getDepartmentByIdService(id);

  return updateDepartment(id, data);
}

export async function deleteDepartmentService(id: string) {
  await getDepartmentByIdService(id);

  await deleteDepartment(id);
}