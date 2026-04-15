/**
 * GET /api/equipment/:id/assignments
 *
 * Returns the full assignment history for a single equipment item.
 * Supports pagination and optional `active` filter.
 *
 * Query params:
 *   page   – page number (default 1)
 *   limit  – items per page (default 20, max 100)
 *   active – "true" | "false" (optional, filters by returnedAt null/not-null)
 */

import { NextRequest } from 'next/server';
import { ok, notFound, serverError, paginated } from '@/lib/api/response';
import {
  getEquipmentById,
  getAssignmentsByEquipmentId,
} from '@/lib/store/equipmentStore';
import { parsePositiveInt } from '@/lib/validation/equipment';
import { EquipmentAssignment } from '@/types/equipment';

interface RouteContext {
  params: { id: string };
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const equipment = getEquipmentById(params.id);
    if (!equipment) {
      return notFound(`Equipment with id "${params.id}" not found`);
    }

    const { searchParams } = request.nextUrl;
    const page = parsePositiveInt(searchParams.get('page'), 1);
    const limit = Math.min(
      parsePositiveInt(searchParams.get('limit'), 20),
      100
    );
    const activeParam = searchParams.get('active');

    let assignments = getAssignmentsByEquipmentId(params.id);

    // Filter by active/returned
    if (activeParam === 'true') {
      assignments = assignments.filter(a => a.returnedAt === null);
    } else if (activeParam === 'false') {
      assignments = assignments.filter(a => a.returnedAt !== null);
    }

    // Sort by assignedAt desc (most recent first)
    assignments.sort(
      (a, b) =>
        new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime()
    );

    const total = assignments.length;
    const start = (page - 1) * limit;
    const pageItems = assignments.slice(start, start + limit);

    return paginated(pageItems, page, limit, total);
  } catch {
    return serverError('Failed to retrieve assignment history');
  }
}
