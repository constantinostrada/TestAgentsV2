import type { Employee } from './Employee';
import type { Equipment } from './Equipment';

export interface EquipmentAssignment {
  id: string;
  assignedAt: Date;
  returnedAt: Date | null;
  notes: string | null;
  employeeId: string;
  equipmentId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EquipmentAssignmentWithRelations extends EquipmentAssignment {
  employee: Employee;
  equipment: Equipment;
}
