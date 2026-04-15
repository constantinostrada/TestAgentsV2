import type { UserResponseDto } from './user.dto';

// ── Request DTOs ────────────────────────────────────────────────────────────

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: string; // ISO date string from API input
  // User account details (created alongside the employee)
  email: string;
  password: string;
}

export interface UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  position?: string;
  department?: string;
  hireDate?: string; // ISO date string from API input
}

// ── Response DTOs ───────────────────────────────────────────────────────────

export interface EmployeeResponseDto {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeWithUserResponseDto extends EmployeeResponseDto {
  user: UserResponseDto;
}
