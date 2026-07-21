import { sanitizeUser } from "../../common/utils/sanitizeUser";

return {
  ...faculty,
  user: sanitizeUser(faculty.user),
};

export function sanitizeUser(user: any) {
  const {
    password,
    roleId,
    createdAt,
    updatedAt,
    ...safeUser
  } = user;

  return {
    ...safeUser,
    role: user.role?.name,
  };
}