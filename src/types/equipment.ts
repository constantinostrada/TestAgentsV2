// ─── Enums ────────────────────────────────────────────────────────────────────

export type EquipmentType =
  | 'LAPTOP'
  | 'DESKTOP'
  | 'MONITOR'
  | 'KEYBOARD'
  | 'MOUSE'
  | 'HEADSET'
  | 'PHONE'
  | 'TABLET'
  | 'OTHER';

export type EquipmentStatus =
  | 'AVAILABLE'
  | 'ASSIGNED'
  | 'MAINTENANCE'
  | 'RETIRED';

// ─── Core entities ────────────────────────────────────────────────────────────

export interface Equipment {
  id: string;
  name: string;
  serialNumber: string;
  type: EquipmentType;
  status: EquipmentStatus;
  purchaseDate: string | null; // ISO-8601 date string
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EquipmentAssignment {
  id: string;
  equipmentId: string;
  employeeId: string;
  assignedAt: string;
  returnedAt: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── DTOs ─────────────────────────────────────────────────────────────────────

export interface CreateEquipmentDto {
  name: string;
  serialNumber: string;
  type: EquipmentType;
  purchaseDate?: string | null;
  notes?: string | null;
}

export interface UpdateEquipmentDto {
  name?: string;
  serialNumber?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  purchaseDate?: string | null;
  notes?: string | null;
}

export interface AssignEquipmentDto {
  employeeId: string;
  assignedAt?: string; // ISO-8601, defaults to now
  notes?: string | null;
}

export interface UnassignEquipmentDto {
  returnedAt?: string; // ISO-8601, defaults to now
  notes?: string | null;
}

// ─── Query params ─────────────────────────────────────────────────────────────

export interface EquipmentQuery {
  page?: number;
  limit?: number;
  status?: EquipmentStatus;
  type?: EquipmentType;
  search?: string; // matches name or serialNumber
}

export interface AssignmentQuery {
  page?: number;
  limit?: number;
  active?: boolean; // true = only current, false = only returned
}

// ─── Enriched / view models ───────────────────────────────────────────────────

/** Assignment with equipment details (used in /employees/:id/equipment) */
export interface AssignmentWithEquipment extends EquipmentAssignment {
  equipment: Equipment;
}

/** Assignment with employeeId info (used in /equipment/:id/assignments) */
export interface AssignmentWithEmployee extends EquipmentAssignment {
  employeeId: string;
}

// ─── API response wrappers ────────────────────────────────────────────────────

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: string;
  details?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  success: true;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
