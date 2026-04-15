/**
 * POST /api/equipment/:id/assign
 *
 * Assign an equipment item to an employee.
 * - Equipment must be AVAILABLE.
 * - Creates an EquipmentAssignment record and marks equipment as ASSIGNED.
 */

import { NextRequest } from 'next/server';
import {
  created,
  badRequest,
  notFound,
  conflict,
  unprocessable,
  serverError,
} from '@/lib/api/response';
import {
  getEquipmentById,
  getActiveAssignmentForEquipment,
  saveEquipment,
  saveAssignment,
} from '@/lib/store/equipmentStore';
import { validateAssignEquipment } from '@/lib/validation/equipment';
import { generateId } from '@/lib/utils';
import { AssignEquipmentDto, EquipmentAssignment } from '@/types/equipment';

interface RouteContext {
  params: { id: string };
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id "${params.id}" not found`);
    }

    // Only AVAILABLE equipment can be assigned
    if (equipment.status !== 'AVAILABLE') {
      return conflict(
        `Equipment is currently "${equipment.status}" and cannot be assigned. ` +
          'Only AVAILABLE equipment can be assigned.'
      );
    }

    // Guard: should not have an active assignment if status is AVAILABLE,
    // but check anyway for data integrity
    const active = getActiveAssignmentForEquipment(params.id);
    if (active) {
      return conflict(
        `Equipment is already assigned to employee "${active.employeeId}". ` +
          'Unassign it first.'
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Request body must be valid JSON');
    }

    const validation = validateAssignEquipment(body);
    if (!validation.ok) {
      return unprocessable('Validation failed', validation.details);
    }

    const dto = body as AssignEquipmentDto;
    const now = new Date().toISOString();

    const assignment: EquipmentAssignment = {
      id: generateId(12),
      equipmentId: params.id,
      employeeId: dto.employeeId.trim(),
      assignedAt: dto.assignedAt ?? now,
      returnedAt: null,
      notes: dto.notes ?? null,
      createdAt: now,
      updatedAt: now,
    };

    saveAssignment(assignment);

    // Update equipment status
    saveEquipment({ ...equipment, status: 'ASSIGNED', updatedAt: now });

    return created(assignment, 'Equipment assigned successfully');
  } catch {
    return serverError('Failed to assign equipment');
  }
}
