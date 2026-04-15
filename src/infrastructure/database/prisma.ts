import { PrismaClient } from '@prisma/generated';
import { PrismaLibSql } from '@prisma/adapter-libsql';

// ---------------------------------------------------------------------------
// Build the Prisma Client using the libSQL driver adapter.
// DATABASE_URL formats:
//   Local SQLite : file:./prisma/dev.db
//   Turso        : libsql://your-db.turso.io?authToken=<token>
// ---------------------------------------------------------------------------

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? 'file:./prisma/dev.db';
  const adapter = new PrismaLibSql({ url });

  return new PrismaClient({ adapter } as ConstructorParameters<
    typeof PrismaClient
  >[0]);
}

// ---------------------------------------------------------------------------
// Global singleton — prevents multiple connections during hot-module reload.
// ---------------------------------------------------------------------------

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
