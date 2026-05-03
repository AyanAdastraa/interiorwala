import { PrismaClient } from '../generated/prisma/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis;

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

function getPrisma() {
  if (!globalForPrisma.__prisma) {
    globalForPrisma.__prisma = createPrismaClient();
  }
  return globalForPrisma.__prisma;
}

/**
 * Returns the Prisma client or throws if DATABASE_URL is not set.
 * Wrap calls in try/catch for graceful fallback.
 */
export function getDB() {
  const client = getPrisma();
  if (!client) {
    throw new Error('DATABASE_URL is not configured — using fallback data.');
  }
  return client;
}

// Default export for convenience
const prisma = new Proxy({}, {
  get(_, prop) {
    const client = getPrisma();
    if (!client) throw new Error('DATABASE_URL is not configured.');
    return client[prop];
  }
});

export default prisma;
