import {
  EquipmentType,
  EquipmentStatus,
  CreateEquipmentDto,
  UpdateEquipmentDto,
  AssignEquipmentDto,
  UnassignEquipmentDto,
} from '@/types/equipment';

// ─── Constants ────────────────────────────────────────────────────────────────

const VALID_TYPES: EquipmentType[] = [
  'LAPTOP',
  'DESKTOP',
  'MONITOR',
  'KEYBOARD',
  'MOUSE',
  'HEADSET',
  'PHONE',
  'TABLET',
  'OTHER',
];

const VALID_STATUSES: EquipmentStatus[] = [
  'AVAILABLE',
  'ASSIGNED',
  'MAINTENANCE',
  'RETIRED',
];

const SERIAL_NUMBER_REGEX = /^[A-Za-z0-9_\-]{3,50}$/;
const ISO_DATE_REGEX =
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?$/;

// ─── Result type ──────────────────────────────────────────────────────────────

export type ValidationResult =
  | { ok: true }
  | { ok: false; details: Record<string, string> };

// ─── Helpers ──────────────────────────────────────────────────────────────────

function isValidDate(value: string): boolean {
  return ISO_DATE_REGEX.test(value) && !isNaN(Date.parse(value));
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

// ─── Validators ───────────────────────────────────────────────────────────────

export function validateCreateEquipment(
  body: unknown
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: 'Request body must be a JSON object' } };
  }

  const dto = body as Record<string, unknown>;

  // name
  if (!isNonEmptyString(dto.name)) {
    errors.name = 'name is required and must be a non-empty string';
  } else if ((dto.name as string).trim().length > 100) {
    errors.name = 'name must not exceed 100 characters';
  }

  // serialNumber
  if (!isNonEmptyString(dto.serialNumber)) {
    errors.serialNumber =
      'serialNumber is required and must be a non-empty string';
  } else if (!SERIAL_NUMBER_REGEX.test((dto.serialNumber as string).trim())) {
    errors.serialNumber =
      'serialNumber must be 3–50 alphanumeric characters (hyphens and underscores allowed)';
  }

  // type
  if (!isNonEmptyString(dto.type)) {
    errors.type = `type is required. Valid values: ${VALID_TYPES.join(', ')}`;
  } else if (!VALID_TYPES.includes(dto.type as EquipmentType)) {
    errors.type = `type must be one of: ${VALID_TYPES.join(', ')}`;
  }

  // purchaseDate (optional)
  if (dto.purchaseDate !== undefined && dto.purchaseDate !== null) {
    if (typeof dto.purchaseDate !== 'string' || !isValidDate(dto.purchaseDate)) {
      errors.purchaseDate = 'purchaseDate must be a valid ISO-8601 date string';
    }
  }

  // notes (optional)
  if (dto.notes !== undefined && dto.notes !== null) {
    if (typeof dto.notes !== 'string') {
      errors.notes = 'notes must be a string';
    } else if (dto.notes.length > 500) {
      errors.notes = 'notes must not exceed 500 characters';
    }
  }

  return Object.keys(errors).length === 0
    ? { ok: true }
    : { ok: false, details: errors };
}

export function validateUpdateEquipment(
  body: unknown
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: 'Request body must be a JSON object' } };
  }

  const dto = body as Record<string, unknown>;

  if (Object.keys(dto).length === 0) {
    return {
      ok: false,
      details: { body: 'At least one field must be provided to update' },
    };
  }

  // name (optional)
  if (dto.name !== undefined) {
    if (!isNonEmptyString(dto.name)) {
      errors.name = 'name must be a non-empty string';
    } else if ((dto.name as string).trim().length > 100) {
      errors.name = 'name must not exceed 100 characters';
    }
  }

  // serialNumber (optional)
  if (dto.serialNumber !== undefined) {
    if (!isNonEmptyString(dto.serialNumber)) {
      errors.serialNumber = 'serialNumber must be a non-empty string';
    } else if (
      !SERIAL_NUMBER_REGEX.test((dto.serialNumber as string).trim())
    ) {
      errors.serialNumber =
        'serialNumber must be 3–50 alphanumeric characters (hyphens and underscores allowed)';
    }
  }

  // type (optional)
  if (dto.type !== undefined) {
    if (!VALID_TYPES.includes(dto.type as EquipmentType)) {
      errors.type = `type must be one of: ${VALID_TYPES.join(', ')}`;
    }
  }

  // status (optional)
  if (dto.status !== undefined) {
    if (!VALID_STATUSES.includes(dto.status as EquipmentStatus)) {
      errors.status = `status must be one of: ${VALID_STATUSES.join(', ')}`;
    }
  }

  // purchaseDate (optional, nullable)
  if (dto.purchaseDate !== undefined && dto.purchaseDate !== null) {
    if (typeof dto.purchaseDate !== 'string' || !isValidDate(dto.purchaseDate)) {
      errors.purchaseDate = 'purchaseDate must be a valid ISO-8601 date string';
    }
  }

  // notes (optional, nullable)
  if (dto.notes !== undefined && dto.notes !== null) {
    if (typeof dto.notes !== 'string') {
      errors.notes = 'notes must be a string';
    } else if (dto.notes.length > 500) {
      errors.notes = 'notes must not exceed 500 characters';
    }
  }

  return Object.keys(errors).length === 0
    ? { ok: true }
    : { ok: false, details: errors };
}

export function validateAssignEquipment(
  body: unknown
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== 'object') {
    return { ok: false, details: { body: 'Request body must be a JSON object' } };
  }

  const dto = body as Record<string, unknown>;

  // employeeId
  if (!isNonEmptyString(dto.employeeId)) {
    errors.employeeId = 'employeeId is required and must be a non-empty string';
  }

  // assignedAt (optional)
  if (dto.assignedAt !== undefined && dto.assignedAt !== null) {
    if (typeof dto.assignedAt !== 'string' || !isValidDate(dto.assignedAt)) {
      errors.assignedAt = 'assignedAt must be a valid ISO-8601 date/datetime string';
    }
  }

  // notes (optional)
  if (dto.notes !== undefined && dto.notes !== null) {
    if (typeof dto.notes !== 'string') {
      errors.notes = 'notes must be a string';
    } else if (dto.notes.length > 500) {
      errors.notes = 'notes must not exceed 500 characters';
    }
  }

  return Object.keys(errors).length === 0
    ? { ok: true }
    : { ok: false, details: errors };
}

export function validateUnassignEquipment(
  body: unknown
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== 'object') {
    // body is optional for unassign — treat missing body as empty object
    return { ok: true };
  }

  const dto = body as Record<string, unknown>;

  // returnedAt (optional)
  if (dto.returnedAt !== undefined && dto.returnedAt !== null) {
    if (typeof dto.returnedAt !== 'string' || !isValidDate(dto.returnedAt)) {
      errors.returnedAt = 'returnedAt must be a valid ISO-8601 date/datetime string';
    }
  }

  // notes (optional)
  if (dto.notes !== undefined && dto.notes !== null) {
    if (typeof dto.notes !== 'string') {
      errors.notes = 'notes must be a string';
    } else if (dto.notes.length > 500) {
      errors.notes = 'notes must not exceed 500 characters';
    }
  }

  return Object.keys(errors).length === 0
    ? { ok: true }
    : { ok: false, details: errors };
}

// ─── Query param parsers ──────────────────────────────────────────────────────

export function parsePositiveInt(
  value: string | null,
  fallback: number
): number {
  if (!value) return fallback;
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
