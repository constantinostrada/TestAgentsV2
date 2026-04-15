'use client';

import { useCallback } from 'react';
import { Department, DEPARTMENTS, EmployeeFilters, EmployeeStatus } from '@/types/employee';
import { cn } from '@/lib/utils';

interface EmployeeFiltersProps {
  filters: EmployeeFilters;
  onChange: (filters: EmployeeFilters) => void;
  totalCount: number;
  filteredCount: number;
}

export function EmployeeFiltersBar({
  filters,
  onChange,
  totalCount,
  filteredCount,
}: EmployeeFiltersProps) {
  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ ...filters, search: e.target.value });
    },
    [filters, onChange]
  );

  const handleDepartmentChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange({ ...filters, department: e.target.value as Department | '' });
    },
    [filters, onChange]
  );

  const handleStatusChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange({ ...filters, status: e.target.value as EmployeeStatus | '' });
    },
    [filters, onChange]
  );

  const clearFilters = useCallback(() => {
    onChange({ search: '', department: '', status: '' });
  }, [onChange]);

  const hasActiveFilters = filters.search !== '' || filters.department !== '' || filters.status !== '';
  const isFiltered = filteredCount !== totalCount;

  return (
    <div className="flex flex-col gap-4">
      {/* Filter controls row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1 min-w-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Buscar por nombre o email…"
            className={cn(
              'block w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4',
              'text-sm text-gray-900 placeholder:text-gray-400',
              'transition-all duration-150',
              'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
            )}
          />
          {filters.search && (
            <button
              onClick={() => onChange({ ...filters, search: '' })}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Limpiar búsqueda"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Department filter */}
        <div className="relative sm:w-52">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <BuildingIcon className="h-4 w-4 text-gray-400" />
          </div>
          <select
            value={filters.department}
            onChange={handleDepartmentChange}
            className={cn(
              'block w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-8',
              'text-sm text-gray-900',
              'transition-all duration-150',
              'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
              filters.department ? 'text-gray-900' : 'text-gray-400'
            )}
          >
            <option value="">Todos los departamentos</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <ChevronDownIcon className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        {/* Status filter */}
        <div className="relative sm:w-44">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <StatusIcon className="h-4 w-4 text-gray-400" />
          </div>
          <select
            value={filters.status}
            onChange={handleStatusChange}
            className={cn(
              'block w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-8',
              'text-sm text-gray-900',
              'transition-all duration-150',
              'focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20',
              filters.status ? 'text-gray-900' : 'text-gray-400'
            )}
          >
            <option value="">Todos los estados</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <ChevronDownIcon className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Results count + clear filters row */}
      <div className="flex items-center justify-between min-h-[1.5rem]">
        <p className="text-sm text-gray-500">
          {isFiltered ? (
            <>
              Mostrando{' '}
              <span className="font-semibold text-gray-800">{filteredCount}</span>
              {' '}de{' '}
              <span className="font-semibold text-gray-800">{totalCount}</span>{' '}
              {totalCount === 1 ? 'empleado' : 'empleados'}
            </>
          ) : (
            <>
              <span className="font-semibold text-gray-800">{totalCount}</span>{' '}
              {totalCount === 1 ? 'empleado en total' : 'empleados en total'}
            </>
          )}
        </p>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium',
              'text-gray-500 bg-gray-100 hover:bg-gray-200 hover:text-gray-700',
              'transition-colors duration-150'
            )}
          >
            <XIcon className="h-3.5 w-3.5" />
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}

/* ── Inline SVG icon components ── */

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  );
}

function StatusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );
}
