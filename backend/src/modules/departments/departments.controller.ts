import { Request, Response, NextFunction } from "express";
import { createDepartmentService,
  getDepartmentsService,
  getDepartmentByIdService,
  updateDepartmentService,
  deleteDepartmentService
 } from "./departments.service";

export async function createDepartmentController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const department = await createDepartmentService(req.body);

    res.status(201).json({
      success: true,
      message: "Department created successfully",
      data: department,
    });
  } catch (error) {
    next(error);
  }
}
export async function getDepartmentsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const departments = await getDepartmentsService();

    res.json({
      success: true,
      data: departments,
    });
  } catch (error) {
    next(error);
  }
}

export async function getDepartmentByIdController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const department = await getDepartmentByIdService(req.params.id);

    res.json({
      success: true,
      data: department,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateDepartmentController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const department = await updateDepartmentService(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: "Department updated successfully",
      data: department,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteDepartmentController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    await deleteDepartmentService(req.params.id);

    res.json({
      success: true,
      message: "Department deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}