import { Employee } from '@/types';
import { formatDate } from '@/lib/utils';

interface EmployeeTableProps {
  employees: Employee[];
}

const STATUS_STYLES = {
  active:
    'inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
  inactive:
    'inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/20',
} as const;

const STATUS_LABELS = {
  active: 'Activo',
  inactive: 'Inactivo',
} as const;

const COLUMNS = [
  { key: 'name', label: 'Nombre' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Departamento' },
  { key: 'position', label: 'Cargo' },
  { key: 'status', label: 'Estado' },
  { key: 'createdAt', label: 'Fecha de Alta' },
] as const;

export function EmployeeTable({ employees }: EmployeeTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-white">
            {employees.length === 0 ? (
              <tr>
                <td
                  colSpan={COLUMNS.length}
                  className="px-6 py-16 text-center text-sm text-gray-400"
                >
                  No hay empleados registrados.
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="transition-colors duration-150 hover:bg-gray-50"
                >
                  {/* Nombre */}
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                        {employee.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {employee.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {employee.email}
                  </td>

                  {/* Departamento */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {employee.department}
                  </td>

                  {/* Cargo */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {employee.position}
                  </td>

                  {/* Estado */}
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={STATUS_STYLES[employee.status]}>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          employee.status === 'active'
                            ? 'bg-emerald-500'
                            : 'bg-gray-400'
                        }`}
                        aria-hidden="true"
                      />
                      {STATUS_LABELS[employee.status]}
                    </span>
                  </td>

                  {/* Fecha de Alta */}
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {formatDate(employee.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table footer */}
      {employees.length > 0 && (
        <div className="border-t border-gray-100 bg-gray-50 px-6 py-3 text-xs text-gray-500">
          {employees.length} empleado{employees.length !== 1 ? 's' : ''} en
          total &mdash;{' '}
          {employees.filter((e) => e.status === 'active').length} activo
          {employees.filter((e) => e.status === 'active').length !== 1
            ? 's'
            : ''}
        </div>
      )}
    </div>
  );
}
