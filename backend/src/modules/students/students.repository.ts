import prisma from "../../config/prisma";

export async function findStudentByEnrollmentNumber(
  enrollmentNumber: string
) {
  return prisma.student.findUnique({
    where: { enrollmentNumber },
  });
}

export async function findStudentByRollNumber(
  rollNumber: string
) {
  return prisma.student.findUnique({
    where: { rollNumber },
  });
}

export async function findDepartmentById(id: string) {
  return prisma.department.findUnique({
    where: { id },
  });
}

export async function findCourseById(id: string) {
  return prisma.course.findUnique({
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

export async function createStudent(data: {
  enrollmentNumber: string;
  rollNumber: string;
  semester: number;
  batch: string;
  userId: string;
  departmentId: string;
  courseId: string;
}) {
  return prisma.student.create({
    data,
    include: {
      user: {
        include: {
          role: true,
        },
      },
      department: true,
      course: true,
    },
  });
}

export async function getStudents() {
  return prisma.student.findMany({
    include: {
      user: {
        include: {
          role: true,
        },
      },
      department: true,
      course: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getStudentById(id: string) {
  return prisma.student.findUnique({
    where: { id },
    include: {
      user: {
        include: {
          role: true,
        },
      },
      department: true,
      course: true,
    },
  });
}

export async function updateStudent(
  id: string,
  data: {
    enrollmentNumber?: string;
    rollNumber?: string;
    semester?: number;
    batch?: string;
    departmentId?: string;
    courseId?: string;
  }
) {
  return prisma.student.update({
    where: { id },
    data,
    include: {
      user: {
        include: {
          role: true,
        },
      },
      department: true,
      course: true,
    },
  });
}

export async function deleteStudent(id: string) {
  return prisma.student.delete({
    where: { id },
  });
}