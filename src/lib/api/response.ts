import { NextResponse } from 'next/server';
import {
  ApiSuccess,
  ApiError,
  PaginatedResponse,
} from '@/types/equipment';

// ─── Success responses ────────────────────────────────────────────────────────

export function ok<T>(data: T, message?: string): NextResponse<ApiSuccess<T>> {
  return NextResponse.json({ success: true, data, ...(message && { message }) }, { status: 200 });
}

export function created<T>(
  data: T,
  message?: string
): NextResponse<ApiSuccess<T>> {
  return NextResponse.json(
    { success: true, data, ...(message && { message }) },
    { status: 201 }
  );
}

export function noContent(): NextResponse {
  return new NextResponse(null, { status: 204 });
}

export function paginated<T>(
  data: T[],
  page: number,
  limit: number,
  total: number
): NextResponse<PaginatedResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
    { status: 200 }
  );
}

// ─── Error responses ──────────────────────────────────────────────────────────

export function badRequest(
  error: string,
  details?: Record<string, string>
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error, ...(details && { details }) },
    { status: 400 }
  );
}

export function notFound(error: string): NextResponse<ApiError> {
  return NextResponse.json({ success: false, error }, { status: 404 });
}

export function conflict(error: string): NextResponse<ApiError> {
  return NextResponse.json({ success: false, error }, { status: 409 });
}

export function unprocessable(
  error: string,
  details?: Record<string, string>
): NextResponse<ApiError> {
  return NextResponse.json(
    { success: false, error, ...(details && { details }) },
    { status: 422 }
  );
}

export function serverError(error: string): NextResponse<ApiError> {
  return NextResponse.json({ success: false, error }, { status: 500 });
}
