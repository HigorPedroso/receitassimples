import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create default author
  await prisma.author.create({
    data: {
      id: 1,
      name: 'Admin',
      email: 'admin@example.com',
      bio: 'System administrator'
    }
  });

  // Create default category
  await prisma.category.create({
    data: {
      id: 1,
      name: 'Main Dishes'
    }
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });