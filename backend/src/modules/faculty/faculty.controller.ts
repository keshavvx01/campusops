import { Request, Response, NextFunction } from "express";
import {
  createFacultyService,
  getFacultiesService,
  getFacultyByIdService,
  updateFacultyService,
  deleteFacultyService,
} from "./faculty.service";

export async function createFacultyController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const faculty = await createFacultyService(req.body);

    res.status(201).json({
      success: true,
      message: "Faculty created successfully",
      data: faculty,
    });
  } catch (error) {
    next(error);
  }
}

export async function getFacultiesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const faculties = await getFacultiesService();

    res.json({
      success: true,
      data: faculties,
    });
  } catch (error) {
    next(error);
  }
}

export async function getFacultyByIdController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const faculty = await getFacultyByIdService(req.params.id);

    res.json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateFacultyController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const faculty = await updateFacultyService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Faculty updated successfully",
      data: faculty,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteFacultyController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    await deleteFacultyService(req.params.id);

    res.json({
      success: true,
      message: "Faculty deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}