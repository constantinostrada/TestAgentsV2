import type { EquipmentResponseDto } from './equipment.dto';
import type { EmployeeResponseDto } from './employee.dto';

// ── Request DTOs ────────────────────────────────────────────────────────────

export interface CreateEquipmentAssignmentDto {
  employeeId: string;
  equipmentId: string;
  assignedAt?: string; // ISO date string; defaults to now
  notes?: string | null;
}

export interface UpdateEquipmentAssignmentDto {
  returnedAt?: string | null; // ISO date string
  notes?: string | null;
}

// ── Response DTOs ───────────────────────────────────────────────────────────

export interface EquipmentAssignmentResponseDto {
  id: string;
  assignedAt: string;
  returnedAt: string | null;
  notes: string | null;
  employeeId: string;
  equipmentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentAssignmentWithRelationsResponseDto
  extends EquipmentAssignmentResponseDto {
  employee: EmployeeResponseDto;
  equipment: EquipmentResponseDto;
}
