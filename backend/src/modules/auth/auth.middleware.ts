import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import AppError from "../../common/errors/AppError";
import { env } from "../../config/env";

interface JwtPayload {
  id: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new AppError("Authorization token missing", 401);
    }

    if (!authHeader.startsWith("Bearer ")) {
      throw new AppError("Invalid authorization format", 401);
    }

    const token = authHeader.substring(7);

    const decoded = jwt.verify(
      token,
      env.JWT_SECRET
    ) as JwtPayload;

    req.user = decoded;

    next();
  } catch (err) {
  console.error("JWT ERROR:", err);
  next(new AppError("Invalid or expired token", 401));
}
}