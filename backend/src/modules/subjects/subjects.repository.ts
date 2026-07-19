import prisma from "../../config/prisma";

export async function findSubjectByCode(code: string) {
  return prisma.subject.findUnique({
    where: { code },
  });
}

export async function findCourseById(id: string) {
  return prisma.course.findUnique({
    where: { id },
  });
}

export async function createSubject(data: {
  name: string;
  code: string;
  credits: number;
  semester: number;
  courseId: string;
}) {
  return prisma.subject.create({
    data,
    include: {
      course: true,
    },
  });
}

export async function getSubjects() {
  return prisma.subject.findMany({
    include: {
      course: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getSubjectById(id: string) {
  return prisma.subject.findUnique({
    where: { id },
    include: {
      course: true,
    },
  });
}

export async function updateSubject(id: string, data: {
  name?: string;
  code?: string;
  credits?: number;
  semester?: number;
  courseId?: string;
}) {
  return prisma.subject.update({
    where: { id },
    data,
    include: {
      course: true,
    },
  });
}

export async function deleteSubject(id: string) {
  return prisma.subject.delete({
    where: { id },
  });
}