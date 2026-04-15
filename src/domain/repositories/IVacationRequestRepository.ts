import type {
  VacationRequest,
  VacationRequestWithEmployee,
} from '../entities/VacationRequest';
import type { VacationRequestStatus } from '@prisma/generated';

export interface CreateVacationRequestData {
  startDate: Date;
  endDate: Date;
  reason?: string | null;
  employeeId: string;
}

export interface UpdateVacationRequestData {
  startDate?: Date;
  endDate?: Date;
  reason?: string | null;
  status?: VacationRequestStatus;
  reviewedAt?: Date | null;
}

export interface IVacationRequestRepository {
  findById(id: string): Promise<VacationRequest | null>;
  findByIdWithEmployee(
    id: string
  ): Promise<VacationRequestWithEmployee | null>;
  findByEmployeeId(employeeId: string): Promise<VacationRequest[]>;
  findAll(): Promise<VacationRequest[]>;
  findAllWithEmployees(): Promise<VacationRequestWithEmployee[]>;
  create(data: CreateVacationRequestData): Promise<VacationRequest>;
  update(id: string, data: UpdateVacationRequestData): Promise<VacationRequest>;
  delete(id: string): Promise<void>;
}
