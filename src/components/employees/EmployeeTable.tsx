'use client';

import { Employee, EmploymentStatus } from '@/types/employee';

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<EmploymentStatus, string> = {
  active: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  inactive: 'bg-red-100 text-red-700 border border-red-200',
  on_leave: 'bg-amber-100 text-amber-700 border border-amber-200',
};

const STATUS_LABELS: Record<EmploymentStatus, string> = {
  active: 'Activo',
  inactive: 'Inactivo',
  on_leave: 'De licencia',
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(year, month - 1, day));
}

function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-violet-500',
  'bg-emerald-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-cyan-500',
  'bg-indigo-500',
  'bg-rose-500',
];

function getAvatarColor(id: string): string {
  const idx = parseInt(id, 10) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx] ?? 'bg-blue-500';
}

export function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <svg
          className="w-16 h-16 mb-4 text-gray-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
          />
        </svg>
        <p className="text-lg font-medium text-gray-500">No hay empleados</p>
        <p className="text-sm text-gray-400 mt-1">Crea el primer empleado usando el botón de arriba.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Empleado
            </th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Área
            </th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Contacto
            </th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Inicio
            </th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Salario
            </th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3 pr-4">
              Estado
            </th>
            <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wide pb-3">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="group hover:bg-gray-50 transition-colors duration-150"
            >
              {/* Employee name & position */}
              <td className="py-4 pr-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${getAvatarColor(employee.id)}`}
                  >
                    {getInitials(employee.firstName, employee.lastName)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {employee.firstName} {employee.lastName}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5">{employee.position}</p>
                  </div>
                </div>
              </td>

              {/* Department */}
              <td className="py-4 pr-4">
                <span className="text-gray-700">{employee.department}</span>
              </td>

              {/* Contact */}
              <td className="py-4 pr-4">
                <p className="text-gray-700">{employee.email}</p>
                <p className="text-gray-400 text-xs mt-0.5">{employee.phone}</p>
              </td>

              {/* Start date */}
              <td className="py-4 pr-4">
                <span className="text-gray-700">{formatDate(employee.startDate)}</span>
              </td>

              {/* Salary */}
              <td className="py-4 pr-4">
                <span className="text-gray-700 font-medium">{formatCurrency(employee.salary)}</span>
              </td>

              {/* Status */}
              <td className="py-4 pr-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[employee.status]}`}
                >
                  {STATUS_LABELS[employee.status]}
                </span>
              </td>

              {/* Actions */}
              <td className="py-4 text-right">
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <button
                    onClick={() => onEdit(employee)}
                    title="Editar empleado"
                    className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-150"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDelete(employee.id)}
                    title="Eliminar empleado"
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors duration-150"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
