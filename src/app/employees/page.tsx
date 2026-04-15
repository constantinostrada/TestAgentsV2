'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Employee, EmployeeFilters, CreateEmployeeInput } from '@/types/employee';
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '@/lib/data/employees';
import { EmployeeTable } from '@/components/employees/EmployeeTable';
import { EmployeeFiltersBar } from '@/components/employees/EmployeeFilters';
import { EmployeeModal } from '@/components/employees/EmployeeModal';
import { DeleteConfirmModal } from '@/components/employees/DeleteConfirmModal';

const DEFAULT_FILTERS: EmployeeFilters = {
  search: '',
  department: '',
  status: '',
};

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filters, setFilters] = useState<EmployeeFilters>(DEFAULT_FILTERS);

  // Modal state
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);

  // Load employees on mount (client-side only due to localStorage)
  useEffect(() => {
    setEmployees(getEmployees());
  }, []);

  /* ── Filtering logic ── */
  const filteredEmployees = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return employees.filter((emp) => {
      // Search: name or email
      if (search) {
        const matchesName = emp.name.toLowerCase().includes(search);
        const matchesEmail = emp.email.toLowerCase().includes(search);
        if (!matchesName && !matchesEmail) return false;
      }

      // Department filter
      if (filters.department && emp.department !== filters.department) return false;

      // Status filter
      if (filters.status && emp.status !== filters.status) return false;

      return true;
    });
  }, [employees, filters]);

  /* ── CRUD handlers ── */
  const handleSave = useCallback(
    (data: CreateEmployeeInput) => {
      if (editingEmployee) {
        const updated = updateEmployee(editingEmployee.id, data);
        if (updated) {
          setEmployees((prev) =>
            prev.map((e) => (e.id === editingEmployee.id ? updated : e))
          );
        }
        setEditingEmployee(null);
      } else {
        const newEmp = createEmployee(data);
        setEmployees((prev) => [...prev, newEmp]);
        setIsCreating(false);
      }
    },
    [editingEmployee]
  );

  const handleDelete = useCallback(() => {
    if (!deletingEmployee) return;
    deleteEmployee(deletingEmployee.id);
    setEmployees((prev) => prev.filter((e) => e.id !== deletingEmployee.id));
    setDeletingEmployee(null);
  }, [deletingEmployee]);

  const handleFiltersChange = useCallback((newFilters: EmployeeFilters) => {
    setFilters(newFilters);
  }, []);

  const showModal = isCreating || !!editingEmployee;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Empleados</h1>
            <p className="mt-1 text-sm text-gray-500">
              Gestiona el equipo y la información de cada persona.
            </p>
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Nuevo empleado
          </button>
        </div>

        {/* Main card */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Filters */}
          <div className="border-b border-gray-100 px-6 py-4">
            <EmployeeFiltersBar
              filters={filters}
              onChange={handleFiltersChange}
              totalCount={employees.length}
              filteredCount={filteredEmployees.length}
            />
          </div>

          {/* Table */}
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={(emp) => setEditingEmployee(emp)}
            onDelete={(emp) => setDeletingEmployee(emp)}
          />
        </div>
      </div>

      {/* Create / Edit modal */}
      {showModal && (
        <EmployeeModal
          employee={editingEmployee}
          onClose={() => {
            setIsCreating(false);
            setEditingEmployee(null);
          }}
          onSave={handleSave}
        />
      )}

      {/* Delete confirm modal */}
      {deletingEmployee && (
        <DeleteConfirmModal
          employee={deletingEmployee}
          onClose={() => setDeletingEmployee(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
