import type { PrismaClient } from '@prisma/generated';
import type {
  VacationRequest,
  VacationRequestWithEmployee,
} from '@/domain/entities/VacationRequest';
import type {
  IVacationRequestRepository,
  CreateVacationRequestData,
  UpdateVacationRequestData,
} from '@/domain/repositories/IVacationRequestRepository';

const withEmployee = { employee: true } as const;

export class PrismaVacationRequestRepository
  implements IVacationRequestRepository
{
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<VacationRequest | null> {
    return this.db.vacationRequest.findUnique({ where: { id } });
  }

  async findByIdWithEmployee(
    id: string
  ): Promise<VacationRequestWithEmployee | null> {
    return this.db.vacationRequest.findUnique({
      where: { id },
      include: withEmployee,
    });
  }

  async findByEmployeeId(employeeId: string): Promise<VacationRequest[]> {
    return this.db.vacationRequest.findMany({
      where: { employeeId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAll(): Promise<VacationRequest[]> {
    return this.db.vacationRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllWithEmployees(): Promise<VacationRequestWithEmployee[]> {
    return this.db.vacationRequest.findMany({
      include: withEmployee,
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: CreateVacationRequestData): Promise<VacationRequest> {
    return this.db.vacationRequest.create({ data });
  }

  async update(
    id: string,
    data: UpdateVacationRequestData
  ): Promise<VacationRequest> {
    return this.db.vacationRequest.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.vacationRequest.delete({ where: { id } });
  }
}
