import type { VacationRequestStatus } from '@prisma/generated';
import type { EmployeeResponseDto } from './employee.dto';

// ── Request DTOs ────────────────────────────────────────────────────────────

export interface CreateVacationRequestDto {
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  reason?: string | null;
  employeeId: string;
}

export interface UpdateVacationRequestDto {
  startDate?: string;
  endDate?: string;
  reason?: string | null;
}

export interface ReviewVacationRequestDto {
  status: Extract<
    VacationRequestStatus,
    'APPROVED' | 'REJECTED' | 'CANCELLED'
  >;
}

// ── Response DTOs ───────────────────────────────────────────────────────────

export interface VacationRequestResponseDto {
  id: string;
  startDate: string;
  endDate: string;
  reason: string | null;
  status: VacationRequestStatus;
  reviewedAt: string | null;
  employeeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface VacationRequestWithEmployeeResponseDto
  extends VacationRequestResponseDto {
  employee: EmployeeResponseDto;
}
