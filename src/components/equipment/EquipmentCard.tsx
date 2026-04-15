'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Employee, Equipment, EquipmentStatus } from '@/types';
import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  STATUS_LABELS,
} from '@/lib/equipment-data';
import { cn } from '@/lib/utils';

const STATUS_BADGE: Record<EquipmentStatus, { variant: 'green' | 'blue' | 'yellow' | 'red' | 'gray'; dot: string }> = {
  available: { variant: 'green', dot: 'bg-emerald-500' },
  assigned: { variant: 'blue', dot: 'bg-blue-500' },
  maintenance: { variant: 'yellow', dot: 'bg-amber-500' },
  retired: { variant: 'gray', dot: 'bg-gray-400' },
};

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-amber-500',
  'bg-rose-500',
  'bg-cyan-500',
];

function avatarColor(id: string) {
  const idx = id.charCodeAt(id.length - 1) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

interface EquipmentCardProps {
  equipment: Equipment;
  assignedEmployee?: Employee;
  onAssign: (equipment: Equipment) => void;
  onUnassign: (id: string) => void;
  onEdit: (equipment: Equipment) => void;
  onDelete: (id: string) => void;
}

export function EquipmentCard({
  equipment,
  assignedEmployee,
  onAssign,
  onUnassign,
  onEdit,
  onDelete,
}: EquipmentCardProps) {
  const { variant, dot } = STATUS_BADGE[equipment.status];
  const icon = CATEGORY_ICONS[equipment.category];
  const categoryLabel = CATEGORY_LABELS[equipment.category];
  const isAssigned = equipment.status === 'assigned' && !!assignedEmployee;
  const isRetired = equipment.status === 'retired';
  const isMaintenance = equipment.status === 'maintenance';

  return (
    <div
      className={cn(
        'group relative flex flex-col rounded-xl border bg-white p-5 shadow-sm transition-all duration-200',
        'hover:shadow-md hover:-translate-y-0.5',
        isRetired && 'opacity-60',
      )}
    >
      {/* Header row */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xl"
            aria-hidden="true"
          >
            {icon}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-gray-900">{equipment.name}</h3>
            <p className="text-xs text-gray-500">
              {equipment.brand} · {equipment.model}
            </p>
          </div>
        </div>

        {/* Action menu */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            title="Editar"
            onClick={() => onEdit(equipment)}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            type="button"
            title="Eliminar"
            onClick={() => onDelete(equipment.id)}
            className="rounded-md p-1 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Details */}
      <dl className="mb-4 space-y-1.5 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <dt className="font-medium text-gray-600 w-20 flex-shrink-0">Categoría</dt>
          <dd>{categoryLabel}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="font-medium text-gray-600 w-20 flex-shrink-0">N.º serie</dt>
          <dd className="font-mono truncate">{equipment.serialNumber}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="font-medium text-gray-600 w-20 flex-shrink-0">Compra</dt>
          <dd>{new Date(equipment.purchaseDate).toLocaleDateString('es-ES')}</dd>
        </div>
      </dl>

      {/* Status badge */}
      <div className="mb-4">
        <Badge variant={variant}>
          <span className={cn('h-1.5 w-1.5 rounded-full', dot)} aria-hidden="true" />
          {STATUS_LABELS[equipment.status]}
        </Badge>
      </div>

      {/* Assigned employee chip or assign CTA */}
      <div className="mt-auto">
        {isAssigned && assignedEmployee ? (
          <div className="flex items-center justify-between rounded-lg bg-blue-50 px-3 py-2 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={cn(
                  'flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white',
                  avatarColor(assignedEmployee.id),
                )}
              >
                {getInitials(assignedEmployee.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-gray-900">{assignedEmployee.name}</p>
                <p className="truncate text-xs text-gray-500">{assignedEmployee.department}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onUnassign(equipment.id)}
              className="flex-shrink-0 text-xs font-medium text-red-500 hover:text-red-700 transition-colors"
              title="Desasignar"
            >
              Liberar
            </button>
          </div>
        ) : !isRetired && !isMaintenance ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAssign(equipment)}
            className="w-full"
          >
            <svg className="mr-1.5 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Asignar a empleado
          </Button>
        ) : (
          <p className="text-xs text-gray-400 text-center italic">
            {isMaintenance ? 'En mantenimiento' : 'Retirado'}
          </p>
        )}
      </div>

      {/* Notes */}
      {equipment.notes && (
        <p className="mt-3 rounded-md bg-amber-50 px-2 py-1.5 text-xs text-amber-700 border border-amber-100">
          📝 {equipment.notes}
        </p>
      )}
    </div>
  );
}
