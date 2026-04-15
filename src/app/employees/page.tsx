'use client';

import { useState, useMemo } from 'react';
import { Employee, EmployeeFormData } from '@/types/employee';
import { INITIAL_EMPLOYEES } from '@/lib/data/employees';
import { EmployeeTable } from '@/components/employees/EmployeeTable';
import { EmployeeModal } from '@/components/employees/EmployeeModal';
import { DeleteConfirmModal } from '@/components/employees/DeleteConfirmModal';
import { generateId } from '@/lib/utils';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Delete confirm state
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);

  // Search/filter state
  const [search, setSearch] = useState('');

  // --- Derived data ---
  const filteredEmployees = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return employees;
    return employees.filter(
      (e) =>
        e.firstName.toLowerCase().includes(q) ||
        e.lastName.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q) ||
        e.position.toLowerCase().includes(q)
    );
  }, [employees, search]);

  const stats = useMemo(
    () => ({
      total: employees.length,
      active: employees.filter((e) => e.status === 'active').length,
      onLeave: employees.filter((e) => e.status === 'on_leave').length,
      inactive: employees.filter((e) => e.status === 'inactive').length,
    }),
    [employees]
  );

  // --- Handlers ---
  function handleNewEmployee() {
    setEditingEmployee(null);
    setIsFormOpen(true);
  }

  function handleEditEmployee(employee: Employee) {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  }

  function handleDeleteRequest(id: string) {
    const emp = employees.find((e) => e.id === id) ?? null;
    setDeletingEmployee(emp);
  }

  function handleSave(data: EmployeeFormData) {
    if (editingEmployee) {
      // Update
      setEmployees((prev) =>
        prev.map((e) => (e.id === editingEmployee.id ? { ...data, id: editingEmployee.id } : e))
      );
    } else {
      // Create
      const newEmployee: Employee = { ...data, id: generateId() };
      setEmployees((prev) => [...prev, newEmployee]);
    }
    setIsFormOpen(false);
    setEditingEmployee(null);
  }

  function handleConfirmDelete() {
    if (deletingEmployee) {
      setEmployees((prev) => prev.filter((e) => e.id !== deletingEmployee.id));
      setDeletingEmployee(null);
    }
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingEmployee(null);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Empleados</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Gestioná el equipo: creá, editá y eliminá empleados.
              </p>
            </div>
            <button
              onClick={handleNewEmployee}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-150 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 self-start sm:self-auto"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nuevo empleado
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total" value={stats.total} color="text-gray-900" />
          <StatCard label="Activos" value={stats.active} color="text-emerald-600" />
          <StatCard label="De licencia" value={stats.onLeave} color="text-amber-600" />
          <StatCard label="Inactivos" value={stats.inactive} color="text-red-500" />
        </div>
      </div>

      {/* Table card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pb-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          {/* Search bar */}
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="relative max-w-xs">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z"
                />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar empleados..."
                className="w-full pl-9 pr-9 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50 placeholder-gray-400 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-colors duration-150"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Limpiar búsqueda"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            {search && (
              <p className="text-xs text-gray-400 mt-2">
                {filteredEmployees.length === 0
                  ? 'Sin resultados para'
                  : `${filteredEmployees.length} resultado${filteredEmployees.length !== 1 ? 's' : ''} para`}{' '}
                <span className="font-medium text-gray-600">&ldquo;{search}&rdquo;</span>
              </p>
            )}
          </div>

          {/* Table */}
          <div className="px-6 py-2">
            <EmployeeTable
              employees={filteredEmployees}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteRequest}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      <EmployeeModal
        isOpen={isFormOpen}
        employee={editingEmployee}
        onClose={handleCloseForm}
        onSave={handleSave}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingEmployee)}
        employee={deletingEmployee}
        onClose={() => setDeletingEmployee(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stat card sub-component (local, no need for its own file)
// ---------------------------------------------------------------------------
interface StatCardProps {
  label: string;
  value: number;
  color: string;
}

function StatCard({ label, value, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
  );
}
