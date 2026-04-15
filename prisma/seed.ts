/**
 * Prisma seed script.
 * Run with: npm run db:seed
 * Or automatically via: npx prisma migrate reset
 */

import { PrismaClient, UserRole } from '../generated/prisma';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { createHash } from 'crypto';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function hashPassword(password: string): string {
  return createHash('sha256').update(password).digest('hex');
}

// ---------------------------------------------------------------------------
// Bootstrap Prisma with the libSQL driver adapter
// ---------------------------------------------------------------------------

const url = process.env.DATABASE_URL ?? 'file:./prisma/dev.db';
const adapter = new PrismaLibSql({ url });
const prisma = new PrismaClient({ adapter } as ConstructorParameters<
  typeof PrismaClient
>[0]);

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

async function main() {
  console.log('🌱 Seeding database…');

  // Admin user ---------------------------------------------------------------
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashPassword(adminPassword),
      role: UserRole.ADMIN,
    },
  });

  console.log(`  ✅ Admin user: ${admin.email}`);

  // Manager user -------------------------------------------------------------
  const manager = await prisma.user.upsert({
    where: { email: 'manager@example.com' },
    update: {},
    create: {
      email: 'manager@example.com',
      password: hashPassword('manager123'),
      role: UserRole.MANAGER,
      employee: {
        create: {
          firstName: 'María',
          lastName: 'García',
          position: 'Engineering Manager',
          department: 'Engineering',
          hireDate: new Date('2020-03-15'),
        },
      },
    },
    include: { employee: true },
  });

  console.log(`  ✅ Manager user: ${manager.email}`);

  // Employee user ------------------------------------------------------------
  const employee = await prisma.user.upsert({
    where: { email: 'employee@example.com' },
    update: {},
    create: {
      email: 'employee@example.com',
      password: hashPassword('employee123'),
      role: UserRole.EMPLOYEE,
      employee: {
        create: {
          firstName: 'Carlos',
          lastName: 'López',
          position: 'Software Engineer',
          department: 'Engineering',
          hireDate: new Date('2022-06-01'),
        },
      },
    },
    include: { employee: true },
  });

  console.log(`  ✅ Employee user: ${employee.email}`);

  // Equipment ----------------------------------------------------------------
  const laptop = await prisma.equipment.upsert({
    where: { serialNumber: 'LPT-001' },
    update: {},
    create: {
      name: 'MacBook Pro 14"',
      serialNumber: 'LPT-001',
      type: 'LAPTOP',
      status: 'AVAILABLE',
      purchaseDate: new Date('2023-01-10'),
    },
  });

  const monitor = await prisma.equipment.upsert({
    where: { serialNumber: 'MON-001' },
    update: {},
    create: {
      name: 'Dell UltraSharp 27"',
      serialNumber: 'MON-001',
      type: 'MONITOR',
      status: 'AVAILABLE',
      purchaseDate: new Date('2023-01-10'),
    },
  });

  console.log(`  ✅ Equipment: ${laptop.name}, ${monitor.name}`);

  console.log('✨ Seeding complete.');
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
