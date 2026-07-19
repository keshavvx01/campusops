import { Request, Response, NextFunction } from "express";

import {
  createSubjectService,
  getSubjectsService,
  getSubjectByIdService,
  updateSubjectService,
  deleteSubjectService,
} from "./subjects.service";

export async function createSubjectController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const subject = await createSubjectService(req.body);

    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      data: subject,
    });
  } catch (error) {
    next(error);
  }
}

export async function getSubjectsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const subjects = await getSubjectsService();

    res.json({
      success: true,
      data: subjects,
    });
  } catch (error) {
    next(error);
  }
}

export async function getSubjectByIdController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const subject = await getSubjectByIdService(req.params.id);

    res.json({
      success: true,
      data: subject,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateSubjectController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const subject = await updateSubjectService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Subject updated successfully",
      data: subject,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteSubjectController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    await deleteSubjectService(req.params.id);

    res.json({
      success: true,
      message: "Subject deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}