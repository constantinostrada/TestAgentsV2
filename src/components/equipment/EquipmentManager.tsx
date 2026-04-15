'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { EquipmentForm } from '@/components/equipment/EquipmentForm';
import { EquipmentStats } from '@/components/equipment/EquipmentStats';
import { AssignModal } from '@/components/equipment/AssignModal';
import { useEquipment } from '@/lib/equipment-store';
import { Equipment, EquipmentCategory, EquipmentStatus } from '@/types';
import { CATEGORY_LABELS, STATUS_LABELS } from '@/lib/equipment-data';

type FilterStatus = EquipmentStatus | 'all';
type FilterCategory = EquipmentCategory | 'all';

export function EquipmentManager() {
  const { state, addEquipment, editEquipment, deleteEquipment, assignEquipment, unassignEquipment } =
    useEquipment();

  // ── UI state ──────────────────────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);
  const [assigningEquipment, setAssigningEquipment] = useState<Equipment | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Equipment | null>(null);

  // ── Filters ───────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');

  // ── Derived data ──────────────────────────────────────────────────────────
  const employeeMap = useMemo(() => {
    return new Map(state.employees.map((e) => [e.id, e]));
  }, [state.employees]);

  const filtered = useMemo(() => {
    return state.equipment.filter((eq) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        eq.name.toLowerCase().includes(q) ||
        eq.brand.toLowerCase().includes(q) ||
        eq.model.toLowerCase().includes(q) ||
        eq.serialNumber.toLowerCase().includes(q);
      const matchesStatus = filterStatus === 'all' || eq.status === filterStatus;
      const matchesCategory = filterCategory === 'all' || eq.category === filterCategory;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [state.equipment, searchQuery, filterStatus, filterCategory]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  function handleAdd(
    data: Parameters<typeof addEquipment>[0],
  ) {
    addEquipment(data);
    setShowAddModal(false);
  }

  function handleEdit(
    data: Parameters<typeof editEquipment>[0],
  ) {
    editEquipment(data);
    setEditingEquipment(null);
  }

  function handleDeleteConfirm() {
    if (!deleteConfirm) return;
    deleteEquipment(deleteConfirm.id);
    setDeleteConfirm(null);
  }

  function handleAssign(employeeId: string) {
    if (!assigningEquipment) return;
    assignEquipment(assigningEquipment.id, employeeId);
    setAssigningEquipment(null);
  }

  const statusOptions: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: 'Todos los estados' },
    ...Object.entries(STATUS_LABELS).map(([v, l]) => ({
      value: v as EquipmentStatus,
      label: l,
    })),
  ];

  const categoryOptions: { value: FilterCategory; label: string }[] = [
    { value: 'all', label: 'Todas las categorías' },
    ...Object.entries(CATEGORY_LABELS).map(([v, l]) => ({
      value: v as EquipmentCategory,
      label: l,
    })),
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <a href="/" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  Inicio
                </a>
                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-sm font-medium text-gray-900">Equipamiento</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Gestión de equipamiento</h1>
              <p className="mt-1 text-sm text-gray-500">
                Administra el inventario de equipos y su asignación a empleados.
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowAddModal(true)}
              className="self-start sm:self-auto"
            >
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Añadir equipo
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Stats */}
        <EquipmentStats equipment={state.equipment} />

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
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
              placeholder="Buscar por nombre, marca, modelo o número de serie…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 placeholder-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
            className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          {/* Category filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as FilterCategory)}
            className="rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categoryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {filtered.length === state.equipment.length
              ? `${state.equipment.length} equipos en total`
              : `${filtered.length} de ${state.equipment.length} equipos`}
          </p>
          {(searchQuery || filterStatus !== 'all' || filterCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilterStatus('all');
                setFilterCategory('all');
              }}
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-center">
            <span className="text-5xl mb-4" aria-hidden="true">📭</span>
            <h3 className="text-lg font-semibold text-gray-700 mb-1">Sin resultados</h3>
            <p className="text-sm text-gray-500 mb-6">
              No se encontraron equipos con los filtros seleccionados.
            </p>
            <Button
              variant="primary"
              onClick={() => setShowAddModal(true)}
            >
              Añadir primer equipo
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((eq) => (
              <EquipmentCard
                key={eq.id}
                equipment={eq}
                assignedEmployee={eq.assignedToId ? employeeMap.get(eq.assignedToId) : undefined}
                onAssign={setAssigningEquipment}
                onUnassign={unassignEquipment}
                onEdit={setEditingEquipment}
                onDelete={(id) => {
                  const found = state.equipment.find((e) => e.id === id);
                  if (found) setDeleteConfirm(found);
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Add modal ─────────────────────────────────────────────────────── */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Añadir nuevo equipo"
        size="lg"
      >
        <EquipmentForm
          onSubmit={handleAdd}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* ── Edit modal ────────────────────────────────────────────────────── */}
      <Modal
        isOpen={!!editingEquipment}
        onClose={() => setEditingEquipment(null)}
        title="Editar equipo"
        size="lg"
      >
        {editingEquipment && (
          <EquipmentForm
            initialData={editingEquipment}
            onSubmit={(data) => handleEdit({ id: editingEquipment.id, ...data })}
            onCancel={() => setEditingEquipment(null)}
          />
        )}
      </Modal>

      {/* ── Assign modal ──────────────────────────────────────────────────── */}
      <AssignModal
        equipment={assigningEquipment}
        employees={state.employees}
        onAssign={handleAssign}
        onClose={() => setAssigningEquipment(null)}
      />

      {/* ── Delete confirmation modal ─────────────────────────────────────── */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Eliminar equipo"
        size="sm"
      >
        {deleteConfirm && (
          <div>
            <p className="text-sm text-gray-600">
              ¿Estás seguro de que quieres eliminar{' '}
              <span className="font-semibold text-gray-900">&quot;{deleteConfirm.name}&quot;</span>?
              {deleteConfirm.assignedToId && (
                <span className="block mt-1 text-amber-600 font-medium">
                  ⚠️ Este equipo está actualmente asignado a un empleado.
                </span>
              )}
            </p>
            <p className="mt-1 text-xs text-gray-400">Esta acción no se puede deshacer.</p>
            <div className="mt-5 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
              >
                Eliminar
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
