import prisma from "../../config/prisma";

export async function findCourseByCode(code: string) {
  return prisma.course.findUnique({
    where: { code },
  });
}

export async function findDepartmentById(id: string) {
  return prisma.department.findUnique({
    where: { id },
  });
}

export async function createCourse(data: {
  name: string;
  code: string;
  duration: number;
  departmentId: string;
}) {
  return prisma.course.create({
    data,
    include: {
      department: true,
    },
  });
}

export async function getCourses() {
  return prisma.course.findMany({
    include: {
      department: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getCourseById(id: string) {
  return prisma.course.findUnique({
    where: { id },
    include: {
      department: true,
    },
  });
}

export async function updateCourse(
  id: string,
  data: {
    name?: string;
    code?: string;
    duration?: number;
    departmentId?: string;
  }
) {
  return prisma.course.update({
    where: { id },
    data,
    include: {
      department: true,
    },
  });
}

export async function deleteCourse(id: string) {
  return prisma.course.delete({
    where: { id },
  });
}