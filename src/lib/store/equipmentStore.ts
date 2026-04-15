/**
 * In-memory store for equipment and assignments.
 * Module-singleton: survives hot-reload in dev (via globalThis cache).
 */

import { Equipment, EquipmentAssignment } from '@/types/equipment';
import { generateId } from '@/lib/utils';

// ─── Store shape ──────────────────────────────────────────────────────────────

interface EquipmentStore {
  equipment: Map<string, Equipment>;
  assignments: Map<string, EquipmentAssignment>;
}

// ─── Singleton via globalThis (survives Next.js hot-reload) ──────────────────

const GLOBAL_KEY = '__equipment_store__';

function createStore(): EquipmentStore {
  const now = new Date().toISOString();

  const equipment = new Map<string, Equipment>();
  const assignments = new Map<string, EquipmentAssignment>();

  // Seed data
  const seed: Equipment[] = [
    {
      id: generateId(12),
      name: 'MacBook Pro 14"',
      serialNumber: 'MBP-2024-001',
      type: 'LAPTOP',
      status: 'AVAILABLE',
      purchaseDate: '2024-01-15',
      notes: 'M3 Pro chip, 18 GB RAM',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(12),
      name: 'Dell UltraSharp 27"',
      serialNumber: 'MON-DELL-042',
      type: 'MONITOR',
      status: 'AVAILABLE',
      purchaseDate: '2023-09-10',
      notes: '4K, USB-C hub',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(12),
      name: 'Logitech MX Keys',
      serialNumber: 'KB-MX-0093',
      type: 'KEYBOARD',
      status: 'MAINTENANCE',
      purchaseDate: '2022-11-20',
      notes: null,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId(12),
      name: 'iPhone 15 Pro',
      serialNumber: 'IPH-15P-007',
      type: 'PHONE',
      status: 'AVAILABLE',
      purchaseDate: '2024-03-01',
      notes: 'Company mobile',
      createdAt: now,
      updatedAt: now,
    },
  ];

  seed.forEach(e => equipment.set(e.id, e));

  // One initial assignment (first equipment → employee emp-001)
  const [firstEquipment] = seed;
  const assignmentId = generateId(12);
  const assignment: EquipmentAssignment = {
    id: assignmentId,
    equipmentId: firstEquipment.id,
    employeeId: 'emp-001',
    assignedAt: now,
    returnedAt: null,
    notes: 'Initial onboarding assignment',
    createdAt: now,
    updatedAt: now,
  };
  assignments.set(assignmentId, assignment);

  // Mark first equipment as ASSIGNED
  equipment.set(firstEquipment.id, {
    ...firstEquipment,
    status: 'ASSIGNED',
    updatedAt: now,
  });

  return { equipment, assignments };
}

function getStore(): EquipmentStore {
  if (!(globalThis as any)[GLOBAL_KEY]) {
    (globalThis as any)[GLOBAL_KEY] = createStore();
  }
  return (globalThis as any)[GLOBAL_KEY];
}

// ─── Equipment accessors ──────────────────────────────────────────────────────

export function getAllEquipment(): Equipment[] {
  return Array.from(getStore().equipment.values());
}

export function getEquipmentById(id: string): Equipment | undefined {
  return getStore().equipment.get(id);
}

export function getEquipmentBySerial(
  serialNumber: string
): Equipment | undefined {
  return Array.from(getStore().equipment.values()).find(
    e => e.serialNumber.toLowerCase() === serialNumber.toLowerCase()
  );
}

export function saveEquipment(equipment: Equipment): Equipment {
  getStore().equipment.set(equipment.id, equipment);
  return equipment;
}

export function deleteEquipment(id: string): boolean {
  return getStore().equipment.delete(id);
}

// ─── Assignment accessors ─────────────────────────────────────────────────────

export function getAllAssignments(): EquipmentAssignment[] {
  return Array.from(getStore().assignments.values());
}

export function getAssignmentById(id: string): EquipmentAssignment | undefined {
  return getStore().assignments.get(id);
}

/** All assignments (past and present) for a given equipment item. */
export function getAssignmentsByEquipmentId(
  equipmentId: string
): EquipmentAssignment[] {
  return Array.from(getStore().assignments.values()).filter(
    a => a.equipmentId === equipmentId
  );
}

/** All assignments (past and present) for a given employee. */
export function getAssignmentsByEmployeeId(
  employeeId: string
): EquipmentAssignment[] {
  return Array.from(getStore().assignments.values()).filter(
    a => a.employeeId === employeeId
  );
}

/** Current (active) assignment for a given equipment item, if any. */
export function getActiveAssignmentForEquipment(
  equipmentId: string
): EquipmentAssignment | undefined {
  return Array.from(getStore().assignments.values()).find(
    a => a.equipmentId === equipmentId && a.returnedAt === null
  );
}

export function saveAssignment(
  assignment: EquipmentAssignment
): EquipmentAssignment {
  getStore().assignments.set(assignment.id, assignment);
  return assignment;
}
