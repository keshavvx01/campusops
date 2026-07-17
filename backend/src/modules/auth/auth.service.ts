import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import AppError from "../../common/errors/AppError";
import { findUserByEmail } from "./auth.repository";

export async function login(email: string, password: string) {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = jwt.sign(
  {
    id: user.id,
    role: user.role.name,
  },
  env.JWT_SECRET,
  {
    expiresIn: "7d",
  }
);

  const {
  password: _password,
  roleId: _roleId,
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  ...safeUser
} = user;

return {
  token,
  user: {
    ...safeUser,
    role: user.role.name,
  },
};
}
