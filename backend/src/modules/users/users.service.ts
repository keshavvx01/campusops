import bcrypt from "bcrypt";
import AppError from "../../common/errors/AppError";
import {
  findUserByEmail,
  createUser,
  getRoleByName,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "./users.repository";

interface CreateUserInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  role: string;
}

export async function updateUserService(id: string, data: any) {
  const existing = await getUserById(id);

  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const updated = await updateUser(id, data);

  const {
    password,
    roleId,
    createdAt,
    updatedAt,
    ...safeUser
  } = updated;

  return {
    ...safeUser,
    role: updated.role.name,
  };
}

export async function deleteUserService(id: string) {
  const existing = await getUserById(id);

  if (!existing) {
    throw new AppError("User not found", 404);
  }

  await deleteUser(id);

  return;
}

export async function getUserByIdService(id: string) {
  const user = await getUserById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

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

export async function getUsersService() {
  const users = await getUsers();

  return users.map((user) => {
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
  });
}

export async function createUserService(data: CreateUserInput) {
  const existingUser = await findUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("Email already exists", 409);
  }

  const role = await getRoleByName(data.role);

  if (!role) {
    throw new AppError("Invalid role", 400);
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await createUser({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    password: hashedPassword,
    phone: data.phone,
    avatar: data.avatar,
    roleId: role.id,
  });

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