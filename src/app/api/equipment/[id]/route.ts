/**
 * GET    /api/equipment/:id  — Get a single equipment item
 * PATCH  /api/equipment/:id  — Update equipment fields
 * DELETE /api/equipment/:id  — Delete equipment (only if not currently assigned)
 */

import { NextRequest } from 'next/server';
import {
  ok,
  noContent,
  badRequest,
  notFound,
  conflict,
  unprocessable,
  serverError,
} from '@/lib/api/response';
import {
  getEquipmentById,
  getEquipmentBySerial,
  getActiveAssignmentForEquipment,
  saveEquipment,
  deleteEquipment,
} from '@/lib/store/equipmentStore';
import { validateUpdateEquipment } from '@/lib/validation/equipment';
import { UpdateEquipmentDto } from '@/types/equipment';

interface RouteContext {
  params: { id: string };
}

// ─── GET /api/equipment/:id ───────────────────────────────────────────────────

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id "${params.id}" not found`);
    }
    return ok(equipment);
  } catch {
    return serverError('Failed to retrieve equipment');
  }
}

// ─── PATCH /api/equipment/:id ─────────────────────────────────────────────────

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id "${params.id}" not found`);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Request body must be valid JSON');
    }

    const validation = validateUpdateEquipment(body);
    if (!validation.ok) {
      return unprocessable('Validation failed', validation.details);
    }

    const dto = body as UpdateEquipmentDto;

    // Serial number uniqueness (if changing)
    if (dto.serialNumber && dto.serialNumber.trim() !== equipment.serialNumber) {
      const conflict_item = getEquipmentBySerial(dto.serialNumber.trim());
      if (conflict_item) {
        return conflict(
          `Equipment with serial number "${dto.serialNumber}" already exists`
        );
      }
    }

    // Prevent manually marking as ASSIGNED via PATCH
    if (dto.status === 'ASSIGNED') {
      return badRequest(
        'Status "ASSIGNED" is set automatically via the assign endpoint'
      );
    }

    // If changing status while equipment is currently assigned, block it
    if (dto.status && equipment.status === 'ASSIGNED') {
      const active = getActiveAssignmentForEquipment(params.id);
      if (active) {
        return conflict(
          'Equipment is currently assigned. Unassign it before changing the status.'
        );
      }
    }

    const updated = {
      ...equipment,
      ...(dto.name !== undefined && { name: dto.name.trim() }),
      ...(dto.serialNumber !== undefined && {
        serialNumber: dto.serialNumber.trim(),
      }),
      ...(dto.type !== undefined && { type: dto.type }),
      ...(dto.status !== undefined && { status: dto.status }),
      ...(dto.purchaseDate !== undefined && { purchaseDate: dto.purchaseDate }),
      ...(dto.notes !== undefined && { notes: dto.notes }),
      updatedAt: new Date().toISOString(),
    };

    saveEquipment(updated);

    return ok(updated, 'Equipment updated successfully');
  } catch {
    return serverError('Failed to update equipment');
  }
}

// ─── DELETE /api/equipment/:id ────────────────────────────────────────────────

export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id "${params.id}" not found`);
    }

    // Cannot delete if currently assigned
    if (equipment.status === 'ASSIGNED') {
      const active = getActiveAssignmentForEquipment(params.id);
      if (active) {
        return conflict(
          'Equipment is currently assigned to an employee. Unassign it before deleting.'
        );
      }
    }

    deleteEquipment(params.id);

    return noContent();
  } catch {
    return serverError('Failed to delete equipment');
  }
}
