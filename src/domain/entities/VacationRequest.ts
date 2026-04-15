import type { VacationRequestStatus } from '@prisma/generated';
import type { Employee } from './Employee';

export interface VacationRequest {
  id: string;
  startDate: Date;
  endDate: Date;
  reason: string | null;
  status: VacationRequestStatus;
  reviewedAt: Date | null;
  employeeId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VacationRequestWithEmployee extends VacationRequest {
  employee: Employee;
}

export type { VacationRequestStatus };
