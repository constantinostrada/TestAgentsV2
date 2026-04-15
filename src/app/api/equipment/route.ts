/**
 * GET  /api/equipment  — List all equipment (paginated, filterable)
 * POST /api/equipment  — Create new equipment
 */

import { NextRequest } from 'next/server';
import {
  ok,
  created,
  badRequest,
  unprocessable,
  serverError,
  paginated,
} from '@/lib/api/response';
import {
  getAllEquipment,
  getEquipmentBySerial,
  saveEquipment,
} from '@/lib/store/equipmentStore';
import {
  validateCreateEquipment,
  parsePositiveInt,
} from '@/lib/validation/equipment';
import { generateId } from '@/lib/utils';
import {
  Equipment,
  EquipmentStatus,
  EquipmentType,
  CreateEquipmentDto,
} from '@/types/equipment';

// ─── GET /api/equipment ───────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const page = parsePositiveInt(searchParams.get('page'), 1);
    const limit = Math.min(parsePositiveInt(searchParams.get('limit'), 20), 100);
    const status = searchParams.get('status') as EquipmentStatus | null;
    const type = searchParams.get('type') as EquipmentType | null;
    const search = searchParams.get('search')?.trim().toLowerCase() ?? null;

    let items = getAllEquipment();

    // Filters
    if (status) {
      items = items.filter(e => e.status === status);
    }
    if (type) {
      items = items.filter(e => e.type === type);
    }
    if (search) {
      items = items.filter(
        e =>
          e.name.toLowerCase().includes(search) ||
          e.serialNumber.toLowerCase().includes(search)
      );
    }

    // Sort by createdAt desc
    items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = items.length;
    const start = (page - 1) * limit;
    const pageItems = items.slice(start, start + limit);

    return paginated(pageItems, page, limit, total);
  } catch {
    return serverError('Failed to retrieve equipment');
  }
}

// ─── POST /api/equipment ──────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest('Request body must be valid JSON');
    }

    const validation = validateCreateEquipment(body);
    if (!validation.ok) {
      return unprocessable('Validation failed', validation.details);
    }

    const dto = body as CreateEquipmentDto;

    // Duplicate serial number check
    const existing = getEquipmentBySerial(dto.serialNumber.trim());
    if (existing) {
      return badRequest(
        `Equipment with serial number "${dto.serialNumber}" already exists`
      );
    }

    const now = new Date().toISOString();
    const equipment: Equipment = {
      id: generateId(12),
      name: dto.name.trim(),
      serialNumber: dto.serialNumber.trim(),
      type: dto.type,
      status: 'AVAILABLE',
      purchaseDate: dto.purchaseDate ?? null,
      notes: dto.notes ?? null,
      createdAt: now,
      updatedAt: now,
    };

    saveEquipment(equipment);

    return created(equipment, 'Equipment created successfully');
  } catch {
    return serverError('Failed to create equipment');
  }
}
