import Link from 'next/link';
import { Employee } from '@/types/employee';
import { formatDate } from '@/lib/utils';

// Simple deterministic avatar initials background
const AVATAR_COLOURS = [
  'bg-blue-100 text-blue-700',
  'bg-violet-100 text-violet-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700',
];

function getColour(name: string): string {
  const idx = name.charCodeAt(0) % AVATAR_COLOURS.length;
  return AVATAR_COLOURS[idx] ?? AVATAR_COLOURS[0] ?? 'bg-gray-100 text-gray-700';
}

function getInitials(name: string): string {
  const parts = name.trim().split(' ');
  const first = parts[0]?.[0] ?? '';
  const last = parts[parts.length - 1]?.[0] ?? '';
  return (first + last).toUpperCase();
}

const STATUS_STYLES: Record<Employee['status'], string> = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  inactive: 'bg-gray-100 text-gray-500 ring-gray-200',
};

const STATUS_LABELS: Record<Employee['status'], string> = {
  active: 'Activo',
  inactive: 'Inactivo',
};

interface RecentEmployeesProps {
  employees: Employee[];
}

export function RecentEmployees({ employees }: RecentEmployeesProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-900">Últimos empleados agregados</h2>
        <Link
          href="/employees"
          className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          Ver todos →
        </Link>
      </div>

      <div className="divide-y divide-gray-50">
        {employees.map((emp) => (
          <div key={emp.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
            {/* Avatar */}
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${getColour(emp.name)}`}
            >
              {getInitials(emp.name)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{emp.name}</p>
              <p className="text-xs text-gray-500 truncate">
                {emp.role} · {emp.department}
              </p>
            </div>

            {/* Right side */}
            <div className="flex-shrink-0 text-right">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ring-1 ${STATUS_STYLES[emp.status]}`}
              >
                {STATUS_LABELS[emp.status]}
              </span>
              <p className="text-xs text-gray-400 mt-1">{formatDate(emp.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
