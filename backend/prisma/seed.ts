import bcrypt from "bcrypt";
import { PrismaClient, RoleName } from "@prisma/client";

const prisma = new PrismaClient();

async function seedRoles() {
  console.log("📌 Seeding roles...");

  const roles = Object.values(RoleName);

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        name: role,
      },
      update: {},
      create: {
        name: role,
        description: `${role} role`,
      },
    });
  }

  console.log("✅ Roles seeded");
}

async function seedSuperAdmin() {
  console.log("📌 Creating Super Admin...");

  const role = await prisma.role.findUnique({
    where: {
      name: RoleName.SUPER_ADMIN,
    },
  });

  if (!role) {
    throw new Error("SUPER_ADMIN role not found");
  }

  const password = await bcrypt.hash("Admin@123", 12);

  await prisma.user.upsert({
    where: {
      email: "admin@campusops.com",
    },
    update: {},
    create: {
      firstName: "Super",
      lastName: "Admin",
      email: "admin@campusops.com",
      password,
      roleId: role.id,
      isActive: true,
    },
  });

  console.log("✅ Super Admin created");
}

async function main() {
  console.log("🚀 Starting database seed...\n");

  await seedRoles();
  await seedSuperAdmin();

  console.log("\n🎉 Database seeding completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });