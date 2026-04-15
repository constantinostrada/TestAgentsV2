'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Employee, Equipment } from '@/types';
import { cn } from '@/lib/utils';

interface AssignModalProps {
  equipment: Equipment | null;
  employees: Employee[];
  onAssign: (employeeId: string) => void;
  onClose: () => void;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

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

export function AssignModal({ equipment, employees, onAssign, onClose }: AssignModalProps) {
  const [selected, setSelected] = useState<string>('');
  const [search, setSearch] = useState('');

  if (!equipment) return null;

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase()) ||
      e.position.toLowerCase().includes(search.toLowerCase()),
  );

  function handleConfirm() {
    if (!selected) return;
    onAssign(selected);
    setSelected('');
    setSearch('');
  }

  function handleClose() {
    setSelected('');
    setSearch('');
    onClose();
  }

  return (
    <Modal
      isOpen={!!equipment}
      onClose={handleClose}
      title={`Asignar "${equipment.name}"`}
      size="md"
    >
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Buscar empleado..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Employee list */}
        <div className="max-h-64 overflow-y-auto rounded-lg border border-gray-200">
          {filtered.length === 0 ? (
            <p className="p-4 text-center text-sm text-gray-500">No se encontraron empleados</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {filtered.map((emp) => (
                <li key={emp.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(emp.id)}
                    className={cn(
                      'flex w-full items-center gap-3 px-4 py-3 text-left transition-colors',
                      selected === emp.id
                        ? 'bg-blue-50 ring-inset ring-2 ring-blue-500'
                        : 'hover:bg-gray-50',
                    )}
                  >
                    {/* Avatar */}
                    <span
                      className={cn(
                        'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white',
                        avatarColor(emp.id),
                      )}
                    >
                      {getInitials(emp.name)}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">{emp.name}</p>
                      <p className="truncate text-xs text-gray-500">
                        {emp.position} · {emp.department}
                      </p>
                    </div>

                    {selected === emp.id && (
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-1">
          <Button variant="outline" onClick={handleClose} type="button">
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={!selected}
            type="button"
          >
            Asignar equipo
          </Button>
        </div>
      </div>
    </Modal>
  );
}
