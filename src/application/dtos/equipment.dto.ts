import type { EquipmentType, EquipmentStatus } from '@prisma/generated';

// ── Request DTOs ────────────────────────────────────────────────────────────

export interface CreateEquipmentDto {
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: string | null; // ISO date string
}

export interface UpdateEquipmentDto {
  name?: string;
  serialNumber?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: string | null;
}

// ── Response DTOs ───────────────────────────────────────────────────────────

export interface EquipmentResponseDto {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: string | null;
  createdAt: string;
  updatedAt: string;
}
