import type { PrismaClient, EquipmentStatus } from '@prisma/generated';
import type { Equipment } from '@/domain/entities/Equipment';
import type {
  IEquipmentRepository,
  CreateEquipmentData,
  UpdateEquipmentData,
} from '@/domain/repositories/IEquipmentRepository';

export class PrismaEquipmentRepository implements IEquipmentRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<Equipment | null> {
    return this.db.equipment.findUnique({ where: { id } });
  }

  async findBySerialNumber(serialNumber: string): Promise<Equipment | null> {
    return this.db.equipment.findUnique({ where: { serialNumber } });
  }

  async findAll(): Promise<Equipment[]> {
    return this.db.equipment.findMany({ orderBy: { name: 'asc' } });
  }

  async findByStatus(status: EquipmentStatus): Promise<Equipment[]> {
    return this.db.equipment.findMany({
      where: { status },
      orderBy: { name: 'asc' },
    });
  }

  async create(data: CreateEquipmentData): Promise<Equipment> {
    return this.db.equipment.create({ data });
  }

  async update(id: string, data: UpdateEquipmentData): Promise<Equipment> {
    return this.db.equipment.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.equipment.delete({ where: { id } });
  }
}
