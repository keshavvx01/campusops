import prisma from "../../config/prisma";

export async function findDepartmentByCode(code: string) {
  return prisma.department.findUnique({
    where: { code },
  });
}

export async function createDepartment(data: {
  name: string;
  code: string;
  description?: string;
}) {
  return prisma.department.create({
    data,
  });
}

export async function getDepartments() {
  return prisma.department.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getDepartmentById(id: string) {
  return prisma.department.findUnique({
    where: { id },
  });
}

export async function updateDepartment(id: string, data: any) {
  return prisma.department.update({
    where: { id },
    data,
  });
}

export async function deleteDepartment(id: string) {
  return prisma.department.delete({
    where: { id },
  });
}