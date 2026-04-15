import type { Equipment } from '../entities/Equipment';
import type { EquipmentType, EquipmentStatus } from '@prisma/generated';

export interface CreateEquipmentData {
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: Date | null;
}

export interface UpdateEquipmentData {
  name?: string;
  serialNumber?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: Date | null;
}

export interface IEquipmentRepository {
  findById(id: string): Promise<Equipment | null>;
  findBySerialNumber(serialNumber: string): Promise<Equipment | null>;
  findAll(): Promise<Equipment[]>;
  findByStatus(status: EquipmentStatus): Promise<Equipment[]>;
  create(data: CreateEquipmentData): Promise<Equipment>;
  update(id: string, data: UpdateEquipmentData): Promise<Equipment>;
  delete(id: string): Promise<void>;
}
