// Seed admin user for STRACT CMS
// Run: node --env-file=.env.local src/scripts/seed-admin.mjs

import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('DATABASE_URL is not set. Use: node --env-file=.env.local src/scripts/seed-admin.mjs');
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function seed() {
  const email = 'admin@stract.studio';
  const password = 'admin123';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin user already exists: ${email}`);
  } else {
    const hashed = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: { email, password: hashed, role: 'admin' },
    });
    console.log(`Admin user created: ${email} / ${password}`);
  }

  await prisma.$disconnect();
  console.log('Done.');
}

seed().catch((e) => {
  console.error(e);
  prisma.$disconnect();
  process.exit(1);
});
