import type { EquipmentType, EquipmentStatus } from '@prisma/generated';

export interface Equipment {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type { EquipmentType, EquipmentStatus };
