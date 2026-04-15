import type { PrismaClient } from '@prisma/generated';
import type {
  EquipmentAssignment,
  EquipmentAssignmentWithRelations,
} from '@/domain/entities/EquipmentAssignment';
import type {
  IEquipmentAssignmentRepository,
  CreateEquipmentAssignmentData,
  UpdateEquipmentAssignmentData,
} from '@/domain/repositories/IEquipmentAssignmentRepository';

const withRelations = { employee: true, equipment: true } as const;

export class PrismaEquipmentAssignmentRepository
  implements IEquipmentAssignmentRepository
{
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<EquipmentAssignment | null> {
    return this.db.equipmentAssignment.findUnique({ where: { id } });
  }

  async findByIdWithRelations(
    id: string
  ): Promise<EquipmentAssignmentWithRelations | null> {
    return this.db.equipmentAssignment.findUnique({
      where: { id },
      include: withRelations,
    });
  }

  async findByEmployeeId(employeeId: string): Promise<EquipmentAssignment[]> {
    return this.db.equipmentAssignment.findMany({
      where: { employeeId },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findByEquipmentId(equipmentId: string): Promise<EquipmentAssignment[]> {
    return this.db.equipmentAssignment.findMany({
      where: { equipmentId },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findActiveByEquipmentId(
    equipmentId: string
  ): Promise<EquipmentAssignment | null> {
    return this.db.equipmentAssignment.findFirst({
      where: { equipmentId, returnedAt: null },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findAll(): Promise<EquipmentAssignment[]> {
    return this.db.equipmentAssignment.findMany({
      orderBy: { assignedAt: 'desc' },
    });
  }

  async create(
    data: CreateEquipmentAssignmentData
  ): Promise<EquipmentAssignment> {
    return this.db.equipmentAssignment.create({ data });
  }

  async update(
    id: string,
    data: UpdateEquipmentAssignmentData
  ): Promise<EquipmentAssignment> {
    return this.db.equipmentAssignment.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.equipmentAssignment.delete({ where: { id } });
  }
}
