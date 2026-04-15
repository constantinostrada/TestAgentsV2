import type { UserRole } from '@prisma/generated';

// ── Request DTOs ────────────────────────────────────────────────────────────

export interface CreateUserDto {
  email: string;
  password: string;
  role?: UserRole;
}

export interface UpdateUserDto {
  email?: string;
  password?: string;
  role?: UserRole;
}

// ── Response DTOs ───────────────────────────────────────────────────────────

/** Public-safe user representation (no password). */
export interface UserResponseDto {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}
