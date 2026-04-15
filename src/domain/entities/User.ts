import type { UserRole } from '@prisma/generated';

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export type { UserRole };
