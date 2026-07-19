import { Request, Response, NextFunction } from "express";
import { createCourseService } from "./courses.service";
import {
  getCoursesService,
  getCourseByIdService,
  updateCourseService,
  deleteCourseService,
} from "./courses.service";

export async function getCoursesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const courses = await getCoursesService();

    res.json({
      success: true,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCourseByIdController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await getCourseByIdService(req.params.id);

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateCourseController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await updateCourseService(req.params.id, req.body);

    res.json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteCourseController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    await deleteCourseService(req.params.id);

    res.json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}

export async function createCourseController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const course = await createCourseService(req.body);

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
}