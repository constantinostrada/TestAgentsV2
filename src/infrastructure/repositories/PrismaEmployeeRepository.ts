import type { PrismaClient } from '@prisma/generated';
import type { Employee, EmployeeWithUser } from '@/domain/entities/Employee';
import type {
  IEmployeeRepository,
  CreateEmployeeData,
  UpdateEmployeeData,
} from '@/domain/repositories/IEmployeeRepository';

const withUser = { user: true } as const;

export class PrismaEmployeeRepository implements IEmployeeRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<Employee | null> {
    return this.db.employee.findUnique({ where: { id } });
  }

  async findByIdWithUser(id: string): Promise<EmployeeWithUser | null> {
    return this.db.employee.findUnique({
      where: { id },
      include: withUser,
    });
  }

  async findByUserId(userId: string): Promise<Employee | null> {
    return this.db.employee.findUnique({ where: { userId } });
  }

  async findAll(): Promise<Employee[]> {
    return this.db.employee.findMany({
      orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
    });
  }

  async findAllWithUsers(): Promise<EmployeeWithUser[]> {
    return this.db.employee.findMany({
      include: withUser,
      orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
    });
  }

  async create(data: CreateEmployeeData): Promise<Employee> {
    return this.db.employee.create({ data });
  }

  async update(id: string, data: UpdateEmployeeData): Promise<Employee> {
    return this.db.employee.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.employee.delete({ where: { id } });
  }
}
