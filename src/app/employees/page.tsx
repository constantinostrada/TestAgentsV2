import type { Metadata } from 'next';
import { EmployeeTable } from '@/components/employees/EmployeeTable';
import { MOCK_EMPLOYEES } from '@/lib/data/employees';

export const metadata: Metadata = {
  title: 'Empleados | TestAgentsV2',
  description: 'Gestión del directorio de empleados de la organización.',
};

export default function EmployeesPage() {
  const employees = MOCK_EMPLOYEES;

  const activeCount = employees.filter((e) => e.status === 'active').length;
  const inactiveCount = employees.filter((e) => e.status === 'inactive').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                Empleados
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Directorio y gestión del equipo de trabajo.
              </p>
            </div>

            {/* Summary badges */}
            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                {employees.length} total
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {activeCount} activos
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-600 ring-1 ring-inset ring-gray-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                {inactiveCount} inactivos
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <EmployeeTable employees={employees} />
      </main>
    </div>
  );
}
