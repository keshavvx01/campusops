import AppError from "../../common/errors/AppError";

import {
  findStudentByEnrollmentNumber,
  findStudentByRollNumber,
  findDepartmentById,
  findCourseById,
  findUserById,
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "./students.repository";

interface CreateStudentInput {
  enrollmentNumber: string;
  rollNumber: string;
  semester: number;
  batch: string;
  userId: string;
  departmentId: string;
  courseId: string;
}

interface UpdateStudentInput {
  enrollmentNumber?: string;
  rollNumber?: string;
  semester?: number;
  batch?: string;
  departmentId?: string;
  courseId?: string;
}

function sanitizeUser(user: any) {
  const {
    password,
    roleId,
    createdAt,
    updatedAt,
    ...safeUser
  } = user;

  return {
    ...safeUser,
    role: user.role.name,
  };
}

function sanitizeStudent(student: any) {
  return {
    ...student,
    user: sanitizeUser(student.user),
  };
}

export async function createStudentService(
  data: CreateStudentInput
) {
  const enrollment = await findStudentByEnrollmentNumber(
    data.enrollmentNumber
  );

  if (enrollment) {
    throw new AppError("Enrollment number already exists", 409);
  }

  const roll = await findStudentByRollNumber(data.rollNumber);

  if (roll) {
    throw new AppError("Roll number already exists", 409);
  }

  const department = await findDepartmentById(data.departmentId);

  if (!department) {
    throw new AppError("Department not found", 404);
  }

  const course = await findCourseById(data.courseId);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  const user = await findUserById(data.userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!user.isActive) {
    throw new AppError("User is inactive", 400);
  }

  if (user.role.name !== "STUDENT") {
    throw new AppError("User role must be STUDENT", 400);
  }

  const student = await createStudent(data);

  return sanitizeStudent(student);
}

export async function getStudentsService() {
  const students = await getStudents();

  return students.map(sanitizeStudent);
}

export async function getStudentByIdService(id: string) {
  const student = await getStudentById(id);

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return sanitizeStudent(student);
}

export async function updateStudentService(
  id: string,
  data: UpdateStudentInput
) {
  const existing = await getStudentById(id);

  if (!existing) {
    throw new AppError("Student not found", 404);
  }

  const student = await updateStudent(id, data);

  return sanitizeStudent(student);
}

export async function deleteStudentService(id: string) {
  const existing = await getStudentById(id);

  if (!existing) {
    throw new AppError("Student not found", 404);
  }

  await deleteStudent(id);
}