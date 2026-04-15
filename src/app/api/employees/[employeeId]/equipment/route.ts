/**
 * GET /api/employees/:employeeId/equipment
 *
 * Returns all equipment assignments for a given employee,
 * including full equipment details in each record.
 *
 * Query params:
 *   page   – page number (default 1)
 *   limit  – items per page (default 20, max 100)
 *   active – "true" = currently assigned only | "false" = returned only
 */

import { NextRequest } from 'next/server';
import { notFound, serverError, paginated } from '@/lib/api/response';
import {
  getAssignmentsByEmployeeId,
  getEquipmentById,
} from '@/lib/store/equipmentStore';
import { parsePositiveInt } from '@/lib/validation/equipment';
import { AssignmentWithEquipment } from '@/types/equipment';

interface RouteContext {
  params: { employeeId: string };
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { searchParams } = request.nextUrl;
    const page = parsePositiveInt(searchParams.get('page'), 1);
    const limit = Math.min(
      parsePositiveInt(searchParams.get('limit'), 20),
      100
    );
    const activeParam = searchParams.get('active');

    let assignments = getAssignmentsByEmployeeId(params.employeeId);

    // Filter by active/returned
    if (activeParam === 'true') {
      assignments = assignments.filter(a => a.returnedAt === null);
    } else if (activeParam === 'false') {
      assignments = assignments.filter(a => a.returnedAt !== null);
    }

    // Sort by assignedAt desc
    assignments.sort(
      (a, b) =>
        new Date(b.assignedAt).getTime() - new Date(a.assignedAt).getTime()
    );

    // Enrich with equipment details (skip if equipment was deleted)
    const enriched: AssignmentWithEquipment[] = assignments
      .map(a => {
        const equipment = getEquipmentById(a.equipmentId);
        if (!equipment) return null;
        return { ...a, equipment };
      })
      .filter((a): a is AssignmentWithEquipment => a !== null);

    const total = enriched.length;
    const start = (page - 1) * limit;
    const pageItems = enriched.slice(start, start + limit);

    // Return 200 with empty array if employee exists but has no assignments.
    // (We have no employee registry, so we can't 404 on unknown employeeId.)
    return paginated(pageItems, page, limit, total);
  } catch {
    return serverError('Failed to retrieve employee equipment');
  }
}
