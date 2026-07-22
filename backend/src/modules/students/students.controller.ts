import { Request, Response, NextFunction } from "express";
import {
  createStudentService,
  getStudentsService,
  getStudentByIdService,
  updateStudentService,
  deleteStudentService,
} from "./students.service";

export async function createStudentController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const student = await createStudentService(req.body);

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const students = await getStudentsService();

    res.json({
      success: true,
      data: students,
    });
  } catch (error) {
    next(error);
  }
}

export async function getStudentByIdController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const student = await getStudentByIdService(req.params.id);

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateStudentController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const student = await updateStudentService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteStudentController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    await deleteStudentService(req.params.id);

    res.json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}