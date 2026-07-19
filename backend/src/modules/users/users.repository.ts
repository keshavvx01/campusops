import prisma from "../../config/prisma";

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: { role: true },
  });
}

export async function findUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: { role: true },
  });
}

export async function createUser(data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  roleId: string;
}) {
  return prisma.user.create({
    data,
    include: { role: true },
  });
}

export async function getUsers() {
  return prisma.user.findMany({
    include: {
      role: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: { role: true },
  });
}

export async function updateUser(id: string, data: any) {
  return prisma.user.update({
    where: { id },
    data,
    include: {
      role: true,
    },
  });
}

export async function deleteUser(id: string) {
  return prisma.user.update({
    where: { id },
    data: {
      isActive: false,
    },
  });
}

export async function getRoleByName(roleName: string) {
  return prisma.role.findUnique({
    where: {
      name: roleName as any,
    },
  });
}