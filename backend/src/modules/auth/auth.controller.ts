import { Request, Response, NextFunction } from "express";

import { login } from "./auth.service";

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body;

    const result = await login(email, password);

    res.json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
} 

export async function profileController(
  req: Request,
  res: Response
) {
  res.json({
    success: true,
    user: req.user,
  });
}