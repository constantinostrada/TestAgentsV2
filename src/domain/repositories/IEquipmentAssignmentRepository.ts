import type {
  EquipmentAssignment,
  EquipmentAssignmentWithRelations,
} from '../entities/EquipmentAssignment';

export interface CreateEquipmentAssignmentData {
  employeeId: string;
  equipmentId: string;
  assignedAt?: Date;
  notes?: string | null;
}

export interface UpdateEquipmentAssignmentData {
  returnedAt?: Date | null;
  notes?: string | null;
}

export interface IEquipmentAssignmentRepository {
  findById(id: string): Promise<EquipmentAssignment | null>;
  findByIdWithRelations(
    id: string
  ): Promise<EquipmentAssignmentWithRelations | null>;
  findByEmployeeId(employeeId: string): Promise<EquipmentAssignment[]>;
  findByEquipmentId(equipmentId: string): Promise<EquipmentAssignment[]>;
  findActiveByEquipmentId(
    equipmentId: string
  ): Promise<EquipmentAssignment | null>;
  findAll(): Promise<EquipmentAssignment[]>;
  create(data: CreateEquipmentAssignmentData): Promise<EquipmentAssignment>;
  update(
    id: string,
    data: UpdateEquipmentAssignmentData
  ): Promise<EquipmentAssignment>;
  delete(id: string): Promise<void>;
}
