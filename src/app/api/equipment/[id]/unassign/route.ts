/**
 * POST /api/equipment/:id/unassign
 *
 * Unassign an equipment item from its current employee.
 * - Equipment must be ASSIGNED.
 * - Sets returnedAt on the active assignment and marks equipment as AVAILABLE.
 */

import { NextRequest } from 'next/server';
import {
  ok,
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
import { validateUnassignEquipment } from '@/lib/validation/equipment';
import { UnassignEquipmentDto } from '@/types/equipment';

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

    if (equipment.status !== 'ASSIGNED') {
      return conflict(
        `Equipment is currently "${equipment.status}" and is not assigned to any employee.`
      );
    }

    const active = getActiveAssignmentForEquipment(params.id);
    if (!active) {
      return conflict('No active assignment found for this equipment.');
    }

    // Body is optional — tolerate missing / empty body
    let body: unknown = {};
    try {
      const text = await request.text();
      if (text.trim()) {
        body = JSON.parse(text);
      }
    } catch {
      return badRequest('Request body must be valid JSON');
    }

    const validation = validateUnassignEquipment(body);
    if (!validation.ok) {
      return unprocessable('Validation failed', validation.details);
    }

    const dto = body as UnassignEquipmentDto;
    const now = new Date().toISOString();

    const updatedAssignment = {
      ...active,
      returnedAt: dto.returnedAt ?? now,
      notes: dto.notes !== undefined ? dto.notes : active.notes,
      updatedAt: now,
    };

    saveAssignment(updatedAssignment);

    // Return equipment to AVAILABLE
    saveEquipment({ ...equipment, status: 'AVAILABLE', updatedAt: now });

    return ok(updatedAssignment, 'Equipment unassigned successfully');
  } catch {
    return serverError('Failed to unassign equipment');
  }
}
