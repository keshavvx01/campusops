import prisma from "../../config/prisma";

export async function findFacultyByEmployeeId(employeeId: string) {
  return prisma.faculty.findUnique({
    where: { employeeId },
  });
}

export async function findDepartmentById(id: string) {
  return prisma.department.findUnique({
    where: { id },
  });
}

export async function findUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      role: true,
    },
  });
}

export async function createFaculty(data: {
  employeeId: string;
  qualification: string;
  experience: number;
  departmentId: string;
  userId: string;
}) {
  return prisma.faculty.create({
    data,
    include: {
      department: true,
      user: {
        include: {
          role: true,
        },
      },
    },
  });
}

export async function getFaculties() {
  return prisma.faculty.findMany({
    include: {
      department: true,
      user: {
        include: {
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getFacultyById(id: string) {
  return prisma.faculty.findUnique({
    where: { id },
    include: {
      department: true,
      user: {
        include: {
          role: true,
        },
      },
    },
  });
}

export async function updateFaculty(id: string, data: any) {
  return prisma.faculty.update({
    where: { id },
    data,
    include: {
      department: true,
      user: {
        include: {
          role: true,
        },
      },
    },
  });
}

export async function deleteFaculty(id: string) {
  return prisma.faculty.delete({
    where: { id },
  });
}